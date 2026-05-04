<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Models\MovimientoGanado;
use App\Models\EventoReproductivo;
use App\Models\HistorialClinico;
use App\Models\ProduccionLeche;
use App\Models\RacionCalculada;
class Ganado extends Model
{
    protected $table = 'ganado';

    protected $fillable = [
    'empresa_id',
    'codigo',
    'nombre',
    'especie',
    'raza',
    'color',
    'sexo',
    'edad_meses',
    'peso_kg',
    'fecha_parto',
    'numero_partos',
    'estado_reproductivo',
    'condicion_corporal',
    'origen',
    'fecha_ingreso',
    'categoria',
    'estado',
    'madre_id',
    'padre_id',
    'foto_path',
    'qr_path',
    'notas',
    'activo',
];

    protected $casts = [
        'edad_meses' => 'integer',
        'peso_kg' => 'decimal:2',
        'condicion_corporal' => 'decimal:2',
        'numero_partos' => 'integer',
        'fecha_parto' => 'date',
        'fecha_ingreso' => 'date',
        'activo' => 'boolean',
    ];

    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'empresa_id');
    }

    public function madre(): BelongsTo
    {
        return $this->belongsTo(Ganado::class, 'madre_id');
    }

    public function padre(): BelongsTo
    {
        return $this->belongsTo(Ganado::class, 'padre_id');
    }

    public function hijosComoMadre(): HasMany
    {
        return $this->hasMany(Ganado::class, 'madre_id');
    }

    public function hijosComoPadre(): HasMany
    {
        return $this->hasMany(Ganado::class, 'padre_id');
    }

    public function produccionesLeche(): HasMany
    {
        return $this->hasMany(ProduccionLeche::class, 'ganado_id');
    }

    public function racionesCalculadas(): HasMany
    {
        return $this->hasMany(RacionCalculada::class, 'ganado_id');
    }
    public function historialClinico(): HasMany
{
    return $this->hasMany(HistorialClinico::class, 'ganado_id');
}

public function eventosReproductivos(): HasMany
{
    return $this->hasMany(EventoReproductivo::class, 'ganado_id');
}
public function movimientosGanado(): HasMany
{
    return $this->hasMany(MovimientoGanado::class, 'ganado_id');
}
}