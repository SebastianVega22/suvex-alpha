<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\Ganado;
use App\Models\HistorialClinico;
use App\Models\Inventario;
use App\Services\InventarioMovimientoService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use RuntimeException;

class HistorialClinicoController extends Controller
{
    public function __construct(
        protected InventarioMovimientoService $inventarioMovimientoService
    ) {}

    public function index()
    {
        $user = auth()->user();

        $historiales = HistorialClinico::with([
            'ganado:id,codigo,nombre,categoria',
            'inventario:id,nombre,tipo,requiere_retiro,dias_retiro_leche',
        ])
            ->where('empresa_id', $user->company_id)
            ->latest('fecha_inicio')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'tipo_evento' => $item->tipo_evento,
                    'fecha_inicio' => optional($item->fecha_inicio)->format('Y-m-d'),
                    'fecha_fin' => optional($item->fecha_fin)->format('Y-m-d'),
                    'diagnostico' => $item->diagnostico,
                    'tratamiento' => $item->tratamiento,
                    'dosis' => $item->dosis,
                    'unidad_dosis' => $item->unidad_dosis,
                    'cantidad_usada' => $item->cantidad_usada,
                    'requiere_retiro' => $item->requiere_retiro,
                    'dias_retiro_leche' => $item->dias_retiro_leche,
                    'fecha_inicio_retiro' => optional($item->fecha_inicio_retiro)->format('Y-m-d'),
                    'fecha_fin_retiro' => optional($item->fecha_fin_retiro)->format('Y-m-d'),
                    'retiro_activo' => $item->retiro_activo,
                    'responsable' => $item->responsable,
                    'observaciones' => $item->observaciones,
                    'activo' => $item->activo,
                    'ganado' => $item->ganado,
                    'inventario' => $item->inventario,
                ];
            });

        return Inertia::render('Users/HistorialClinico/Index', [
            'historiales' => $historiales,
        ]);
    }

    public function create()
    {
        $user = auth()->user();

        $ganado = Ganado::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->orderBy('codigo')
            ->get(['id', 'codigo', 'nombre', 'categoria']);

        $medicamentos = Inventario::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->whereIn('tipo', ['medicamento', 'suplemento'])
            ->orderBy('nombre')
            ->get([
                'id',
                'nombre',
                'tipo',
                'unidad_medida',
                'cantidad_actual',
                'requiere_retiro',
                'dias_retiro_leche',
            ]);

        return Inertia::render('Users/HistorialClinico/Create', [
            'ganado' => $ganado,
            'medicamentos' => $medicamentos,
        ]);
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'ganado_id' => ['required', 'exists:ganado,id'],
            'inventario_id' => ['nullable', 'exists:inventarios,id'],
            'tipo_evento' => ['required', 'in:vacuna,enfermedad,tratamiento,revision,mastitis,parto_complicado,otro'],
            'fecha_inicio' => ['required', 'date'],
            'fecha_fin' => ['nullable', 'date', 'after_or_equal:fecha_inicio'],
            'diagnostico' => ['nullable', 'string', 'max:255'],
            'tratamiento' => ['nullable', 'string'],
            'dosis' => ['nullable', 'numeric', 'min:0'],
            'unidad_dosis' => ['nullable', 'in:ml,litro,mg,g,kg,dosis,unidad'],
            'cantidad_usada' => ['nullable', 'numeric', 'min:0'],
            'responsable' => ['nullable', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $medicamento = null;

        if (!empty($validated['inventario_id'])) {
            $medicamento = Inventario::where('empresa_id', $user->company_id)
                ->findOrFail($validated['inventario_id']);
        }

        [$requiereRetiro, $diasRetiro, $fechaInicioRetiro, $fechaFinRetiro] =
            $this->calcularRetiroLeche($medicamento, $validated['fecha_inicio']);

        try {
            $historial = HistorialClinico::create([
                'empresa_id' => $user->company_id,
                'ganado_id' => $animal->id,
                'inventario_id' => $medicamento?->id,
                'tipo_evento' => $validated['tipo_evento'],
                'fecha_inicio' => $validated['fecha_inicio'],
                'fecha_fin' => $validated['fecha_fin'] ?? null,
                'diagnostico' => $validated['diagnostico'] ?? null,
                'tratamiento' => $validated['tratamiento'] ?? null,
                'dosis' => $validated['dosis'] ?? null,
                'unidad_dosis' => $validated['unidad_dosis'] ?? null,
                'cantidad_usada' => $validated['cantidad_usada'] ?? null,
                'requiere_retiro' => $requiereRetiro,
                'dias_retiro_leche' => $diasRetiro,
                'fecha_inicio_retiro' => $fechaInicioRetiro,
                'fecha_fin_retiro' => $fechaFinRetiro,
                'responsable' => $validated['responsable'] ?? null,
                'observaciones' => $validated['observaciones'] ?? null,
                'activo' => $validated['activo'],
            ]);

            $this->inventarioMovimientoService->registrarSalidaClinica($historial);
        } catch (RuntimeException $e) {
            return back()
                ->withErrors([
                    'cantidad_usada' => $e->getMessage(),
                ])
                ->withInput();
        }

        return redirect()
            ->route('users.historial-clinico.index')
            ->with('success', 'Evento clínico registrado correctamente.');
    }

    public function edit(HistorialClinico $historialClinico)
    {
        abort_unless($historialClinico->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $ganado = Ganado::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->orderBy('codigo')
            ->get(['id', 'codigo', 'nombre', 'categoria']);

        $medicamentos = Inventario::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->whereIn('tipo', ['medicamento', 'suplemento'])
            ->orderBy('nombre')
            ->get([
                'id',
                'nombre',
                'tipo',
                'unidad_medida',
                'cantidad_actual',
                'requiere_retiro',
                'dias_retiro_leche',
            ]);

        return Inertia::render('Users/HistorialClinico/Edit', [
            'historial' => [
                'id' => $historialClinico->id,
                'ganado_id' => $historialClinico->ganado_id,
                'inventario_id' => $historialClinico->inventario_id,
                'tipo_evento' => $historialClinico->tipo_evento,
                'fecha_inicio' => optional($historialClinico->fecha_inicio)->format('Y-m-d'),
                'fecha_fin' => optional($historialClinico->fecha_fin)->format('Y-m-d'),
                'diagnostico' => $historialClinico->diagnostico,
                'tratamiento' => $historialClinico->tratamiento,
                'dosis' => $historialClinico->dosis,
                'unidad_dosis' => $historialClinico->unidad_dosis,
                'cantidad_usada' => $historialClinico->cantidad_usada,
                'requiere_retiro' => $historialClinico->requiere_retiro,
                'dias_retiro_leche' => $historialClinico->dias_retiro_leche,
                'fecha_inicio_retiro' => optional($historialClinico->fecha_inicio_retiro)->format('Y-m-d'),
                'fecha_fin_retiro' => optional($historialClinico->fecha_fin_retiro)->format('Y-m-d'),
                'responsable' => $historialClinico->responsable,
                'observaciones' => $historialClinico->observaciones,
                'activo' => $historialClinico->activo,
            ],
            'ganado' => $ganado,
            'medicamentos' => $medicamentos,
        ]);
    }

    public function update(Request $request, HistorialClinico $historialClinico)
    {
        abort_unless($historialClinico->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $validated = $request->validate([
            'ganado_id' => ['required', 'exists:ganado,id'],
            'inventario_id' => ['nullable', 'exists:inventarios,id'],
            'tipo_evento' => ['required', 'in:vacuna,enfermedad,tratamiento,revision,mastitis,parto_complicado,otro'],
            'fecha_inicio' => ['required', 'date'],
            'fecha_fin' => ['nullable', 'date', 'after_or_equal:fecha_inicio'],
            'diagnostico' => ['nullable', 'string', 'max:255'],
            'tratamiento' => ['nullable', 'string'],
            'dosis' => ['nullable', 'numeric', 'min:0'],
            'unidad_dosis' => ['nullable', 'in:ml,litro,mg,g,kg,dosis,unidad'],
            'cantidad_usada' => ['nullable', 'numeric', 'min:0'],
            'responsable' => ['nullable', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $medicamento = null;

        if (!empty($validated['inventario_id'])) {
            $medicamento = Inventario::where('empresa_id', $user->company_id)
                ->findOrFail($validated['inventario_id']);
        }

        [$requiereRetiro, $diasRetiro, $fechaInicioRetiro, $fechaFinRetiro] =
            $this->calcularRetiroLeche($medicamento, $validated['fecha_inicio']);

        try {
            $this->inventarioMovimientoService->reversarMovimientosClinicos($historialClinico);

            $historialClinico->update([
                'ganado_id' => $animal->id,
                'inventario_id' => $medicamento?->id,
                'tipo_evento' => $validated['tipo_evento'],
                'fecha_inicio' => $validated['fecha_inicio'],
                'fecha_fin' => $validated['fecha_fin'] ?? null,
                'diagnostico' => $validated['diagnostico'] ?? null,
                'tratamiento' => $validated['tratamiento'] ?? null,
                'dosis' => $validated['dosis'] ?? null,
                'unidad_dosis' => $validated['unidad_dosis'] ?? null,
                'cantidad_usada' => $validated['cantidad_usada'] ?? null,
                'requiere_retiro' => $requiereRetiro,
                'dias_retiro_leche' => $diasRetiro,
                'fecha_inicio_retiro' => $fechaInicioRetiro,
                'fecha_fin_retiro' => $fechaFinRetiro,
                'responsable' => $validated['responsable'] ?? null,
                'observaciones' => $validated['observaciones'] ?? null,
                'activo' => $validated['activo'],
            ]);

            $this->inventarioMovimientoService->registrarSalidaClinica($historialClinico);
        } catch (RuntimeException $e) {
            return back()
                ->withErrors([
                    'cantidad_usada' => $e->getMessage(),
                ])
                ->withInput();
        }

        return redirect()
            ->route('users.historial-clinico.index')
            ->with('success', 'Evento clínico actualizado correctamente.');
    }

    private function calcularRetiroLeche(?Inventario $medicamento, string $fechaInicio): array
    {
        if (!$medicamento || !$medicamento->requiere_retiro) {
            return [false, null, null, null];
        }

        $diasRetiro = $medicamento->dias_retiro_leche ?? 0;

        return [
            true,
            $diasRetiro,
            $fechaInicio,
            Carbon::parse($fechaInicio)
                ->addDays($diasRetiro)
                ->format('Y-m-d'),
        ];
    }
}