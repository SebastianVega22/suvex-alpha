<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\EventoReproductivo;
use App\Models\Ganado;
use App\Models\Inventario;
use App\Services\InventarioMovimientoService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use RuntimeException;

class EventoReproductivoController extends Controller
{
    public function __construct(
        protected InventarioMovimientoService $inventarioMovimientoService
    ) {}

    public function index()
    {
        $user = auth()->user();

        $eventos = EventoReproductivo::with([
            'ganado:id,codigo,nombre,categoria,estado_reproductivo',
            'inventario:id,nombre,tipo,unidad_medida,cantidad_actual',
        ])
            ->where('empresa_id', $user->company_id)
            ->latest('fecha_evento')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'tipo_evento' => $item->tipo_evento,
                    'fecha_evento' => optional($item->fecha_evento)->format('Y-m-d'),
                    'metodo' => $item->metodo,
                    'toro_nombre' => $item->toro_nombre,
                    'observacion_celo' => $item->observacion_celo,
                    'resultado' => $item->resultado,
                    'fecha_proxima_revision' => optional($item->fecha_proxima_revision)->format('Y-m-d'),
                    'fecha_probable_parto' => optional($item->fecha_probable_parto)->format('Y-m-d'),
                    'fecha_probable_secado' => optional($item->fecha_probable_secado)->format('Y-m-d'),
                    'cantidad_pajillas_usadas' => $item->cantidad_pajillas_usadas,
                    'responsable' => $item->responsable,
                    'observaciones' => $item->observaciones,
                    'activo' => $item->activo,
                    'ganado' => $item->ganado,
                    'inventario' => $item->inventario,
                ];
            });

        return Inertia::render('Users/EventosReproductivos/Index', [
            'eventos' => $eventos,
        ]);
    }

    public function create()
    {
        $user = auth()->user();

        $ganado = Ganado::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->where('sexo', 'hembra')
            ->orderBy('codigo')
            ->get([
                'id',
                'codigo',
                'nombre',
                'categoria',
                'estado_reproductivo',
            ]);

        $pajillas = Inventario::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->where('tipo', 'pajilla')
            ->orderBy('nombre')
            ->get([
                'id',
                'nombre',
                'tipo',
                'unidad_medida',
                'cantidad_actual',
                'costo_unitario',
            ]);

        return Inertia::render('Users/EventosReproductivos/Create', [
            'ganado' => $ganado,
            'pajillas' => $pajillas,
        ]);
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'ganado_id' => ['required', 'exists:ganado,id'],
            'inventario_id' => ['nullable', 'exists:inventarios,id'],
            'tipo_evento' => ['required', 'in:celo,inseminacion,monta,palpacion,diagnostico_prenez,aborto,parto,secado'],
            'fecha_evento' => ['required', 'date'],
            'metodo' => ['nullable', 'in:ia,monta'],
            'toro_nombre' => ['nullable', 'string', 'max:255'],
            'observacion_celo' => ['nullable', 'string'],
            'resultado' => ['required', 'in:pendiente,prenada,vacia'],
            'cantidad_pajillas_usadas' => ['nullable', 'numeric', 'min:0'],
            'responsable' => ['nullable', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $pajilla = null;

        if (!empty($validated['inventario_id'])) {
            $pajilla = Inventario::where('empresa_id', $user->company_id)
                ->where('tipo', 'pajilla')
                ->findOrFail($validated['inventario_id']);
        }

        [$fechaRevision, $fechaParto, $fechaSecado] = $this->calcularFechasReproductivas(
            $validated['tipo_evento'],
            $validated['fecha_evento']
        );

        try {
            $evento = EventoReproductivo::create([
                'empresa_id' => $user->company_id,
                'ganado_id' => $animal->id,
                'inventario_id' => $pajilla?->id,
                'tipo_evento' => $validated['tipo_evento'],
                'fecha_evento' => $validated['fecha_evento'],
                'metodo' => $validated['metodo'] ?? null,
                'toro_nombre' => $validated['toro_nombre'] ?? null,
                'observacion_celo' => $validated['observacion_celo'] ?? null,
                'resultado' => $validated['resultado'],
                'fecha_proxima_revision' => $fechaRevision,
                'fecha_probable_parto' => $fechaParto,
                'fecha_probable_secado' => $fechaSecado,
                'cantidad_pajillas_usadas' => $validated['cantidad_pajillas_usadas'] ?? null,
                'responsable' => $validated['responsable'] ?? null,
                'observaciones' => $validated['observaciones'] ?? null,
                'activo' => $validated['activo'],
            ]);

            $this->inventarioMovimientoService->registrarSalidaReproductiva($evento);

            $this->actualizarEstadoAnimal($animal, $evento);
        } catch (RuntimeException $e) {
            return back()
                ->withErrors([
                    'cantidad_pajillas_usadas' => $e->getMessage(),
                ])
                ->withInput();
        }

        return redirect()
            ->route('users.eventos-reproductivos.index')
            ->with('success', 'Evento reproductivo registrado correctamente.');
    }

    public function edit(EventoReproductivo $eventoReproductivo)
    {
        abort_unless($eventoReproductivo->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $ganado = Ganado::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->where('sexo', 'hembra')
            ->orderBy('codigo')
            ->get([
                'id',
                'codigo',
                'nombre',
                'categoria',
                'estado_reproductivo',
            ]);

        $pajillas = Inventario::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->where('tipo', 'pajilla')
            ->orderBy('nombre')
            ->get([
                'id',
                'nombre',
                'tipo',
                'unidad_medida',
                'cantidad_actual',
                'costo_unitario',
            ]);

        return Inertia::render('Users/EventosReproductivos/Edit', [
            'evento' => [
                'id' => $eventoReproductivo->id,
                'ganado_id' => $eventoReproductivo->ganado_id,
                'inventario_id' => $eventoReproductivo->inventario_id,
                'tipo_evento' => $eventoReproductivo->tipo_evento,
                'fecha_evento' => optional($eventoReproductivo->fecha_evento)->format('Y-m-d'),
                'metodo' => $eventoReproductivo->metodo,
                'toro_nombre' => $eventoReproductivo->toro_nombre,
                'observacion_celo' => $eventoReproductivo->observacion_celo,
                'resultado' => $eventoReproductivo->resultado,
                'fecha_proxima_revision' => optional($eventoReproductivo->fecha_proxima_revision)->format('Y-m-d'),
                'fecha_probable_parto' => optional($eventoReproductivo->fecha_probable_parto)->format('Y-m-d'),
                'fecha_probable_secado' => optional($eventoReproductivo->fecha_probable_secado)->format('Y-m-d'),
                'cantidad_pajillas_usadas' => $eventoReproductivo->cantidad_pajillas_usadas,
                'responsable' => $eventoReproductivo->responsable,
                'observaciones' => $eventoReproductivo->observaciones,
                'activo' => $eventoReproductivo->activo,
            ],
            'ganado' => $ganado,
            'pajillas' => $pajillas,
        ]);
    }

    public function update(Request $request, EventoReproductivo $eventoReproductivo)
    {
        abort_unless($eventoReproductivo->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $validated = $request->validate([
            'ganado_id' => ['required', 'exists:ganado,id'],
            'inventario_id' => ['nullable', 'exists:inventarios,id'],
            'tipo_evento' => ['required', 'in:celo,inseminacion,monta,palpacion,diagnostico_prenez,aborto,parto,secado'],
            'fecha_evento' => ['required', 'date'],
            'metodo' => ['nullable', 'in:ia,monta'],
            'toro_nombre' => ['nullable', 'string', 'max:255'],
            'observacion_celo' => ['nullable', 'string'],
            'resultado' => ['required', 'in:pendiente,prenada,vacia'],
            'cantidad_pajillas_usadas' => ['nullable', 'numeric', 'min:0'],
            'responsable' => ['nullable', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $pajilla = null;

        if (!empty($validated['inventario_id'])) {
            $pajilla = Inventario::where('empresa_id', $user->company_id)
                ->where('tipo', 'pajilla')
                ->findOrFail($validated['inventario_id']);
        }

        [$fechaRevision, $fechaParto, $fechaSecado] = $this->calcularFechasReproductivas(
            $validated['tipo_evento'],
            $validated['fecha_evento']
        );

        try {
            $this->inventarioMovimientoService->reversarMovimientosReproductivos($eventoReproductivo);

            $eventoReproductivo->update([
                'ganado_id' => $animal->id,
                'inventario_id' => $pajilla?->id,
                'tipo_evento' => $validated['tipo_evento'],
                'fecha_evento' => $validated['fecha_evento'],
                'metodo' => $validated['metodo'] ?? null,
                'toro_nombre' => $validated['toro_nombre'] ?? null,
                'observacion_celo' => $validated['observacion_celo'] ?? null,
                'resultado' => $validated['resultado'],
                'fecha_proxima_revision' => $fechaRevision,
                'fecha_probable_parto' => $fechaParto,
                'fecha_probable_secado' => $fechaSecado,
                'cantidad_pajillas_usadas' => $validated['cantidad_pajillas_usadas'] ?? null,
                'responsable' => $validated['responsable'] ?? null,
                'observaciones' => $validated['observaciones'] ?? null,
                'activo' => $validated['activo'],
            ]);

            $this->inventarioMovimientoService->registrarSalidaReproductiva($eventoReproductivo);

            $this->actualizarEstadoAnimal($animal, $eventoReproductivo);
        } catch (RuntimeException $e) {
            return back()
                ->withErrors([
                    'cantidad_pajillas_usadas' => $e->getMessage(),
                ])
                ->withInput();
        }

        return redirect()
            ->route('users.eventos-reproductivos.index')
            ->with('success', 'Evento reproductivo actualizado correctamente.');
    }

    private function calcularFechasReproductivas(string $tipoEvento, string $fechaEvento): array
    {
        if (!in_array($tipoEvento, ['inseminacion', 'monta'])) {
            return [null, null, null];
        }

        $fecha = Carbon::parse($fechaEvento);

        $fechaRevision = $fecha->copy()->addDays(45)->format('Y-m-d');
        $fechaParto = $fecha->copy()->addDays(283)->format('Y-m-d');
        $fechaSecado = Carbon::parse($fechaParto)->subDays(60)->format('Y-m-d');

        return [$fechaRevision, $fechaParto, $fechaSecado];
    }

    private function actualizarEstadoAnimal(Ganado $animal, EventoReproductivo $evento): void
    {
        if (!$evento->activo) {
            return;
        }

        $data = [];

        if (in_array($evento->tipo_evento, ['inseminacion', 'monta'])) {
            $data['estado_reproductivo'] = 'servida';
        }

        if ($evento->tipo_evento === 'diagnostico_prenez' && $evento->resultado === 'prenada') {
            $data['estado_reproductivo'] = 'prenada';
        }

        if ($evento->tipo_evento === 'diagnostico_prenez' && $evento->resultado === 'vacia') {
            $data['estado_reproductivo'] = 'vacia';
        }

        if ($evento->tipo_evento === 'parto') {
            $data['estado_reproductivo'] = 'lactando';
            $data['fecha_parto'] = $evento->fecha_evento;
            $data['categoria'] = 'vaca_produccion';
        }

        if ($evento->tipo_evento === 'secado') {
            $data['estado_reproductivo'] = 'seca';
            $data['categoria'] = 'vaca_seca';
        }

        if (!empty($data)) {
            $animal->update($data);
        }
    }
}