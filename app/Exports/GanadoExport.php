<?php

namespace App\Exports;

use App\Models\Ganado;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class GanadoExport implements FromCollection, WithHeadings
{
    public function __construct(
        protected int $empresaId
    ) {}

    public function collection(): Collection
    {
        return Ganado::where('empresa_id', $this->empresaId)
            ->orderBy('codigo')
            ->get()
            ->map(fn ($animal) => [
                'codigo' => $animal->codigo,
                'nombre' => $animal->nombre,
                'especie' => $animal->especie,
                'raza' => $animal->raza,
                'color' => $animal->color,
                'sexo' => $animal->sexo,
                'edad_meses' => $animal->edad_meses,
                'peso_kg' => $animal->peso_kg,
                'fecha_parto' => optional($animal->fecha_parto)->format('Y-m-d'),
                'condicion_corporal' => $animal->condicion_corporal,
                'estado_reproductivo' => $animal->estado_reproductivo,
                'origen' => $animal->origen,
                'fecha_ingreso' => optional($animal->fecha_ingreso)->format('Y-m-d'),
                'categoria' => $animal->categoria,
                'estado' => $animal->estado,
                'notas' => $animal->notas,
                'activo' => $animal->activo ? 1 : 0,
            ]);
    }

    public function headings(): array
    {
        return [
            'codigo',
            'nombre',
            'especie',
            'raza',
            'color',
            'sexo',
            'edad_meses',
            'peso_kg',
            'fecha_parto',
            'condicion_corporal',
            'estado_reproductivo',
            'origen',
            'fecha_ingreso',
            'categoria',
            'estado',
            'notas',
            'activo',
        ];
    }
}