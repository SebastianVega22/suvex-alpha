<?php

namespace App\Imports;

use App\Models\Ganado;
use Illuminate\Validation\Rule;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;
use Maatwebsite\Excel\Concerns\SkipsErrors;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Maatwebsite\Excel\Concerns\SkipsOnError;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
class GanadoImport implements ToModel, WithHeadingRow, WithValidation, SkipsOnFailure, SkipsOnError
{
    use SkipsFailures, SkipsErrors;
    public function __construct(
        protected int $empresaId
    ) {}

    public function model(array $row)
    {
        return Ganado::updateOrCreate(
            [
                'empresa_id' => $this->empresaId,
                'codigo' => $row['codigo'],
            ],
            [
                'nombre' => $row['nombre'] ?? null,
                'especie' => $row['especie'] ?? 'bovino',
                'raza' => $row['raza'] ?? null,
                'color' => $row['color'] ?? null,
                'sexo' => $row['sexo'],
                'edad_meses' => $row['edad_meses'] ?? null,
                'peso_kg' => $row['peso_kg'] ?? null,
                'fecha_parto' => $row['fecha_parto'] ?? null,
                'condicion_corporal' => $row['condicion_corporal'] ?? null,
                'estado_reproductivo' => $row['estado_reproductivo'] ?? 'vacia',
                'origen' => $row['origen'] ?? 'nacimiento',
                'fecha_ingreso' => $row['fecha_ingreso'] ?? null,
                'categoria' => $row['categoria'] ?? null,
                'estado' => $row['estado'] ?? 'activo',
                'notas' => $row['notas'] ?? null,
                'activo' => isset($row['activo']) ? (bool) $row['activo'] : true,
            ]
        );
    }

    public function rules(): array
    {
        return [
            '*.codigo' => ['required', 'string'],
            '*.sexo' => ['required', Rule::in(['hembra', 'macho'])],
            '*.especie' => ['nullable', Rule::in(['bovino', 'bufalino', 'caprino', 'ovino', 'porcino'])],
            '*.origen' => ['nullable', Rule::in(['nacimiento', 'compra', 'traslado', 'otro'])],
            '*.categoria' => ['nullable', Rule::in([
                'ternera',
                'ternero',
                'novilla',
                'novillo',
                'vaca_produccion',
                'vaca_seca',
                'toro',
            ])],
            '*.estado' => ['nullable', Rule::in([
                'activo',
                'vendido',
                'muerto',
                'descartado',
                'trasladado',
            ])],
            '*.estado_reproductivo' => ['nullable', Rule::in([
                'vacia',
                'servida',
                'prenada',
                'lactando',
                'seca',
            ])],
        ];
    }
}