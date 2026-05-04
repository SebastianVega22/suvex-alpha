<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\Potrero;
use App\Models\RotacionPotrero;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class RotacionPotreroController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $rotaciones = RotacionPotrero::with('potrero:id,nombre,estado,dias_descanso_objetivo')
            ->where('empresa_id', $user->company_id)
            ->latest('fecha_entrada')
            ->latest()
            ->get()
            ->map(fn($item) => [
                'id' => $item->id,
                'potrero_id' => $item->potrero_id,
                'fecha_entrada' => optional($item->fecha_entrada)->format('Y-m-d'),
                'fecha_salida' => optional($item->fecha_salida)->format('Y-m-d'),
                'lote_nombre' => $item->lote_nombre,
                'cantidad_animales' => $item->cantidad_animales,
                'observaciones' => $item->observaciones,
                'activo' => $item->activo,
                'potrero' => $item->potrero,
            ]);

        return Inertia::render('Users/RotacionesPotreros/Index', [
            'rotaciones' => $rotaciones,
        ]);
    }

    public function create()
    {
        $user = auth()->user();

        $potreros = Potrero::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->orderBy('nombre')
            ->get([
                'id',
                'nombre',
                'estado',
                'dias_descanso_objetivo',
                'fecha_ultimo_descanso',
                'fecha_ultima_ocupacion',
            ])
            ->map(fn($item) => [
                'id' => $item->id,
                'nombre' => $item->nombre,
                'estado' => $item->estado,
                'dias_descanso_objetivo' => $item->dias_descanso_objetivo,
                'dias_descanso_actual' => $item->dias_descanso_actual,
                'estado_sugerido' => $item->estado_sugerido,
                'fecha_ultimo_descanso' => optional($item->fecha_ultimo_descanso)->format('Y-m-d'),
                'fecha_ultima_ocupacion' => optional($item->fecha_ultima_ocupacion)->format('Y-m-d'),
            ]);

        return Inertia::render('Users/RotacionesPotreros/Create', [
            'potreros' => $potreros,
        ]);
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $this->validar($request);

        $potrero = Potrero::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->findOrFail($validated['potrero_id']);

        $this->validarSolapamiento(
            empresaId: $user->company_id,
            potreroId: $potrero->id,
            fechaEntrada: $validated['fecha_entrada'],
            fechaSalida: $validated['fecha_salida'] ?? null,
            excluirId: null,
        );

        DB::transaction(function () use ($validated, $user, $potrero) {
            RotacionPotrero::create([
                'empresa_id' => $user->company_id,
                'potrero_id' => $potrero->id,
                'fecha_entrada' => $validated['fecha_entrada'],
                'fecha_salida' => $validated['fecha_salida'] ?? null,
                'lote_nombre' => $validated['lote_nombre'],
                'cantidad_animales' => $validated['cantidad_animales'],
                'observaciones' => $validated['observaciones'] ?? null,
                'activo' => $validated['activo'],
            ]);

            if ($validated['activo']) {
                $this->sincronizarEstadoPotrero(
                    $potrero,
                    $validated['fecha_entrada'],
                    $validated['fecha_salida'] ?? null,
                );

                return;
            }

            $this->recalcularEstadoPotrero($user->company_id, $potrero->id);
        });

        return redirect()
            ->route('users.rotaciones-potreros.index')
            ->with('success', 'Rotación de potrero registrada correctamente.');
    }

    public function edit(RotacionPotrero $rotacionPotrero)
    {
        abort_unless($rotacionPotrero->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $potreros = Potrero::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->orderBy('nombre')
            ->get([
                'id',
                'nombre',
                'estado',
                'dias_descanso_objetivo',
                'fecha_ultimo_descanso',
                'fecha_ultima_ocupacion',
            ])
            ->map(fn($item) => [
                'id' => $item->id,
                'nombre' => $item->nombre,
                'estado' => $item->estado,
                'dias_descanso_objetivo' => $item->dias_descanso_objetivo,
                'dias_descanso_actual' => $item->dias_descanso_actual,
                'estado_sugerido' => $item->estado_sugerido,
                'fecha_ultimo_descanso' => optional($item->fecha_ultimo_descanso)->format('Y-m-d'),
                'fecha_ultima_ocupacion' => optional($item->fecha_ultima_ocupacion)->format('Y-m-d'),
            ]);

        return Inertia::render('Users/RotacionesPotreros/Edit', [
            'rotacion' => [
                'id' => $rotacionPotrero->id,
                'potrero_id' => $rotacionPotrero->potrero_id,
                'fecha_entrada' => optional($rotacionPotrero->fecha_entrada)->format('Y-m-d'),
                'fecha_salida' => optional($rotacionPotrero->fecha_salida)->format('Y-m-d'),
                'lote_nombre' => $rotacionPotrero->lote_nombre,
                'cantidad_animales' => $rotacionPotrero->cantidad_animales,
                'observaciones' => $rotacionPotrero->observaciones,
                'activo' => $rotacionPotrero->activo,
            ],
            'potreros' => $potreros,
        ]);
    }

    public function update(Request $request, RotacionPotrero $rotacionPotrero)
    {
        abort_unless($rotacionPotrero->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $validated = $this->validar($request);

        $potrero = Potrero::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->findOrFail($validated['potrero_id']);

        $this->validarSolapamiento(
            empresaId: $user->company_id,
            potreroId: $potrero->id,
            fechaEntrada: $validated['fecha_entrada'],
            fechaSalida: $validated['fecha_salida'] ?? null,
            excluirId: $rotacionPotrero->id,
        );

        $potreroAnteriorId = $rotacionPotrero->potrero_id;

        DB::transaction(function () use ($validated, $user, $potrero, $rotacionPotrero, $potreroAnteriorId) {
            $rotacionPotrero->update([
                'potrero_id' => $potrero->id,
                'fecha_entrada' => $validated['fecha_entrada'],
                'fecha_salida' => $validated['fecha_salida'] ?? null,
                'lote_nombre' => $validated['lote_nombre'],
                'cantidad_animales' => $validated['cantidad_animales'],
                'observaciones' => $validated['observaciones'] ?? null,
                'activo' => $validated['activo'],
            ]);

            if ($validated['activo']) {
                $this->sincronizarEstadoPotrero(
                    $potrero,
                    $validated['fecha_entrada'],
                    $validated['fecha_salida'] ?? null,
                );
            } else {
                $this->recalcularEstadoPotrero($user->company_id, $potrero->id);
            }

            if ((int) $potreroAnteriorId !== (int) $potrero->id) {
                $this->recalcularEstadoPotrero($user->company_id, (int) $potreroAnteriorId);
            }
        });

        return redirect()
            ->route('users.rotaciones-potreros.index')
            ->with('success', 'Rotación de potrero actualizada correctamente.');
    }

    private function validar(Request $request): array
    {
        return $request->validate([
            'potrero_id' => ['required', 'exists:potreros,id'],
            'fecha_entrada' => ['required', 'date'],
            'fecha_salida' => ['nullable', 'date', 'after_or_equal:fecha_entrada'],
            'lote_nombre' => ['required', 'string', 'max:255'],
            'cantidad_animales' => ['required', 'integer', 'min:0'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);
    }

    private function validarSolapamiento(
        int $empresaId,
        int $potreroId,
        string $fechaEntrada,
        ?string $fechaSalida = null,
        ?int $excluirId = null
    ): void {
        $query = RotacionPotrero::where('empresa_id', $empresaId)
            ->where('potrero_id', $potreroId)
            ->where('activo', true);

        if ($excluirId) {
            $query->where('id', '!=', $excluirId);
        }

        $query->where(function ($q) use ($fechaEntrada, $fechaSalida) {
            if ($fechaSalida) {
                $q->whereDate('fecha_entrada', '<=', $fechaSalida)
                    ->where(function ($sub) use ($fechaEntrada) {
                        $sub->whereNull('fecha_salida')
                            ->orWhereDate('fecha_salida', '>=', $fechaEntrada);
                    });

                return;
            }

            $q->whereNull('fecha_salida')
                ->orWhereDate('fecha_salida', '>=', $fechaEntrada);
        });

        if ($query->exists()) {
            throw ValidationException::withMessages([
                'potrero_id' => 'El potrero ya tiene una rotación activa o solapada en ese periodo.',
            ]);
        }
    }

    private function sincronizarEstadoPotrero(Potrero $potrero, string $fechaEntrada, ?string $fechaSalida = null): void
    {
        if ($fechaSalida) {
            $potrero->update([
                'estado' => 'descanso',
                'fecha_ultima_ocupacion' => $fechaEntrada,
                'fecha_ultimo_descanso' => $fechaSalida,
            ]);

            return;
        }

        $potrero->update([
            'estado' => 'ocupado',
            'fecha_ultima_ocupacion' => $fechaEntrada,
        ]);
    }

    private function recalcularEstadoPotrero(int $empresaId, int $potreroId): void
    {
        $potrero = Potrero::where('empresa_id', $empresaId)->find($potreroId);

        if (!$potrero) {
            return;
        }

        $rotacionActiva = RotacionPotrero::where('empresa_id', $empresaId)
            ->where('potrero_id', $potreroId)
            ->where('activo', true)
            ->whereNull('fecha_salida')
            ->orderByDesc('fecha_entrada')
            ->first();

        if ($rotacionActiva) {
            $potrero->update([
                'estado' => 'ocupado',
                'fecha_ultima_ocupacion' => $rotacionActiva->fecha_entrada,
            ]);

            return;
        }

        $ultimaRotacionCerrada = RotacionPotrero::where('empresa_id', $empresaId)
            ->where('potrero_id', $potreroId)
            ->where('activo', true)
            ->whereNotNull('fecha_salida')
            ->orderByDesc('fecha_salida')
            ->first();

        if ($ultimaRotacionCerrada) {
            $potrero->update([
                'estado' => 'descanso',
                'fecha_ultima_ocupacion' => $ultimaRotacionCerrada->fecha_entrada,
                'fecha_ultimo_descanso' => $ultimaRotacionCerrada->fecha_salida,
            ]);

            return;
        }

        $potrero->update([
            'estado' => 'disponible',
        ]);
    }
}
