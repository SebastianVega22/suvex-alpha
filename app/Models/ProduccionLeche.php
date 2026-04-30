<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ProduccionLeche extends Model
{
    protected $table = 'produccion_leche';

    protected $fillable = [
        'empresa_id',
        'ganado_id',
        'fecha',
        'litros_am',
        'litros_pm',
        'litros_total',
        'dias_en_leche',
        'etapa_lactancia',
        'observaciones',
        'activo',
    ];

    protected $casts = [
        'fecha' => 'date',
        'litros_am' => 'decimal:2',
        'litros_pm' => 'decimal:2',
        'litros_total' => 'decimal:2',
        'dias_en_leche' => 'integer',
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

    public function racionesCalculadas(): HasMany
    {
        return $this->hasMany(RacionCalculada::class, 'produccion_leche_id');
    }
}