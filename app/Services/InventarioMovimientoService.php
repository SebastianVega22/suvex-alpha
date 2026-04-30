<?php

namespace App\Services;

use App\Models\HistorialClinico;
use App\Models\Inventario;
use App\Models\MovimientoInventario;
use Illuminate\Support\Facades\DB;
use RuntimeException;
use App\Models\EventoReproductivo;

class InventarioMovimientoService
{
    public function registrarSalidaClinica(HistorialClinico $historial): void
    {
        if (!$historial->inventario_id || !$historial->cantidad_usada) {
            return;
        }

        DB::transaction(function () use ($historial) {
            $inventario = Inventario::where('id', $historial->inventario_id)
                ->lockForUpdate()
                ->firstOrFail();

            $cantidad = (float) $historial->cantidad_usada;
            $stockAnterior = (float) $inventario->cantidad_actual;

            if ($stockAnterior < $cantidad) {
                throw new RuntimeException('No hay stock suficiente para registrar este tratamiento.');
            }

            $stockNuevo = $stockAnterior - $cantidad;
            $costoUnitario = (float) ($inventario->costo_unitario ?? 0);
            $costoTotal = $cantidad * $costoUnitario;

            $inventario->update([
                'cantidad_actual' => $stockNuevo,
            ]);

            MovimientoInventario::create([
                'empresa_id' => $historial->empresa_id,
                'inventario_id' => $inventario->id,
                'origen_type' => HistorialClinico::class,
                'origen_id' => $historial->id,
                'tipo' => 'salida',
                'fecha_movimiento' => now()->toDateString(),
                'cantidad' => $cantidad,
                'stock_anterior' => $stockAnterior,
                'stock_nuevo' => $stockNuevo,
                'costo_unitario' => $costoUnitario,
                'costo_total' => $costoTotal,
                'responsable' => $historial->responsable,
                'descripcion' => 'Salida por evento clínico #' . $historial->id,
            ]);
        });
    }

    public function reversarMovimientosClinicos(HistorialClinico $historial): void
    {
        DB::transaction(function () use ($historial) {
            $movimientos = MovimientoInventario::where('origen_type', HistorialClinico::class)
                ->where('origen_id', $historial->id)
                ->where('tipo', 'salida')
                ->get();

            foreach ($movimientos as $movimiento) {
                $inventario = Inventario::where('id', $movimiento->inventario_id)
                    ->lockForUpdate()
                    ->first();

                if (!$inventario) {
                    continue;
                }

                $cantidad = (float) $movimiento->cantidad;
                $stockAnterior = (float) $inventario->cantidad_actual;
                $stockNuevo = $stockAnterior + $cantidad;

                $inventario->update([
                    'cantidad_actual' => $stockNuevo,
                ]);

                MovimientoInventario::create([
                    'empresa_id' => $movimiento->empresa_id,
                    'inventario_id' => $movimiento->inventario_id,
                    'origen_type' => HistorialClinico::class,
                    'origen_id' => $historial->id,
                    'tipo' => 'entrada',
                    'fecha_movimiento' => now()->toDateString(),
                    'cantidad' => $cantidad,
                    'stock_anterior' => $stockAnterior,
                    'stock_nuevo' => $stockNuevo,
                    'costo_unitario' => $movimiento->costo_unitario,
                    'costo_total' => $movimiento->costo_total,
                    'responsable' => $historial->responsable,
                    'descripcion' => 'Reverso por edición de evento clínico #' . $historial->id,
                ]);

                $movimiento->delete();
            }
        });
    }

    public function registrarEntradaManual(
        Inventario $inventario,
        float $cantidad,
        ?float $costoUnitario = null,
        ?string $responsable = null,
        ?string $descripcion = null,
        ?string $fechaMovimiento = null
    ): MovimientoInventario {
        if ($cantidad <= 0) {
            throw new RuntimeException('La cantidad de entrada debe ser mayor a cero.');
        }

        return DB::transaction(function () use (
            $inventario,
            $cantidad,
            $costoUnitario,
            $responsable,
            $descripcion,
            $fechaMovimiento
        ) {
            $inventario = Inventario::where('id', $inventario->id)
                ->lockForUpdate()
                ->firstOrFail();

            $stockAnterior = (float) $inventario->cantidad_actual;
            $stockNuevo = $stockAnterior + $cantidad;

            $costoUnitarioFinal = $costoUnitario ?? (float) ($inventario->costo_unitario ?? 0);
            $costoTotal = $cantidad * (float) $costoUnitarioFinal;

            $inventario->update([
                'cantidad_actual' => $stockNuevo,
                'costo_unitario' => $costoUnitarioFinal,
            ]);

            return MovimientoInventario::create([
                'empresa_id' => $inventario->empresa_id,
                'inventario_id' => $inventario->id,
                'origen_type' => null,
                'origen_id' => null,
                'tipo' => 'entrada',
                'fecha_movimiento' => $fechaMovimiento ?? now()->toDateString(),
                'cantidad' => $cantidad,
                'stock_anterior' => $stockAnterior,
                'stock_nuevo' => $stockNuevo,
                'costo_unitario' => $costoUnitarioFinal,
                'costo_total' => $costoTotal,
                'responsable' => $responsable,
                'descripcion' => $descripcion,
            ]);
        });
    }

    public function registrarAjusteManual(
        Inventario $inventario,
        float $nuevoStock,
        ?string $responsable = null,
        ?string $descripcion = null,
        ?string $fechaMovimiento = null
    ): MovimientoInventario {
        if ($nuevoStock < 0) {
            throw new RuntimeException('El nuevo stock no puede ser negativo.');
        }

        return DB::transaction(function () use (
            $inventario,
            $nuevoStock,
            $responsable,
            $descripcion,
            $fechaMovimiento
        ) {
            $inventario = Inventario::where('id', $inventario->id)
                ->lockForUpdate()
                ->firstOrFail();

            $stockAnterior = (float) $inventario->cantidad_actual;
            $diferencia = $nuevoStock - $stockAnterior;

            $inventario->update([
                'cantidad_actual' => $nuevoStock,
            ]);

            return MovimientoInventario::create([
                'empresa_id' => $inventario->empresa_id,
                'inventario_id' => $inventario->id,
                'origen_type' => null,
                'origen_id' => null,
                'tipo' => 'ajuste',
                'fecha_movimiento' => $fechaMovimiento ?? now()->toDateString(),
                'cantidad' => abs($diferencia),
                'stock_anterior' => $stockAnterior,
                'stock_nuevo' => $nuevoStock,
                'costo_unitario' => $inventario->costo_unitario,
                'costo_total' => null,
                'responsable' => $responsable,
                'descripcion' => $descripcion,
            ]);
        });
    }
    public function registrarSalidaReproductiva(EventoReproductivo $evento): void
{
    if (!$evento->inventario_id || !$evento->cantidad_pajillas_usadas) {
        return;
    }

    DB::transaction(function () use ($evento) {
        $inventario = Inventario::where('id', $evento->inventario_id)
            ->lockForUpdate()
            ->firstOrFail();

        $cantidad = (float) $evento->cantidad_pajillas_usadas;
        $stockAnterior = (float) $inventario->cantidad_actual;

        if ($stockAnterior < $cantidad) {
            throw new RuntimeException('No hay stock suficiente de pajillas para registrar este evento.');
        }

        $stockNuevo = $stockAnterior - $cantidad;
        $costoUnitario = (float) ($inventario->costo_unitario ?? 0);
        $costoTotal = $cantidad * $costoUnitario;

        $inventario->update([
            'cantidad_actual' => $stockNuevo,
        ]);

        MovimientoInventario::create([
            'empresa_id' => $evento->empresa_id,
            'inventario_id' => $inventario->id,
            'origen_type' => EventoReproductivo::class,
            'origen_id' => $evento->id,
            'tipo' => 'salida',
            'fecha_movimiento' => $evento->fecha_evento,
            'cantidad' => $cantidad,
            'stock_anterior' => $stockAnterior,
            'stock_nuevo' => $stockNuevo,
            'costo_unitario' => $costoUnitario,
            'costo_total' => $costoTotal,
            'responsable' => $evento->responsable,
            'descripcion' => 'Salida por evento reproductivo #' . $evento->id,
        ]);
    });
}

public function reversarMovimientosReproductivos(EventoReproductivo $evento): void
{
    DB::transaction(function () use ($evento) {
        $movimientos = MovimientoInventario::where('origen_type', EventoReproductivo::class)
            ->where('origen_id', $evento->id)
            ->where('tipo', 'salida')
            ->get();

        foreach ($movimientos as $movimiento) {
            $inventario = Inventario::where('id', $movimiento->inventario_id)
                ->lockForUpdate()
                ->first();

            if (!$inventario) {
                continue;
            }

            $cantidad = (float) $movimiento->cantidad;
            $stockAnterior = (float) $inventario->cantidad_actual;
            $stockNuevo = $stockAnterior + $cantidad;

            $inventario->update([
                'cantidad_actual' => $stockNuevo,
            ]);

            MovimientoInventario::create([
                'empresa_id' => $movimiento->empresa_id,
                'inventario_id' => $movimiento->inventario_id,
                'origen_type' => EventoReproductivo::class,
                'origen_id' => $evento->id,
                'tipo' => 'entrada',
                'fecha_movimiento' => now()->toDateString(),
                'cantidad' => $cantidad,
                'stock_anterior' => $stockAnterior,
                'stock_nuevo' => $stockNuevo,
                'costo_unitario' => $movimiento->costo_unitario,
                'costo_total' => $movimiento->costo_total,
                'responsable' => $evento->responsable,
                'descripcion' => 'Reverso por edición de evento reproductivo #' . $evento->id,
            ]);

            $movimiento->delete();
        }
    });
}
}