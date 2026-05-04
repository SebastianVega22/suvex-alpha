<?php

namespace App\Exports;

use App\Models\ProduccionLeche;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ReporteProduccionExport implements FromCollection, WithHeadings
{
    public function __construct(
        protected int $empresaId,
        protected string $desde,
        protected string $hasta
    ) {}

    public function collection(): Collection
    {
        return ProduccionLeche::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $this->empresaId)
            ->where('activo', true)
            ->whereBetween('fecha', [$this->desde, $this->hasta])
            ->orderBy('fecha')
            ->get()
            ->map(fn($item) => [
                'fecha' => optional($item->fecha)->format('Y-m-d'),
                'animal' => $this->animalLabel($item->ganado),
                'litros_manana' => $item->litros_am,
                'litros_tarde' => $item->litros_pm,
                'total_litros' => $item->litros_total,
                'observaciones' => $item->observaciones,
            ]);
    }

    public function headings(): array
    {
        return [
            'fecha',
            'animal',
            'litros_manana',
            'litros_tarde',
            'total_litros',
            'observaciones',
        ];
    }

    private function animalLabel($animal): string
    {
        if (!$animal) {
            return '-';
        }

        return $animal->codigo . ($animal->nombre ? ' - ' . $animal->nombre : '');
    }
}
