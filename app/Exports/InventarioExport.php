<?php

namespace App\Exports;

use App\Models\Inventario;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class InventarioExport implements FromCollection, WithHeadings
{
    public function __construct(
        protected int $empresaId
    ) {}

    public function collection(): Collection
    {
        return Inventario::where('empresa_id', $this->empresaId)
            ->orderBy('nombre')
            ->get()
            ->map(fn ($item) => [
                'nombre' => $item->nombre,
                'tipo' => $item->tipo,
                'unidad_medida' => $item->unidad_medida,
                'cantidad_actual' => $item->cantidad_actual,
                'cantidad_minima' => $item->cantidad_minima,
                'costo_unitario' => $item->costo_unitario,
                'fecha_vencimiento' => optional($item->fecha_vencimiento)->format('Y-m-d'),
                'lote' => $item->lote,
                'proveedor' => $item->proveedor,
                'requiere_retiro' => $item->requiere_retiro ? 1 : 0,
                'dias_retiro_leche' => $item->dias_retiro_leche,
                'observaciones' => $item->observaciones,
                'activo' => $item->activo ? 1 : 0,
            ]);
    }

    public function headings(): array
    {
        return [
            'nombre',
            'tipo',
            'unidad_medida',
            'cantidad_actual',
            'cantidad_minima',
            'costo_unitario',
            'fecha_vencimiento',
            'lote',
            'proveedor',
            'requiere_retiro',
            'dias_retiro_leche',
            'observaciones',
            'activo',
        ];
    }
}