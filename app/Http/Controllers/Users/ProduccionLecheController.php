<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\Ganado;
use App\Models\ProduccionLeche;
use App\Services\RacionCalculadaService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProduccionLecheController extends Controller
{
    public function __construct(
        protected RacionCalculadaService $racionCalculadaService
    ) {}

    public function index()
    {
        $user = auth()->user();

        $producciones = ProduccionLeche::with([
            'ganado:id,codigo,nombre,categoria',
        ])
            ->where('empresa_id', $user->company_id)
            ->latest('fecha')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'fecha' => optional($item->fecha)->format('Y-m-d'),
                    'litros_am' => $item->litros_am,
                    'litros_pm' => $item->litros_pm,
                    'litros_total' => $item->litros_total,
                    'dias_en_leche' => $item->dias_en_leche,
                    'etapa_lactancia' => $item->etapa_lactancia,
                    'observaciones' => $item->observaciones,
                    'activo' => $item->activo,
                    'ganado' => $item->ganado,
                ];
            });

        return Inertia::render('Users/ProduccionLeche/Index', [
            'producciones' => $producciones,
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
                'fecha_parto',
                'estado_reproductivo',
            ]);

        return Inertia::render('Users/ProduccionLeche/Create', [
            'ganado' => $ganado,
        ]);
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'ganado_id' => ['required', 'exists:ganado,id'],
            'fecha' => ['required', 'date'],
            'litros_am' => ['nullable', 'numeric', 'min:0'],
            'litros_pm' => ['nullable', 'numeric', 'min:0'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $litrosAm = (float) ($validated['litros_am'] ?? 0);
        $litrosPm = (float) ($validated['litros_pm'] ?? 0);
        $litrosTotal = $litrosAm + $litrosPm;

        [$diasEnLeche, $etapaLactancia] = $this->calcularDatosLactancia(
            $animal,
            $validated['fecha']
        );

        $produccion = ProduccionLeche::create([
            'empresa_id' => $user->company_id,
            'ganado_id' => $animal->id,
            'fecha' => $validated['fecha'],
            'litros_am' => $litrosAm,
            'litros_pm' => $litrosPm,
            'litros_total' => $litrosTotal,
            'dias_en_leche' => $diasEnLeche,
            'etapa_lactancia' => $etapaLactancia,
            'observaciones' => $validated['observaciones'] ?? null,
            'activo' => $validated['activo'],
        ]);

        $this->racionCalculadaService->calcularYGuardar($produccion);

        return redirect()
            ->route('users.produccion-leche.index')
            ->with('success', 'Producción registrada correctamente.');
    }

    public function edit(ProduccionLeche $produccionLeche)
    {
        abort_unless($produccionLeche->empresa_id === auth()->user()->company_id, 403);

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
                'fecha_parto',
                'estado_reproductivo',
            ]);

        return Inertia::render('Users/ProduccionLeche/Edit', [
            'produccion' => [
                'id' => $produccionLeche->id,
                'ganado_id' => $produccionLeche->ganado_id,
                'fecha' => optional($produccionLeche->fecha)->format('Y-m-d'),
                'litros_am' => $produccionLeche->litros_am,
                'litros_pm' => $produccionLeche->litros_pm,
                'litros_total' => $produccionLeche->litros_total,
                'dias_en_leche' => $produccionLeche->dias_en_leche,
                'etapa_lactancia' => $produccionLeche->etapa_lactancia,
                'observaciones' => $produccionLeche->observaciones,
                'activo' => $produccionLeche->activo,
            ],
            'ganado' => $ganado,
        ]);
    }

    public function update(Request $request, ProduccionLeche $produccionLeche)
    {
        abort_unless($produccionLeche->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $validated = $request->validate([
            'ganado_id' => ['required', 'exists:ganado,id'],
            'fecha' => ['required', 'date'],
            'litros_am' => ['nullable', 'numeric', 'min:0'],
            'litros_pm' => ['nullable', 'numeric', 'min:0'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $litrosAm = (float) ($validated['litros_am'] ?? 0);
        $litrosPm = (float) ($validated['litros_pm'] ?? 0);
        $litrosTotal = $litrosAm + $litrosPm;

        [$diasEnLeche, $etapaLactancia] = $this->calcularDatosLactancia(
            $animal,
            $validated['fecha']
        );

        $produccionLeche->update([
            'ganado_id' => $animal->id,
            'fecha' => $validated['fecha'],
            'litros_am' => $litrosAm,
            'litros_pm' => $litrosPm,
            'litros_total' => $litrosTotal,
            'dias_en_leche' => $diasEnLeche,
            'etapa_lactancia' => $etapaLactancia,
            'observaciones' => $validated['observaciones'] ?? null,
            'activo' => $validated['activo'],
        ]);

        $this->racionCalculadaService->calcularYGuardar($produccionLeche);

        return redirect()
            ->route('users.produccion-leche.index')
            ->with('success', 'Producción actualizada correctamente.');
    }

    private function calcularDatosLactancia(Ganado $animal, string $fecha): array
    {
        $diasEnLeche = null;
        $etapaLactancia = null;

        if ($animal->fecha_parto) {
            $diasEnLeche = Carbon::parse($animal->fecha_parto)
                ->startOfDay()
                ->diffInDays(Carbon::parse($fecha)->startOfDay(), false);

            if ($diasEnLeche < 0) {
                $diasEnLeche = null;
            }
        }

        if ($animal->estado_reproductivo === 'seca') {
            $etapaLactancia = 'seca';
        } elseif (!is_null($diasEnLeche)) {
            if ($diasEnLeche <= 60) {
                $etapaLactancia = 'inicio';
            } elseif ($diasEnLeche <= 120) {
                $etapaLactancia = 'pico';
            } elseif ($diasEnLeche <= 220) {
                $etapaLactancia = 'media';
            } elseif ($diasEnLeche <= 305) {
                $etapaLactancia = 'tardia';
            } else {
                $etapaLactancia = 'seca';
            }
        }

        return [$diasEnLeche, $etapaLactancia];
    }
}