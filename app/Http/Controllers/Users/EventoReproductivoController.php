<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\EventoReproductivo;
use App\Models\Ganado;
use App\Models\Inventario;
use App\Services\InventarioMovimientoService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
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

                    'cria_codigo' => $item->cria_codigo,
                    'cria_sexo' => $item->cria_sexo,
                    'cria_viva' => $item->cria_viva,
                    'cria_peso_kg' => $item->cria_peso_kg,
                    'tipo_parto' => $item->tipo_parto,
                    'parto_complicado' => $item->parto_complicado,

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

        $validated = $this->validateEvento($request);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $this->validarEventoSegunAnimal($animal, $validated);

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

                'cria_codigo' => $validated['cria_codigo'] ?? null,
                'cria_sexo' => $validated['cria_sexo'] ?? null,
                'cria_viva' => $validated['cria_viva'] ?? null,
                'cria_peso_kg' => $validated['cria_peso_kg'] ?? null,
                'tipo_parto' => $validated['tipo_parto'] ?? null,
                'parto_complicado' => $validated['parto_complicado'] ?? false,

                'responsable' => $validated['responsable'] ?? null,
                'observaciones' => $validated['observaciones'] ?? null,
                'activo' => $validated['activo'],
            ]);

            $this->inventarioMovimientoService->registrarSalidaReproductiva($evento);

            $this->actualizarEstadoAnimal($animal, $evento, sumarParto: true);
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

                'cria_codigo' => $eventoReproductivo->cria_codigo,
                'cria_sexo' => $eventoReproductivo->cria_sexo,
                'cria_viva' => $eventoReproductivo->cria_viva,
                'cria_peso_kg' => $eventoReproductivo->cria_peso_kg,
                'tipo_parto' => $eventoReproductivo->tipo_parto,
                'parto_complicado' => $eventoReproductivo->parto_complicado,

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

        $validated = $this->validateEvento($request);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $this->validarEventoSegunAnimal($animal, $validated);

        $eraParto = $eventoReproductivo->tipo_evento === 'parto';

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

                'cria_codigo' => $validated['cria_codigo'] ?? null,
                'cria_sexo' => $validated['cria_sexo'] ?? null,
                'cria_viva' => $validated['cria_viva'] ?? null,
                'cria_peso_kg' => $validated['cria_peso_kg'] ?? null,
                'tipo_parto' => $validated['tipo_parto'] ?? null,
                'parto_complicado' => $validated['parto_complicado'] ?? false,

                'responsable' => $validated['responsable'] ?? null,
                'observaciones' => $validated['observaciones'] ?? null,
                'activo' => $validated['activo'],
            ]);

            $this->inventarioMovimientoService->registrarSalidaReproductiva($eventoReproductivo);

            $this->actualizarEstadoAnimal(
                $animal,
                $eventoReproductivo,
                sumarParto: !$eraParto
            );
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

    private function validateEvento(Request $request): array
    {
        return $request->validate([
            'ganado_id' => ['required', 'exists:ganado,id'],
            'inventario_id' => ['nullable', 'exists:inventarios,id'],

            'tipo_evento' => [
                'required',
                'in:celo,inseminacion,monta,palpacion,diagnostico_prenez,aborto,parto,secado',
            ],

            'fecha_evento' => ['required', 'date'],
            'metodo' => ['nullable', 'in:ia,monta'],
            'toro_nombre' => ['nullable', 'string', 'max:255'],
            'observacion_celo' => ['nullable', 'string'],

            'resultado' => [
                'required',
                'in:pendiente,prenada,vacia,exitoso,complicado,perdida',
            ],

            'cantidad_pajillas_usadas' => ['nullable', 'numeric', 'min:0'],

            'cria_codigo' => ['nullable', 'string', 'max:50'],
            'cria_sexo' => ['nullable', 'in:hembra,macho'],
            'cria_viva' => ['nullable', 'boolean'],
            'cria_peso_kg' => ['nullable', 'numeric', 'min:0'],
            'tipo_parto' => ['nullable', 'in:normal,asistido,cesarea,distocico'],
            'parto_complicado' => ['nullable', 'boolean'],

            'responsable' => ['nullable', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);
    }

    private function validarEventoSegunAnimal(Ganado $animal, array $validated): void
    {
        if ($validated['tipo_evento'] === 'parto' && $animal->sexo !== 'hembra') {
            throw ValidationException::withMessages([
                'ganado_id' => 'Solo animales hembra pueden registrar partos.',
            ]);
        }

        if (
            $validated['tipo_evento'] === 'parto'
            && ($validated['cria_viva'] ?? false)
            && empty($validated['cria_codigo'])
        ) {
            throw ValidationException::withMessages([
                'cria_codigo' => 'Si la cría está viva, debes registrar un código para crearla en el hato.',
            ]);
        }

        if (
            $validated['tipo_evento'] === 'parto'
            && ($validated['cria_viva'] ?? false)
            && empty($validated['cria_sexo'])
        ) {
            throw ValidationException::withMessages([
                'cria_sexo' => 'Si la cría está viva, debes seleccionar el sexo.',
            ]);
        }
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

    private function actualizarEstadoAnimal(
        Ganado $animal,
        EventoReproductivo $evento,
        bool $sumarParto = true
    ): void {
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

        if ($evento->tipo_evento === 'aborto') {
            $data['estado_reproductivo'] = 'vacia';
        }

        if ($evento->tipo_evento === 'parto') {
            $data['estado_reproductivo'] = 'lactando';
            $data['fecha_parto'] = $evento->fecha_evento;
            $data['categoria'] = 'vaca_produccion';

            if ($sumarParto) {
                $data['numero_partos'] = ((int) $animal->numero_partos) + 1;
            }
        }

        if ($evento->tipo_evento === 'secado') {
            $data['estado_reproductivo'] = 'seca';
            $data['categoria'] = 'vaca_seca';
        }

        if (!empty($data)) {
            $animal->update($data);
        }

        if ($evento->tipo_evento === 'parto') {
            $this->crearCriaSiAplica($animal, $evento);
        }
    }

    private function crearCriaSiAplica(Ganado $madre, EventoReproductivo $evento): void
    {
        if (!$evento->cria_codigo || !$evento->cria_viva) {
            return;
        }

        $existe = Ganado::where('empresa_id', $evento->empresa_id)
            ->where('codigo', $evento->cria_codigo)
            ->exists();

        if ($existe) {
            return;
        }

        Ganado::create([
            'empresa_id' => $evento->empresa_id,
            'codigo' => $evento->cria_codigo,
            'nombre' => null,
            'especie' => $madre->especie ?? 'bovino',
            'raza' => $madre->raza,
            'color' => null,
            'sexo' => $evento->cria_sexo ?? 'hembra',
            'edad_meses' => 0,
            'peso_kg' => $evento->cria_peso_kg,
            'fecha_parto' => null,
            'numero_partos' => 0,
            'estado_reproductivo' => 'vacia',
            'condicion_corporal' => null,
            'origen' => 'nacimiento',
            'fecha_ingreso' => $evento->fecha_evento,
            'categoria' => $evento->cria_sexo === 'macho' ? 'ternero' : 'ternera',
            'estado' => 'activo',
            'madre_id' => $madre->id,
            'padre_id' => null,
            'foto_path' => null,
            'qr_path' => null,
            'notas' => 'Cría registrada automáticamente desde evento de parto.',
            'activo' => true,
        ]);
    }
}