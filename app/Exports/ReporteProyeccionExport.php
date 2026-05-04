<?php

namespace App\Exports;

use App\Models\EventoReproductivo;
use Carbon\Carbon;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ReporteProyeccionExport implements FromCollection, WithHeadings
{
    public function __construct(
        protected int $empresaId,
        protected string $desde,
        protected string $hasta
    ) {}

    public function collection(): Collection
    {
        $today = Carbon::today();

        $partos = EventoReproductivo::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $this->empresaId)
            ->where('activo', true)
            ->whereNotNull('fecha_probable_parto')
            ->whereBetween('fecha_probable_parto', [$this->desde, $this->hasta])
            ->get()
            ->map(fn($item) => [
                'animal' => $this->animalLabel($item->ganado),
                'evento' => 'parto',
                'fecha_proyectada' => optional($item->fecha_probable_parto)->format('Y-m-d'),
                'dias_restantes' => $item->fecha_probable_parto
                    ? $today->diffInDays($item->fecha_probable_parto, false)
                    : null,
                'observaciones' => $item->observaciones,
            ]);

        $secados = EventoReproductivo::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $this->empresaId)
            ->where('activo', true)
            ->whereNotNull('fecha_probable_secado')
            ->whereBetween('fecha_probable_secado', [$this->desde, $this->hasta])
            ->get()
            ->map(fn($item) => [
                'animal' => $this->animalLabel($item->ganado),
                'evento' => 'secado',
                'fecha_proyectada' => optional($item->fecha_probable_secado)->format('Y-m-d'),
                'dias_restantes' => $item->fecha_probable_secado
                    ? $today->diffInDays($item->fecha_probable_secado, false)
                    : null,
                'observaciones' => $item->observaciones,
            ]);

        return $partos
            ->concat($secados)
            ->sortBy('fecha_proyectada')
            ->values();
    }

    public function headings(): array
    {
        return [
            'animal',
            'evento',
            'fecha_proyectada',
            'dias_restantes',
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
