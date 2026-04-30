<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ConfiguracionRacion extends Model
{
    protected $table = 'configuracion_raciones';

    protected $fillable = [
        'empresa_id',
        'nombre',
        'dias_lactancia_min',
        'dias_lactancia_max',
        'litros_min',
        'litros_max',
        'condicion_corporal',
        'kg_concentrado',
        'kg_forraje',
        'kg_suplemento',
        'observaciones',
        'activa',
    ];

    protected $casts = [
        'dias_lactancia_min' => 'integer',
        'dias_lactancia_max' => 'integer',
        'litros_min' => 'decimal:2',
        'litros_max' => 'decimal:2',
        'kg_concentrado' => 'decimal:2',
        'kg_forraje' => 'decimal:2',
        'kg_suplemento' => 'decimal:2',
        'activa' => 'boolean',
    ];

    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'empresa_id');
    }

    public function racionesCalculadas(): HasMany
    {
        return $this->hasMany(RacionCalculada::class, 'configuracion_racion_id');
    }
}