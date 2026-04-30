<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RacionCalculada extends Model
{
    protected $table = 'raciones_calculadas';

    protected $fillable = [
        'empresa_id',
        'ganado_id',
        'produccion_leche_id',
        'configuracion_racion_id',
        'fecha',
        'litros_total',
        'dias_en_leche',
        'kg_concentrado',
        'kg_forraje',
        'kg_suplemento',
        'costo_concentrado',
        'costo_total',
        'costo_por_litro',
        'observacion_tecnica',
    ];

    protected $casts = [
        'fecha' => 'date',
        'litros_total' => 'decimal:2',
        'dias_en_leche' => 'integer',
        'kg_concentrado' => 'decimal:2',
        'kg_forraje' => 'decimal:2',
        'kg_suplemento' => 'decimal:2',
        'costo_concentrado' => 'decimal:2',
        'costo_total' => 'decimal:2',
        'costo_por_litro' => 'decimal:2',
    ];

    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'empresa_id');
    }

    public function ganado(): BelongsTo
    {
        return $this->belongsTo(Ganado::class, 'ganado_id');
    }

    public function produccionLeche(): BelongsTo
    {
        return $this->belongsTo(ProduccionLeche::class, 'produccion_leche_id');
    }

    public function configuracionRacion(): BelongsTo
    {
        return $this->belongsTo(ConfiguracionRacion::class, 'configuracion_racion_id');
    }
}