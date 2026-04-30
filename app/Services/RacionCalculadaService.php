<?php

namespace App\Services;

use App\Models\ConfiguracionRacion;
use App\Models\Ganado;
use App\Models\ProduccionLeche;
use App\Models\RacionCalculada;

class RacionCalculadaService
{
    public function calcularYGuardar(ProduccionLeche $produccion): ?RacionCalculada
    {
        $animal = Ganado::find($produccion->ganado_id);

        if (!$animal) {
            return null;
        }

        $condicionCorporal = $this->mapearCondicionCorporal($animal->condicion_corporal);

        $configuracion = ConfiguracionRacion::query()
            ->where('empresa_id', $produccion->empresa_id)
            ->where('activa', true)
            ->when(!is_null($produccion->dias_en_leche), function ($query) use ($produccion) {
                $query->where(function ($q) use ($produccion) {
                    $q->whereNull('dias_lactancia_min')
                        ->orWhere('dias_lactancia_min', '<=', $produccion->dias_en_leche);
                })->where(function ($q) use ($produccion) {
                    $q->whereNull('dias_lactancia_max')
                        ->orWhere('dias_lactancia_max', '>=', $produccion->dias_en_leche);
                });
            })
            ->where(function ($q) use ($produccion) {
                $q->whereNull('litros_min')
                    ->orWhere('litros_min', '<=', $produccion->litros_total);
            })
            ->where(function ($q) use ($produccion) {
                $q->whereNull('litros_max')
                    ->orWhere('litros_max', '>=', $produccion->litros_total);
            })
            ->where(function ($q) use ($condicionCorporal) {
                $q->whereNull('condicion_corporal')
                    ->orWhere('condicion_corporal', $condicionCorporal);
            })
            ->orderByDesc('dias_lactancia_min')
            ->orderByDesc('litros_min')
            ->first();

        if (!$configuracion) {
            return null;
        }

        return RacionCalculada::updateOrCreate(
            [
                'produccion_leche_id' => $produccion->id,
            ],
            [
                'empresa_id' => $produccion->empresa_id,
                'ganado_id' => $produccion->ganado_id,
                'configuracion_racion_id' => $configuracion->id,
                'fecha' => $produccion->fecha,
                'litros_total' => $produccion->litros_total,
                'dias_en_leche' => $produccion->dias_en_leche,
                'kg_concentrado' => $configuracion->kg_concentrado,
                'kg_forraje' => $configuracion->kg_forraje,
                'kg_suplemento' => $configuracion->kg_suplemento,
                'costo_concentrado' => null,
                'costo_total' => null,
                'costo_por_litro' => null,
                'observacion_tecnica' => $configuracion->observaciones,
            ]
        );
    }

    private function mapearCondicionCorporal($valor): ?string
    {
        if (is_null($valor) || $valor === '') {
            return null;
        }

        $valor = (float) $valor;

        if ($valor <= 2.5) {
            return 'baja';
        }

        if ($valor <= 3.5) {
            return 'media';
        }

        return 'alta';
    }
}