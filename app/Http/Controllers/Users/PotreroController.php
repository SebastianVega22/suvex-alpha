<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\Potrero;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class PotreroController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $potreros = Potrero::where('empresa_id', $user->company_id)
            ->orderBy('nombre')
            ->get()
            ->map(fn($item) => [
                'id' => $item->id,
                'nombre' => $item->nombre,
                'area_hectareas' => $item->area_hectareas,
                'estado' => $item->estado,
                'estado_sugerido' => $item->estado_sugerido,
                'fecha_ultima_ocupacion' => optional($item->fecha_ultima_ocupacion)->format('Y-m-d'),
                'fecha_ultimo_descanso' => optional($item->fecha_ultimo_descanso)->format('Y-m-d'),
                'dias_descanso_objetivo' => $item->dias_descanso_objetivo,
                'dias_descanso_actual' => $item->dias_descanso_actual,
                'observaciones' => $item->observaciones,
                'activo' => $item->activo,
            ]);

        return Inertia::render('Users/Potreros/Index', [
            'potreros' => $potreros,
        ]);
    }

    public function create()
    {
        return Inertia::render('Users/Potreros/Create');
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'nombre' => [
                'required',
                'string',
                'max:255',
                Rule::unique('potreros', 'nombre')
                    ->where(fn($query) => $query->where('empresa_id', $user->company_id)),
            ],
            'area_hectareas' => ['required', 'numeric', 'gt:0'],
            'estado' => ['required', 'in:disponible,ocupado,descanso,mantenimiento'],
            'fecha_ultima_ocupacion' => ['nullable', 'date'],
            'fecha_ultimo_descanso' => ['nullable', 'date'],
            'dias_descanso_objetivo' => ['required', 'integer', 'min:0'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        Potrero::create([
            ...$validated,
            'empresa_id' => $user->company_id,
        ]);

        return redirect()
            ->route('users.potreros.index')
            ->with('success', 'Potrero registrado correctamente.');
    }

    public function edit(Potrero $potrero)
    {
        abort_unless($potrero->empresa_id === auth()->user()->company_id, 403);

        return Inertia::render('Users/Potreros/Edit', [
            'potrero' => [
                'id' => $potrero->id,
                'nombre' => $potrero->nombre,
                'area_hectareas' => $potrero->area_hectareas,
                'estado' => $potrero->estado,
                'fecha_ultima_ocupacion' => optional($potrero->fecha_ultima_ocupacion)->format('Y-m-d'),
                'fecha_ultimo_descanso' => optional($potrero->fecha_ultimo_descanso)->format('Y-m-d'),
                'dias_descanso_objetivo' => $potrero->dias_descanso_objetivo,
                'observaciones' => $potrero->observaciones,
                'activo' => $potrero->activo,
            ],
        ]);
    }

    public function update(Request $request, Potrero $potrero)
    {
        abort_unless($potrero->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $validated = $request->validate([
            'nombre' => [
                'required',
                'string',
                'max:255',
                Rule::unique('potreros', 'nombre')
                    ->ignore($potrero->id)
                    ->where(fn($query) => $query->where('empresa_id', $user->company_id)),
            ],
            'area_hectareas' => ['required', 'numeric', 'gt:0'],
            'estado' => ['required', 'in:disponible,ocupado,descanso,mantenimiento'],
            'fecha_ultima_ocupacion' => ['nullable', 'date'],
            'fecha_ultimo_descanso' => ['nullable', 'date'],
            'dias_descanso_objetivo' => ['required', 'integer', 'min:0'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $potrero->update($validated);

        return redirect()
            ->route('users.potreros.index')
            ->with('success', 'Potrero actualizado correctamente.');
    }
}
