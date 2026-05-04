<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RotacionPotrero extends Model
{
    protected $table = 'rotaciones_potreros';

    protected $fillable = [
        'empresa_id',
        'potrero_id',
        'fecha_entrada',
        'fecha_salida',
        'lote_nombre',
        'cantidad_animales',
        'observaciones',
        'activo',
    ];

    protected $casts = [
        'fecha_entrada' => 'date',
        'fecha_salida' => 'date',
        'cantidad_animales' => 'integer',
        'activo' => 'boolean',
    ];

    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'empresa_id');
    }

    public function potrero(): BelongsTo
    {
        return $this->belongsTo(Potrero::class, 'potrero_id');
    }
}
