<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

use Illuminate\Database\Eloquent\Relations\HasOne;
class Company extends Model
{
    protected $fillable = [
        'name',
        'logo_path',
        'email',
        'phone',
        'address',
        'max_users',
        'is_active',
    ];

    protected $casts = [
        'max_users' => 'integer',
        'is_active' => 'boolean',
    ];

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }
    public function subscriptions(): HasMany
{
    return $this->hasMany(CompanySubscription::class);
}

public function activeSubscription(): HasOne
{
    return $this->hasOne(CompanySubscription::class)->where('is_active', true);
}
}
