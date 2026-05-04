<?php

namespace App\Exports;

use App\Models\Inventario;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ReporteInventarioExport implements FromCollection, WithHeadings
{
    public function __construct(
        protected int $empresaId,
        protected string $desde,
        protected string $hasta
    ) {}

    public function collection(): Collection
    {
        return Inventario::where('empresa_id', $this->empresaId)
            ->where('activo', true)
            ->where(function ($query) {
                $query->whereHas('movimientos', function ($movimientos) {
                    $movimientos->whereBetween('fecha_movimiento', [$this->desde, $this->hasta]);
                })
                    ->orWhereDoesntHave('movimientos');
            })
            ->orderBy('nombre')
            ->get()
            ->map(fn($item) => [
                'producto' => $item->nombre,
                'tipo' => $item->tipo,
                'stock_actual' => $item->cantidad_actual,
                'stock_minimo' => $item->cantidad_minima,
                'unidad' => $item->unidad_medida,
                'costo_unitario' => $item->costo_unitario,
                'estado' => $item->stock_bajo ? 'Critico' : 'Normal',
            ]);
    }

    public function headings(): array
    {
        return [
            'producto',
            'tipo',
            'stock_actual',
            'stock_minimo',
            'unidad',
            'costo_unitario',
            'estado',
        ];
    }
}
