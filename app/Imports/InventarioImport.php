<?php

namespace App\Imports;

use App\Models\Inventario;
use Illuminate\Validation\Rule;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;
use Maatwebsite\Excel\Concerns\SkipsErrors;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Maatwebsite\Excel\Concerns\SkipsOnError;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;

class InventarioImport implements ToModel, WithHeadingRow, WithValidation, SkipsOnFailure, SkipsOnError
{
    use SkipsFailures, SkipsErrors;
    public function __construct(
        protected int $empresaId
    ) {}

    public function model(array $row)
    {
        return Inventario::updateOrCreate(
            [
                'empresa_id' => $this->empresaId,
                'nombre' => $row['nombre'],
                'lote' => $row['lote'] ?? null,
            ],
            [
                'tipo' => $row['tipo'] ?? 'otro',
                'unidad_medida' => $row['unidad_medida'] ?? 'unidad',
                'cantidad_actual' => $row['cantidad_actual'] ?? 0,
                'cantidad_minima' => $row['cantidad_minima'] ?? 0,
                'costo_unitario' => $row['costo_unitario'] ?? null,
                'fecha_vencimiento' => $row['fecha_vencimiento'] ?? null,
                'proveedor' => $row['proveedor'] ?? null,
                'requiere_retiro' => isset($row['requiere_retiro']) ? (bool) $row['requiere_retiro'] : false,
                'dias_retiro_leche' => $row['dias_retiro_leche'] ?? null,
                'observaciones' => $row['observaciones'] ?? null,
                'activo' => isset($row['activo']) ? (bool) $row['activo'] : true,
            ]
        );
    }

    public function rules(): array
    {
        return [
            '*.nombre' => ['required', 'string'],
            '*.tipo' => ['nullable', Rule::in([
                'concentrado',
                'forraje',
                'medicamento',
                'pajilla',
                'suplemento',
                'herramienta',
                'otro',
            ])],
            '*.unidad_medida' => ['nullable', Rule::in([
                'kg',
                'bulto',
                'litro',
                'ml',
                'unidad',
                'dosis',
            ])],
            '*.cantidad_actual' => ['nullable', 'numeric', 'min:0'],
            '*.cantidad_minima' => ['nullable', 'numeric', 'min:0'],
            '*.costo_unitario' => ['nullable', 'numeric', 'min:0'],
        ];
    }
}