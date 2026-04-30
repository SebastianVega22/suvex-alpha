<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            [
                'name' => 'Super Admin',
                'description' => 'Administrador global del SaaS',
            ],
            [
                'name' => 'Admin',
                'description' => 'Administrador de empresa',
            ],
            [
                'name' => 'Operator',
                'description' => 'Usuario operario con permisos limitados',
            ],
        ];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                ['name' => $role['name']],
                $role
            );
        }
    }
}