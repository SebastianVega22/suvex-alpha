<?php

namespace App\Services;

use App\Models\EventoReproductivo;
use App\Models\Ganado;
use App\Models\HistorialClinico;
use App\Models\Inventario;
use App\Models\MovimientoInventario;
use App\Models\ProduccionLeche;
use Carbon\Carbon;

class IndicadoresService
{
    public function resumen(int $empresaId, string $desde, string $hasta): array
    {
        $desde = Carbon::parse($desde)->startOfDay();
        $hasta = Carbon::parse($hasta)->endOfDay();
        $today = Carbon::today();

        $produccionPeriodo = ProduccionLeche::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereBetween('fecha', [$desde, $hasta])
            ->sum('litros_total');

        $vacasProduccion = Ganado::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->where('estado', 'activo')
            ->where('categoria', 'vaca_produccion')
            ->count();

        $promedioPorVaca = $vacasProduccion > 0
            ? round((float) $produccionPeriodo / $vacasProduccion, 2)
            : 0;

        return [
            'kpis' => [
                'animalesActivos' => Ganado::where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->where('estado', 'activo')
                    ->count(),

                'produccionPeriodo' => round((float) $produccionPeriodo, 2),
                'promedioPorVaca' => $promedioPorVaca,

                'vacasProduccion' => $vacasProduccion,

                'vacasSecas' => Ganado::where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->where('categoria', 'vaca_seca')
                    ->count(),

                'vacasPrenadas' => Ganado::where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->where('estado_reproductivo', 'prenada')
                    ->count(),

                'vacasVacias' => Ganado::where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->where('estado_reproductivo', 'vacia')
                    ->count(),

                'stockBajo' => Inventario::where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->whereColumn('cantidad_actual', '<=', 'cantidad_minima')
                    ->count(),

                'retirosActivos' => HistorialClinico::where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->where('requiere_retiro', true)
                    ->whereNotNull('fecha_fin_retiro')
                    ->whereDate('fecha_fin_retiro', '>=', $today)
                    ->count(),

                'gastoInventarioPeriodo' => round((float) MovimientoInventario::where('empresa_id', $empresaId)
                    ->where('tipo', 'entrada')
                    ->whereBetween('created_at', [$desde, $hasta])
                    ->sum('costo_total'), 2),
            ],

            'alertas' => [
                'stockBajo' => Inventario::where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->whereColumn('cantidad_actual', '<=', 'cantidad_minima')
                    ->orderBy('nombre')
                    ->take(5)
                    ->get(['id', 'nombre', 'cantidad_actual', 'cantidad_minima', 'unidad_medida']),

                'retirosActivos' => HistorialClinico::with('ganado:id,codigo,nombre')
                    ->where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->where('requiere_retiro', true)
                    ->whereNotNull('fecha_fin_retiro')
                    ->whereDate('fecha_fin_retiro', '>=', $today)
                    ->orderBy('fecha_fin_retiro')
                    ->take(5)
                    ->get(['id', 'ganado_id', 'tipo_evento', 'fecha_fin_retiro']),
            ],

            'proximos' => [
                'partos' => EventoReproductivo::with('ganado:id,codigo,nombre')
                    ->where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->whereNotNull('fecha_probable_parto')
                    ->whereBetween('fecha_probable_parto', [$today, $today->copy()->addDays(60)])
                    ->orderBy('fecha_probable_parto')
                    ->take(5)
                    ->get(['id', 'ganado_id', 'fecha_probable_parto']),

                'secados' => EventoReproductivo::with('ganado:id,codigo,nombre')
                    ->where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->whereNotNull('fecha_probable_secado')
                    ->whereBetween('fecha_probable_secado', [$today, $today->copy()->addDays(60)])
                    ->orderBy('fecha_probable_secado')
                    ->take(5)
                    ->get(['id', 'ganado_id', 'fecha_probable_secado']),

                'revisiones' => EventoReproductivo::with('ganado:id,codigo,nombre')
                    ->where('empresa_id', $empresaId)
                    ->where('activo', true)
                    ->whereNotNull('fecha_proxima_revision')
                    ->whereBetween('fecha_proxima_revision', [$today, $today->copy()->addDays(30)])
                    ->orderBy('fecha_proxima_revision')
                    ->take(5)
                    ->get(['id', 'ganado_id', 'fecha_proxima_revision']),
            ],

            'filtros' => [
                'desde' => $desde->format('Y-m-d'),
                'hasta' => $hasta->format('Y-m-d'),
            ],
        ];
    }
}