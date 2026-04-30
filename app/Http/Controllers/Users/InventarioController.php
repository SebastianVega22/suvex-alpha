<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\Inventario;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Exports\InventarioExport;
use App\Imports\InventarioImport;
use Maatwebsite\Excel\Facades\Excel;
class InventarioController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $inventarios = Inventario::where('empresa_id', $user->company_id)
            ->latest()
            ->get()
            ->map(fn ($item) => [
                'id' => $item->id,
                'nombre' => $item->nombre,
                'tipo' => $item->tipo,
                'unidad_medida' => $item->unidad_medida,
                'cantidad_actual' => $item->cantidad_actual,
                'cantidad_minima' => $item->cantidad_minima,
                'costo_unitario' => $item->costo_unitario,
                'fecha_vencimiento' => optional($item->fecha_vencimiento)->format('Y-m-d'),
                'lote' => $item->lote,
                'proveedor' => $item->proveedor,
                'requiere_retiro' => $item->requiere_retiro,
                'dias_retiro_leche' => $item->dias_retiro_leche,
                'observaciones' => $item->observaciones,
                'activo' => $item->activo,
                'stock_bajo' => $item->stock_bajo,
            ]);

        return Inertia::render('Users/Inventario/Index', [
            'inventarios' => $inventarios,
        ]);
    }

    public function create()
    {
        return Inertia::render('Users/Inventario/Create');
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'nombre' => ['required', 'string', 'max:255'],
            'tipo' => ['required', 'in:concentrado,forraje,medicamento,pajilla,suplemento,herramienta,otro'],
            'unidad_medida' => ['required', 'in:kg,bulto,litro,ml,unidad,dosis'],
            'cantidad_actual' => ['required', 'numeric', 'min:0'],
            'cantidad_minima' => ['required', 'numeric', 'min:0'],
            'costo_unitario' => ['nullable', 'numeric', 'min:0'],
            'fecha_vencimiento' => ['nullable', 'date'],
            'lote' => ['nullable', 'string', 'max:255'],
            'proveedor' => ['nullable', 'string', 'max:255'],
            'requiere_retiro' => ['required', 'boolean'],
            'dias_retiro_leche' => ['nullable', 'integer', 'min:0'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        Inventario::create([
            ...$validated,
            'empresa_id' => $user->company_id,
        ]);

        return redirect()
            ->route('users.inventario.index')
            ->with('success', 'Producto registrado correctamente.');
    }

    public function edit(Inventario $inventario)
    {
        abort_unless($inventario->empresa_id === auth()->user()->company_id, 403);

        return Inertia::render('Users/Inventario/Edit', [
            'inventario' => [
                'id' => $inventario->id,
                'nombre' => $inventario->nombre,
                'tipo' => $inventario->tipo,
                'unidad_medida' => $inventario->unidad_medida,
                'cantidad_actual' => $inventario->cantidad_actual,
                'cantidad_minima' => $inventario->cantidad_minima,
                'costo_unitario' => $inventario->costo_unitario,
                'fecha_vencimiento' => optional($inventario->fecha_vencimiento)->format('Y-m-d'),
                'lote' => $inventario->lote,
                'proveedor' => $inventario->proveedor,
                'requiere_retiro' => $inventario->requiere_retiro,
                'dias_retiro_leche' => $inventario->dias_retiro_leche,
                'observaciones' => $inventario->observaciones,
                'activo' => $inventario->activo,
            ],
        ]);
    }

    public function update(Request $request, Inventario $inventario)
    {
        abort_unless($inventario->empresa_id === auth()->user()->company_id, 403);

        $validated = $request->validate([
            'nombre' => ['required', 'string', 'max:255'],
            'tipo' => ['required', 'in:concentrado,forraje,medicamento,pajilla,suplemento,herramienta,otro'],
            'unidad_medida' => ['required', 'in:kg,bulto,litro,ml,unidad,dosis'],
            'cantidad_actual' => ['required', 'numeric', 'min:0'],
            'cantidad_minima' => ['required', 'numeric', 'min:0'],
            'costo_unitario' => ['nullable', 'numeric', 'min:0'],
            'fecha_vencimiento' => ['nullable', 'date'],
            'lote' => ['nullable', 'string', 'max:255'],
            'proveedor' => ['nullable', 'string', 'max:255'],
            'requiere_retiro' => ['required', 'boolean'],
            'dias_retiro_leche' => ['nullable', 'integer', 'min:0'],
            'observaciones' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $inventario->update($validated);

        return redirect()
            ->route('users.inventario.index')
            ->with('success', 'Producto actualizado correctamente.');
    }
    public function export()
{
    return Excel::download(
        new InventarioExport(auth()->user()->company_id),
        'inventario.xlsx'
    );
}
public function template()
{
    return Excel::download(
        new InventarioExport(auth()->user()->company_id),
        'plantilla_inventario.xlsx'
    );
}

public function import(Request $request)
{
    $request->validate([
        'archivo' => ['required', 'file', 'mimes:xlsx,xls,csv'],
    ]);

    Excel::import(
        new InventarioImport(auth()->user()->company_id),
        $request->file('archivo')
    );

    return redirect()
        ->route('users.inventario.index')
        ->with('success', 'Inventario importado correctamente.');
}
}