<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MovimientoGanado extends Model
{
    protected $table = 'movimientos_ganado';

    protected $fillable = [
        'empresa_id',
        'ganado_id',
        'tipo_movimiento',
        'fecha_movimiento',
        'motivo',
        'valor',
        'destino_origen',
        'responsable',
        'observaciones',
        'activo',
    ];

    protected $casts = [
        'fecha_movimiento' => 'date',
        'valor' => 'decimal:2',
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
}