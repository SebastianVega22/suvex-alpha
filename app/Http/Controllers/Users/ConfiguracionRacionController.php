<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\ConfiguracionRacion;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ConfiguracionRacionController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $configuraciones = ConfiguracionRacion::where('empresa_id', $user->company_id)
            ->latest()
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'nombre' => $item->nombre,
                    'dias_lactancia_min' => $item->dias_lactancia_min,
                    'dias_lactancia_max' => $item->dias_lactancia_max,
                    'litros_min' => $item->litros_min,
                    'litros_max' => $item->litros_max,
                    'condicion_corporal' => $item->condicion_corporal,
                    'kg_concentrado' => $item->kg_concentrado,
                    'kg_forraje' => $item->kg_forraje,
                    'kg_suplemento' => $item->kg_suplemento,
                    'observaciones' => $item->observaciones,
                    'activa' => $item->activa,
                ];
            });

        return Inertia::render('Users/ConfiguracionRaciones/Index', [
            'configuraciones' => $configuraciones,
        ]);
    }

    public function create()
    {
        return Inertia::render('Users/ConfiguracionRaciones/Create');
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'nombre' => ['required', 'string', 'max:255'],
            'dias_lactancia_min' => ['nullable', 'integer', 'min:0'],
            'dias_lactancia_max' => ['nullable', 'integer', 'min:0'],
            'litros_min' => ['nullable', 'numeric', 'min:0'],
            'litros_max' => ['nullable', 'numeric', 'min:0'],
            'condicion_corporal' => ['nullable', 'in:baja,media,alta'],
            'kg_concentrado' => ['required', 'numeric', 'min:0'],
            'kg_forraje' => ['required', 'numeric', 'min:0'],
            'kg_suplemento' => ['nullable', 'numeric', 'min:0'],
            'observaciones' => ['nullable', 'string'],
            'activa' => ['required', 'boolean'],
        ]);

        ConfiguracionRacion::create([
            'empresa_id' => $user->company_id,
            'nombre' => $validated['nombre'],
            'dias_lactancia_min' => $validated['dias_lactancia_min'] ?? null,
            'dias_lactancia_max' => $validated['dias_lactancia_max'] ?? null,
            'litros_min' => $validated['litros_min'] ?? null,
            'litros_max' => $validated['litros_max'] ?? null,
            'condicion_corporal' => $validated['condicion_corporal'] ?? null,
            'kg_concentrado' => $validated['kg_concentrado'],
            'kg_forraje' => $validated['kg_forraje'],
            'kg_suplemento' => $validated['kg_suplemento'] ?? 0,
            'observaciones' => $validated['observaciones'] ?? null,
            'activa' => $validated['activa'],
        ]);

        return redirect()
            ->route('users.configuracion-raciones.index')
            ->with('success', 'Configuración de ración creada correctamente.');
    }

    public function edit(ConfiguracionRacion $configuracionRacion)
    {
        abort_unless($configuracionRacion->empresa_id === auth()->user()->company_id, 403);

        return Inertia::render('Users/ConfiguracionRaciones/Edit', [
            'configuracion' => [
                'id' => $configuracionRacion->id,
                'nombre' => $configuracionRacion->nombre,
                'dias_lactancia_min' => $configuracionRacion->dias_lactancia_min,
                'dias_lactancia_max' => $configuracionRacion->dias_lactancia_max,
                'litros_min' => $configuracionRacion->litros_min,
                'litros_max' => $configuracionRacion->litros_max,
                'condicion_corporal' => $configuracionRacion->condicion_corporal,
                'kg_concentrado' => $configuracionRacion->kg_concentrado,
                'kg_forraje' => $configuracionRacion->kg_forraje,
                'kg_suplemento' => $configuracionRacion->kg_suplemento,
                'observaciones' => $configuracionRacion->observaciones,
                'activa' => $configuracionRacion->activa,
            ],
        ]);
    }

    public function update(Request $request, ConfiguracionRacion $configuracionRacion)
    {
        abort_unless($configuracionRacion->empresa_id === auth()->user()->company_id, 403);

        $validated = $request->validate([
            'nombre' => ['required', 'string', 'max:255'],
            'dias_lactancia_min' => ['nullable', 'integer', 'min:0'],
            'dias_lactancia_max' => ['nullable', 'integer', 'min:0'],
            'litros_min' => ['nullable', 'numeric', 'min:0'],
            'litros_max' => ['nullable', 'numeric', 'min:0'],
            'condicion_corporal' => ['nullable', 'in:baja,media,alta'],
            'kg_concentrado' => ['required', 'numeric', 'min:0'],
            'kg_forraje' => ['required', 'numeric', 'min:0'],
            'kg_suplemento' => ['nullable', 'numeric', 'min:0'],
            'observaciones' => ['nullable', 'string'],
            'activa' => ['required', 'boolean'],
        ]);

        $configuracionRacion->update([
            'nombre' => $validated['nombre'],
            'dias_lactancia_min' => $validated['dias_lactancia_min'] ?? null,
            'dias_lactancia_max' => $validated['dias_lactancia_max'] ?? null,
            'litros_min' => $validated['litros_min'] ?? null,
            'litros_max' => $validated['litros_max'] ?? null,
            'condicion_corporal' => $validated['condicion_corporal'] ?? null,
            'kg_concentrado' => $validated['kg_concentrado'],
            'kg_forraje' => $validated['kg_forraje'],
            'kg_suplemento' => $validated['kg_suplemento'] ?? 0,
            'observaciones' => $validated['observaciones'] ?? null,
            'activa' => $validated['activa'],
        ]);

        return redirect()
            ->route('users.configuracion-raciones.index')
            ->with('success', 'Configuración de ración actualizada correctamente.');
    }
}