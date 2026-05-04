<?php

namespace App\Exports;

use App\Models\Potrero;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ReportePraderasExport implements FromCollection, WithHeadings
{
    public function __construct(
        protected int $empresaId,
        protected string $desde,
        protected string $hasta
    ) {}

    public function collection(): Collection
    {
        return Potrero::where('empresa_id', $this->empresaId)
            ->where('activo', true)
            ->where(function ($query) {
                $query->whereBetween('fecha_ultima_ocupacion', [$this->desde, $this->hasta])
                    ->orWhereBetween('fecha_ultimo_descanso', [$this->desde, $this->hasta])
                    ->orWhere(function ($sub) {
                        $sub->whereNull('fecha_ultima_ocupacion')
                            ->whereNull('fecha_ultimo_descanso');
                    });
            })
            ->orderBy('nombre')
            ->get()
            ->map(fn($item) => [
                'potrero' => $item->nombre,
                'area' => $item->area_hectareas,
                'estado' => $item->estado,
                'ultima_ocupacion' => optional($item->fecha_ultima_ocupacion)->format('Y-m-d'),
                'ultimo_descanso' => optional($item->fecha_ultimo_descanso)->format('Y-m-d'),
                'dias_descanso' => $item->dias_descanso_actual,
                'descanso_objetivo' => $item->dias_descanso_objetivo,
            ]);
    }

    public function headings(): array
    {
        return [
            'potrero',
            'area',
            'estado',
            'ultima_ocupacion',
            'ultimo_descanso',
            'dias_descanso',
            'descanso_objetivo',
        ];
    }
}
