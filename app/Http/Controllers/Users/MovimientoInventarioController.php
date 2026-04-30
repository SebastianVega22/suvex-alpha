<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\Inventario;
use App\Models\MovimientoInventario;
use App\Services\InventarioMovimientoService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use RuntimeException;

class MovimientoInventarioController extends Controller
{
    public function __construct(
        protected InventarioMovimientoService $inventarioMovimientoService
    ) {}

    public function index()
    {
        $user = auth()->user();

        $movimientos = MovimientoInventario::with([
            'inventario:id,nombre,tipo,unidad_medida',
        ])
            ->where('empresa_id', $user->company_id)
            ->latest('fecha_movimiento')
            ->latest()
            ->get()
            ->map(fn ($item) => [
                'id' => $item->id,
                'fecha_movimiento' => optional($item->fecha_movimiento)->format('Y-m-d'),
                'tipo' => $item->tipo,
                'cantidad' => $item->cantidad,
                'stock_anterior' => $item->stock_anterior,
                'stock_nuevo' => $item->stock_nuevo,
                'costo_unitario' => $item->costo_unitario,
                'costo_total' => $item->costo_total,
                'responsable' => $item->responsable,
                'descripcion' => $item->descripcion,
                'inventario' => $item->inventario,
            ]);

        return Inertia::render('Users/MovimientosInventario/Index', [
            'movimientos' => $movimientos,
        ]);
    }

    public function createEntrada()
    {
        $user = auth()->user();

        $inventarios = Inventario::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->orderBy('nombre')
            ->get([
                'id',
                'nombre',
                'tipo',
                'unidad_medida',
                'cantidad_actual',
                'costo_unitario',
            ]);

        return Inertia::render('Users/MovimientosInventario/CreateEntrada', [
            'inventarios' => $inventarios,
        ]);
    }

    public function storeEntrada(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'inventario_id' => ['required', 'exists:inventarios,id'],
            'fecha_movimiento' => ['required', 'date'],
            'cantidad' => ['required', 'numeric', 'min:0.01'],
            'costo_unitario' => ['nullable', 'numeric', 'min:0'],
            'responsable' => ['nullable', 'string', 'max:255'],
            'descripcion' => ['nullable', 'string'],
        ]);

        $inventario = Inventario::where('empresa_id', $user->company_id)
            ->findOrFail($validated['inventario_id']);

        try {
            $this->inventarioMovimientoService->registrarEntradaManual(
                inventario: $inventario,
                cantidad: (float) $validated['cantidad'],
                costoUnitario: isset($validated['costo_unitario'])
                    ? (float) $validated['costo_unitario']
                    : null,
                responsable: $validated['responsable'] ?? null,
                descripcion: $validated['descripcion'] ?? null,
                fechaMovimiento: $validated['fecha_movimiento']
            );
        } catch (RuntimeException $e) {
            return back()
                ->withErrors(['cantidad' => $e->getMessage()])
                ->withInput();
        }

        return redirect()
            ->route('users.movimientos-inventario.index')
            ->with('success', 'Entrada de inventario registrada correctamente.');
    }

    public function createAjuste()
    {
        $user = auth()->user();

        $inventarios = Inventario::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->orderBy('nombre')
            ->get([
                'id',
                'nombre',
                'tipo',
                'unidad_medida',
                'cantidad_actual',
                'costo_unitario',
            ]);

        return Inertia::render('Users/MovimientosInventario/CreateAjuste', [
            'inventarios' => $inventarios,
        ]);
    }

    public function storeAjuste(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'inventario_id' => ['required', 'exists:inventarios,id'],
            'fecha_movimiento' => ['required', 'date'],
            'nuevo_stock' => ['required', 'numeric', 'min:0'],
            'responsable' => ['nullable', 'string', 'max:255'],
            'descripcion' => ['nullable', 'string'],
        ]);

        $inventario = Inventario::where('empresa_id', $user->company_id)
            ->findOrFail($validated['inventario_id']);

        try {
            $this->inventarioMovimientoService->registrarAjusteManual(
                inventario: $inventario,
                nuevoStock: (float) $validated['nuevo_stock'],
                responsable: $validated['responsable'] ?? null,
                descripcion: $validated['descripcion'] ?? null,
                fechaMovimiento: $validated['fecha_movimiento']
            );
        } catch (RuntimeException $e) {
            return back()
                ->withErrors(['nuevo_stock' => $e->getMessage()])
                ->withInput();
        }

        return redirect()
            ->route('users.movimientos-inventario.index')
            ->with('success', 'Ajuste de inventario registrado correctamente.');
    }
}