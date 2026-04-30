<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EventoReproductivo extends Model
{
    protected $table = 'eventos_reproductivos';

    protected $fillable = [
        'empresa_id',
        'ganado_id',
        'inventario_id',
        'tipo_evento',
        'fecha_evento',
        'metodo',
        'toro_nombre',
        'observacion_celo',
        'resultado',
        'fecha_proxima_revision',
        'fecha_probable_parto',
        'fecha_probable_secado',
        'cantidad_pajillas_usadas',
        'responsable',
        'observaciones',
        'activo',
    ];

    protected $casts = [
        'fecha_evento' => 'date',
        'fecha_proxima_revision' => 'date',
        'fecha_probable_parto' => 'date',
        'fecha_probable_secado' => 'date',
        'cantidad_pajillas_usadas' => 'decimal:2',
        'activo' => 'boolean',
    ];

    public function ganado(): BelongsTo
    {
        return $this->belongsTo(Ganado::class, 'ganado_id');
    }

    public function inventario(): BelongsTo
    {
        return $this->belongsTo(Inventario::class, 'inventario_id');
    }
}