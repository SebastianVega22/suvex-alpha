<?php

namespace App\Services;

use App\Models\EventoReproductivo;
use App\Models\Ganado;
use App\Models\HistorialClinico;
use App\Models\Inventario;
use App\Models\MovimientoInventario;
use App\Models\ProduccionLeche;
use Carbon\Carbon;

class ReportesService
{
    public function resumen(int $empresaId, string $desde, string $hasta): array
    {
        $desdeDate = Carbon::parse($desde)->startOfDay();
        $hastaDate = Carbon::parse($hasta)->endOfDay();
        $today = Carbon::today();

        $produccionPorDia = ProduccionLeche::query()
            ->where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereBetween('fecha', [$desdeDate->toDateString(), $hastaDate->toDateString()])
            ->selectRaw('DATE(fecha) as fecha, SUM(litros_total) as litros')
            ->groupByRaw('DATE(fecha)')
            ->orderBy('fecha')
            ->get()
            ->map(fn($item) => [
                'fecha' => $item->fecha,
                'litros' => round((float) $item->litros, 2),
            ]);

        $litrosPeriodo = $produccionPorDia->sum('litros');
        $diasConProduccion = max($produccionPorDia->count(), 1);
        $promedioDiario = round($litrosPeriodo / $diasConProduccion, 2);

        $vacasProduccion = Ganado::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->where('categoria', 'vaca_produccion')
            ->count();

        $promedioPorVaca = $vacasProduccion > 0
            ? round($litrosPeriodo / $vacasProduccion, 2)
            : 0;

        $costoEntradas = MovimientoInventario::where('empresa_id', $empresaId)
            ->where('tipo', 'entrada')
            ->whereBetween('fecha_movimiento', [$desdeDate->toDateString(), $hastaDate->toDateString()])
            ->sum('costo_total');

        $costoSalidas = MovimientoInventario::where('empresa_id', $empresaId)
            ->where('tipo', 'salida')
            ->whereBetween('fecha_movimiento', [$desdeDate->toDateString(), $hastaDate->toDateString()])
            ->sum('costo_total');

        $costoPorLitro = $litrosPeriodo > 0
            ? round((float) $costoSalidas / $litrosPeriodo, 2)
            : 0;

        $partosPeriodo = EventoReproductivo::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->where('tipo_evento', 'parto')
            ->whereBetween('fecha_evento', [$desdeDate->toDateString(), $hastaDate->toDateString()])
            ->count();

        $serviciosPeriodo = EventoReproductivo::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereIn('tipo_evento', ['inseminacion', 'monta'])
            ->whereBetween('fecha_evento', [$desdeDate->toDateString(), $hastaDate->toDateString()])
            ->count();

        $prenecesPeriodo = EventoReproductivo::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->where('tipo_evento', 'diagnostico_prenez')
            ->where('resultado', 'prenada')
            ->whereBetween('fecha_evento', [$desdeDate->toDateString(), $hastaDate->toDateString()])
            ->count();

        $tasaPrenez = $serviciosPeriodo > 0
            ? round(($prenecesPeriodo / $serviciosPeriodo) * 100, 2)
            : 0;

        $diasEnLechePromedio = Ganado::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereNotNull('fecha_parto')
            ->where('estado_reproductivo', 'lactando')
            ->get()
            ->avg(fn($animal) => Carbon::parse($animal->fecha_parto)->diffInDays($today));

        $diasEnLechePromedio = round((float) $diasEnLechePromedio, 1);

        $proximosPartos = EventoReproductivo::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereNotNull('fecha_probable_parto')
            ->whereDate('fecha_probable_parto', '>=', $today)
            ->orderBy('fecha_probable_parto')
            ->take(30)
            ->get();

        $proximosSecados = EventoReproductivo::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereNotNull('fecha_probable_secado')
            ->whereDate('fecha_probable_secado', '>=', $today)
            ->orderBy('fecha_probable_secado')
            ->take(30)
            ->get();

        $proximasRevisiones = EventoReproductivo::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereNotNull('fecha_proxima_revision')
            ->whereDate('fecha_proxima_revision', '>=', $today)
            ->orderBy('fecha_proxima_revision')
            ->take(30)
            ->get();

        $vacasCriticas = Ganado::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->where('estado', 'activo')
            ->where(function ($query) {
                $query->where('estado_reproductivo', 'vacia')
                    ->orWhereNull('estado_reproductivo');
            })
            ->orderBy('codigo')
            ->take(30)
            ->get(['id', 'codigo', 'nombre', 'categoria', 'estado_reproductivo', 'fecha_parto']);

        $retirosActivos = HistorialClinico::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $empresaId)
            ->where('activo', true)
            ->where('requiere_retiro', true)
            ->whereNotNull('fecha_fin_retiro')
            ->whereDate('fecha_fin_retiro', '>=', $today)
            ->orderBy('fecha_fin_retiro')
            ->take(30)
            ->get();

        $stockCritico = Inventario::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereColumn('cantidad_actual', '<=', 'cantidad_minima')
            ->orderBy('nombre')
            ->take(30)
            ->get([
                'id',
                'nombre',
                'tipo',
                'cantidad_actual',
                'cantidad_minima',
                'unidad_medida',
                'costo_unitario',
            ]);

        return [
            'filtros' => [
                'desde' => $desdeDate->toDateString(),
                'hasta' => $hastaDate->toDateString(),
            ],
            'reportes' => [
                'produccion' => [
                    'litrosPeriodo' => round((float) $litrosPeriodo, 2),
                    'promedioDiario' => $promedioDiario,
                    'promedioPorVaca' => $promedioPorVaca,
                    'diasConProduccion' => $produccionPorDia->count(),
                    'produccionPorDia' => $produccionPorDia,
                ],
                'economia' => [
                    'costoEntradas' => round((float) $costoEntradas, 2),
                    'costoSalidas' => round((float) $costoSalidas, 2),
                    'costoPorLitro' => $costoPorLitro,
                ],
                'reproduccion' => [
                    'serviciosPeriodo' => $serviciosPeriodo,
                    'prenecesPeriodo' => $prenecesPeriodo,
                    'tasaPrenez' => $tasaPrenez,
                    'partosPeriodo' => $partosPeriodo,
                    'diasEnLechePromedio' => $diasEnLechePromedio,
                ],
                'proyecciones' => [
                    'partos' => $proximosPartos,
                    'secados' => $proximosSecados,
                    'revisiones' => $proximasRevisiones,
                ],
                'alertas' => [
                    'vacasCriticas' => $vacasCriticas,
                    'retirosActivos' => $retirosActivos,
                    'stockCritico' => $stockCritico,
                ],
            ],
        ];
    }
}
