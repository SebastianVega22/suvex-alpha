<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Potrero extends Model
{
    protected $table = 'potreros';

    protected $fillable = [
        'empresa_id',
        'nombre',
        'area_hectareas',
        'estado',
        'fecha_ultima_ocupacion',
        'fecha_ultimo_descanso',
        'dias_descanso_objetivo',
        'observaciones',
        'activo',
    ];

    protected $casts = [
        'area_hectareas' => 'decimal:2',
        'fecha_ultima_ocupacion' => 'date',
        'fecha_ultimo_descanso' => 'date',
        'dias_descanso_objetivo' => 'integer',
        'activo' => 'boolean',
    ];

    protected $appends = [
        'dias_descanso_actual',
        'estado_sugerido',
    ];

    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'empresa_id');
    }

    public function rotaciones(): HasMany
    {
        return $this->hasMany(RotacionPotrero::class, 'potrero_id');
    }

    public function getDiasDescansoActualAttribute(): int
    {
        if (!$this->fecha_ultimo_descanso) {
            return 0;
        }

        return Carbon::parse($this->fecha_ultimo_descanso)->diffInDays(Carbon::today());
    }

    public function getEstadoSugeridoAttribute(): string
    {
        if (
            $this->estado === 'descanso'
            && $this->dias_descanso_actual >= (int) $this->dias_descanso_objetivo
        ) {
            return 'disponible';
        }

        return $this->estado;
    }
}
