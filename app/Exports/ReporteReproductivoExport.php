<?php

namespace App\Exports;

use App\Models\EventoReproductivo;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ReporteReproductivoExport implements FromCollection, WithHeadings
{
    public function __construct(
        protected int $empresaId,
        protected string $desde,
        protected string $hasta
    ) {}

    public function collection(): Collection
    {
        return EventoReproductivo::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $this->empresaId)
            ->where('activo', true)
            ->whereBetween('fecha_evento', [$this->desde, $this->hasta])
            ->orderBy('fecha_evento')
            ->get()
            ->map(fn($item) => [
                'fecha_evento' => optional($item->fecha_evento)->format('Y-m-d'),
                'animal' => $this->animalLabel($item->ganado),
                'tipo_evento' => $item->tipo_evento,
                'resultado' => $item->resultado,
                'proxima_revision' => optional($item->fecha_proxima_revision)->format('Y-m-d'),
                'parto_probable' => optional($item->fecha_probable_parto)->format('Y-m-d'),
                'secado_probable' => optional($item->fecha_probable_secado)->format('Y-m-d'),
                'observaciones' => $item->observaciones,
            ]);
    }

    public function headings(): array
    {
        return [
            'fecha_evento',
            'animal',
            'tipo_evento',
            'resultado',
            'proxima_revision',
            'parto_probable',
            'secado_probable',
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
