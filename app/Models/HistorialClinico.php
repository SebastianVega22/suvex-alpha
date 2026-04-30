<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;
class HistorialClinico extends Model
{
    protected $table = 'historial_clinico';

    protected $fillable = [
        'empresa_id',
        'ganado_id',
        'inventario_id',
        'tipo_evento',
        'fecha_inicio',
        'fecha_fin',
        'diagnostico',
        'tratamiento',
        'dosis',
        'unidad_dosis',
        'cantidad_usada',
        'requiere_retiro',
        'dias_retiro_leche',
        'fecha_inicio_retiro',
        'fecha_fin_retiro',
        'responsable',
        'observaciones',
        'activo',
    ];

    protected $casts = [
        'fecha_inicio' => 'date',
        'fecha_fin' => 'date',
        'dosis' => 'decimal:2',
        'cantidad_usada' => 'decimal:2',
        'requiere_retiro' => 'boolean',
        'dias_retiro_leche' => 'integer',
        'fecha_inicio_retiro' => 'date',
        'fecha_fin_retiro' => 'date',
        'activo' => 'boolean',
    ];

    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'empresa_id');
    }

    public function ganado(): BelongsTo
    {
        return $this->belongsTo(Ganado::class, 'ganado_id');
    }

    public function inventario(): BelongsTo
    {
        return $this->belongsTo(Inventario::class, 'inventario_id');
    }

    public function getRetiroActivoAttribute(): bool
    {
        if (!$this->requiere_retiro || !$this->fecha_fin_retiro) {
            return false;
        }

        return now()->toDateString() <= $this->fecha_fin_retiro->toDateString();
    }
    public function movimientosInventario(): MorphMany
{
    return $this->morphMany(MovimientoInventario::class, 'origen');
}
}