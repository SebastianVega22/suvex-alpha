<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Inventario;
use Illuminate\Database\Seeder;

class InventarioSeeder extends Seeder
{
    public function run(): void
    {
        $company = Company::where('name', 'Finca Demo')->first();

        if (!$company) {
            return;
        }

        $productos = [
            [
                'nombre' => 'Concentrado leche 18%',
                'tipo' => 'concentrado',
                'unidad_medida' => 'bulto',
                'cantidad_actual' => 25,
                'cantidad_minima' => 5,
                'costo_unitario' => 85000,
                'fecha_vencimiento' => null,
                'lote' => 'CONC-001',
                'proveedor' => 'Agroinsumos La Finca',
                'requiere_retiro' => false,
                'dias_retiro_leche' => null,
                'observaciones' => 'Concentrado para vacas en producción.',
                'activo' => true,
            ],
            [
                'nombre' => 'Sal mineralizada',
                'tipo' => 'suplemento',
                'unidad_medida' => 'kg',
                'cantidad_actual' => 80,
                'cantidad_minima' => 20,
                'costo_unitario' => 3200,
                'fecha_vencimiento' => null,
                'lote' => 'SAL-001',
                'proveedor' => 'NutriCampo',
                'requiere_retiro' => false,
                'dias_retiro_leche' => null,
                'observaciones' => 'Suplemento mineral diario.',
                'activo' => true,
            ],
            [
                'nombre' => 'Heno de pasto',
                'tipo' => 'forraje',
                'unidad_medida' => 'kg',
                'cantidad_actual' => 350,
                'cantidad_minima' => 100,
                'costo_unitario' => 900,
                'fecha_vencimiento' => null,
                'lote' => 'HENO-001',
                'proveedor' => 'Proveedor local',
                'requiere_retiro' => false,
                'dias_retiro_leche' => null,
                'observaciones' => 'Reserva de forraje para verano.',
                'activo' => true,
            ],
            [
                'nombre' => 'Antibiótico intramamario',
                'tipo' => 'medicamento',
                'unidad_medida' => 'dosis',
                'cantidad_actual' => 12,
                'cantidad_minima' => 4,
                'costo_unitario' => 18000,
                'fecha_vencimiento' => '2026-12-31',
                'lote' => 'MED-001',
                'proveedor' => 'Veterinaria Central',
                'requiere_retiro' => true,
                'dias_retiro_leche' => 5,
                'observaciones' => 'Usar solo con indicación veterinaria.',
                'activo' => true,
            ],
            [
                'nombre' => 'Desparasitante bovino',
                'tipo' => 'medicamento',
                'unidad_medida' => 'ml',
                'cantidad_actual' => 500,
                'cantidad_minima' => 100,
                'costo_unitario' => 120,
                'fecha_vencimiento' => '2026-08-15',
                'lote' => 'DESP-001',
                'proveedor' => 'Veterinaria Central',
                'requiere_retiro' => true,
                'dias_retiro_leche' => 3,
                'observaciones' => 'Registrar tratamiento en historial clínico.',
                'activo' => true,
            ],
            [
                'nombre' => 'Pajilla Holstein',
                'tipo' => 'pajilla',
                'unidad_medida' => 'unidad',
                'cantidad_actual' => 15,
                'cantidad_minima' => 5,
                'costo_unitario' => 45000,
                'fecha_vencimiento' => null,
                'lote' => 'PAJ-HOL-001',
                'proveedor' => 'Genética Ganadera',
                'requiere_retiro' => false,
                'dias_retiro_leche' => null,
                'observaciones' => 'Material para inseminación artificial.',
                'activo' => true,
            ],
            [
                'nombre' => 'Pajilla Jersey',
                'tipo' => 'pajilla',
                'unidad_medida' => 'unidad',
                'cantidad_actual' => 3,
                'cantidad_minima' => 5,
                'costo_unitario' => 42000,
                'fecha_vencimiento' => null,
                'lote' => 'PAJ-JER-001',
                'proveedor' => 'Genética Ganadera',
                'requiere_retiro' => false,
                'dias_retiro_leche' => null,
                'observaciones' => 'Stock bajo de pajillas Jersey.',
                'activo' => true,
            ],
            [
                'nombre' => 'Guantes largos veterinarios',
                'tipo' => 'herramienta',
                'unidad_medida' => 'unidad',
                'cantidad_actual' => 50,
                'cantidad_minima' => 10,
                'costo_unitario' => 800,
                'fecha_vencimiento' => null,
                'lote' => 'GUANT-001',
                'proveedor' => 'Agrovet',
                'requiere_retiro' => false,
                'dias_retiro_leche' => null,
                'observaciones' => 'Uso en palpación y procedimientos.',
                'activo' => true,
            ],
        ];

        foreach ($productos as $producto) {
            Inventario::updateOrCreate(
                [
                    'empresa_id' => $company->id,
                    'nombre' => $producto['nombre'],
                    'lote' => $producto['lote'],
                ],
                array_merge($producto, [
                    'empresa_id' => $company->id,
                ])
            );
        }
    }
}