<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\Ganado;
use App\Models\MovimientoGanado;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MovimientoGanadoController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $movimientos = MovimientoGanado::with([
            'ganado:id,codigo,nombre,categoria,estado,activo',
        ])
            ->where('empresa_id', $user->company_id)
            ->latest('fecha_movimiento')
            ->latest()
            ->get()
            ->map(fn ($item) => [
                'id' => $item->id,
                'tipo_movimiento' => $item->tipo_movimiento,
                'fecha_movimiento' => optional($item->fecha_movimiento)->format('Y-m-d'),
                'motivo' => $item->motivo,
                'valor' => $item->valor,
                'destino_origen' => $item->destino_origen,
                'responsable' => $item->responsable,
                'observaciones' => $item->observaciones,
                'activo' => $item->activo,
                'ganado' => $item->ganado,
            ]);

        return Inertia::render('Users/MovimientosGanado/Index', [
            'movimientos' => $movimientos,
        ]);
    }

    public function create()
    {
        $user = auth()->user();

        $ganado = Ganado::where('empresa_id', $user->company_id)
            ->orderBy('codigo')
            ->get([
                'id',
                'codigo',
                'nombre',
                'categoria',
                'estado',
                'activo',
            ]);

        return Inertia::render('Users/MovimientosGanado/Create', [
            'ganado' => $ganado,
        ]);
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'ganado_id' => ['required', 'exists:ganado,id'],
            'tipo_movimiento' => ['required', 'in:compra,venta,traslado,muerte,descarte,otro'],
            'fecha_movimiento' => ['required', 'date'],
            'motivo' => ['nullable', 'string', 'max:255'],
            'valor' => ['nullable', 'numeric', 'min:0'],
            'destino_origen' => ['nullable', 'string', 'max:255'],
            'responsable' => ['nullable', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $movimiento = MovimientoGanado::create([
            'empresa_id' => $user->company_id,
            'ganado_id' => $animal->id,
            'tipo_movimiento' => $validated['tipo_movimiento'],
            'fecha_movimiento' => $validated['fecha_movimiento'],
            'motivo' => $validated['motivo'] ?? null,
            'valor' => $validated['valor'] ?? null,
            'destino_origen' => $validated['destino_origen'] ?? null,
            'responsable' => $validated['responsable'] ?? null,
            'observaciones' => $validated['observaciones'] ?? null,
            'activo' => $validated['activo'],
        ]);

        if ($movimiento->activo) {
            $this->actualizarEstadoAnimal($animal, $movimiento);
        }

        return redirect()
            ->route('users.movimientos-ganado.index')
            ->with('success', 'Movimiento de ganado registrado correctamente.');
    }

    public function edit(MovimientoGanado $movimientoGanado)
    {
        abort_unless($movimientoGanado->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $ganado = Ganado::where('empresa_id', $user->company_id)
            ->orderBy('codigo')
            ->get([
                'id',
                'codigo',
                'nombre',
                'categoria',
                'estado',
                'activo',
            ]);

        return Inertia::render('Users/MovimientosGanado/Edit', [
            'movimiento' => [
                'id' => $movimientoGanado->id,
                'ganado_id' => $movimientoGanado->ganado_id,
                'tipo_movimiento' => $movimientoGanado->tipo_movimiento,
                'fecha_movimiento' => optional($movimientoGanado->fecha_movimiento)->format('Y-m-d'),
                'motivo' => $movimientoGanado->motivo,
                'valor' => $movimientoGanado->valor,
                'destino_origen' => $movimientoGanado->destino_origen,
                'responsable' => $movimientoGanado->responsable,
                'observaciones' => $movimientoGanado->observaciones,
                'activo' => $movimientoGanado->activo,
            ],
            'ganado' => $ganado,
        ]);
    }

    public function update(Request $request, MovimientoGanado $movimientoGanado)
    {
        abort_unless($movimientoGanado->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $validated = $request->validate([
            'ganado_id' => ['required', 'exists:ganado,id'],
            'tipo_movimiento' => ['required', 'in:compra,venta,traslado,muerte,descarte,otro'],
            'fecha_movimiento' => ['required', 'date'],
            'motivo' => ['nullable', 'string', 'max:255'],
            'valor' => ['nullable', 'numeric', 'min:0'],
            'destino_origen' => ['nullable', 'string', 'max:255'],
            'responsable' => ['nullable', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $animal = Ganado::where('empresa_id', $user->company_id)
            ->findOrFail($validated['ganado_id']);

        $movimientoGanado->update([
            'ganado_id' => $animal->id,
            'tipo_movimiento' => $validated['tipo_movimiento'],
            'fecha_movimiento' => $validated['fecha_movimiento'],
            'motivo' => $validated['motivo'] ?? null,
            'valor' => $validated['valor'] ?? null,
            'destino_origen' => $validated['destino_origen'] ?? null,
            'responsable' => $validated['responsable'] ?? null,
            'observaciones' => $validated['observaciones'] ?? null,
            'activo' => $validated['activo'],
        ]);

        if ($movimientoGanado->activo) {
            $this->actualizarEstadoAnimal($animal, $movimientoGanado);
        }

        return redirect()
            ->route('users.movimientos-ganado.index')
            ->with('success', 'Movimiento de ganado actualizado correctamente.');
    }

    private function actualizarEstadoAnimal(Ganado $animal, MovimientoGanado $movimiento): void
    {
        $data = [];

        if ($movimiento->tipo_movimiento === 'compra') {
            $data = [
                'estado' => 'activo',
                'activo' => true,
                'origen' => 'compra',
                'fecha_ingreso' => $movimiento->fecha_movimiento,
            ];
        }

        if ($movimiento->tipo_movimiento === 'venta') {
            $data = [
                'estado' => 'vendido',
                'activo' => false,
            ];
        }

        if ($movimiento->tipo_movimiento === 'muerte') {
            $data = [
                'estado' => 'muerto',
                'activo' => false,
            ];
        }

        if ($movimiento->tipo_movimiento === 'descarte') {
            $data = [
                'estado' => 'descartado',
                'activo' => false,
            ];
        }

        if ($movimiento->tipo_movimiento === 'traslado') {
            $data = [
                'estado' => 'trasladado',
                'activo' => false,
            ];
        }

        if (!empty($data)) {
            $animal->update($data);
        }
    }
}