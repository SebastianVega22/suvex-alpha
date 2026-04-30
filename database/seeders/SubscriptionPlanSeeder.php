<?php

namespace Database\Seeders;

use App\Models\SubscriptionPlan;
use Illuminate\Database\Seeder;

class SubscriptionPlanSeeder extends Seeder
{
    public function run(): void
    {
        $plans = [
            [
                'name' => 'Prueba 15 días',
                'code' => 'trial_15',
                'duration_days' => 15,
                'price' => 0,
                'user_limit' => 3,
                'is_active' => true,
                'description' => 'Plan de prueba gratuito por 15 días.',
            ],
            [
                'name' => 'Mensual',
                'code' => 'monthly_30',
                'duration_days' => 30,
                'price' => 0,
                'user_limit' => 10,
                'is_active' => true,
                'description' => 'Plan mensual de 30 días.',
            ],
            [
                'name' => 'Anual',
                'code' => 'yearly_365',
                'duration_days' => 365,
                'price' => 0,
                'user_limit' => 50,
                'is_active' => true,
                'description' => 'Plan anual.',
            ],
        ];

        foreach ($plans as $plan) {
            SubscriptionPlan::updateOrCreate(
                ['code' => $plan['code']],
                $plan
            );
        }
    }
}