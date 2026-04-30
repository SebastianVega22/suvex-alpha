<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class MovimientoInventario extends Model
{
    protected $table = 'movimientos_inventario';

    protected $fillable = [
        'empresa_id',
        'inventario_id',
        'origen_type',
        'origen_id',
        'tipo',
        'fecha_movimiento',
        'cantidad',
        'stock_anterior',
        'stock_nuevo',
        'costo_unitario',
        'costo_total',
        'responsable',
        'descripcion',
    ];

    protected $casts = [
        'fecha_movimiento' => 'date',
        'cantidad' => 'decimal:2',
        'stock_anterior' => 'decimal:2',
        'stock_nuevo' => 'decimal:2',
        'costo_unitario' => 'decimal:2',
        'costo_total' => 'decimal:2',
    ];

    public function inventario(): BelongsTo
    {
        return $this->belongsTo(Inventario::class, 'inventario_id');
    }

    public function origen(): MorphTo
    {
        return $this->morphTo();
    }
}