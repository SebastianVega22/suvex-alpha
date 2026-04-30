<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Inventario extends Model
{
    protected $table = 'inventarios';

    protected $fillable = [
        'empresa_id',
        'nombre',
        'tipo',
        'unidad_medida',
        'cantidad_actual',
        'cantidad_minima',
        'costo_unitario',
        'fecha_vencimiento',
        'lote',
        'proveedor',
        'requiere_retiro',
        'dias_retiro_leche',
        'observaciones',
        'activo',
    ];

    protected $casts = [
        'cantidad_actual' => 'decimal:2',
        'cantidad_minima' => 'decimal:2',
        'costo_unitario' => 'decimal:2',
        'fecha_vencimiento' => 'date',
        'requiere_retiro' => 'boolean',
        'dias_retiro_leche' => 'integer',
        'activo' => 'boolean',
    ];

    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'empresa_id');
    }

    public function getStockBajoAttribute(): bool
    {
        return $this->cantidad_actual <= $this->cantidad_minima;
    }
    public function historialesClinicos(): HasMany
{
    return $this->hasMany(HistorialClinico::class, 'inventario_id');
}
public function movimientos(): HasMany
{
    return $this->hasMany(MovimientoInventario::class, 'inventario_id');
}
}