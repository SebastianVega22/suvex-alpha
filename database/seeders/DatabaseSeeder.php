<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Ganado;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $superAdminRole = Role::firstOrCreate(
            ['name' => 'Super Admin'],
            ['description' => 'Administrador global']
        );

        $adminRole = Role::firstOrCreate(
            ['name' => 'Admin'],
            ['description' => 'Administrador de empresa']
        );

        $operatorRole = Role::firstOrCreate(
            ['name' => 'Operator'],
            ['description' => 'Operario']
        );

        $company = Company::firstOrCreate(
            ['name' => 'Finca Demo'],
            [
                'email' => 'demo@farmss.com',
                'phone' => '3000000000',
                'address' => 'Zona rural',
                'max_users' => 10,
                'is_active' => true,
            ]
        );

        User::firstOrCreate(
            ['email' => 'superadmin@farmss.com'],
            [
                'company_id' => null,
                'role_id' => $superAdminRole->id,
                'name' => 'Super Admin',
                'username' => 'superadmin',
                'password' => Hash::make('password'),
                'is_active' => true,
            ]
        );

        User::firstOrCreate(
            ['email' => 'admin@farmss.com'],
            [
                'company_id' => $company->id,
                'role_id' => $adminRole->id,
                'name' => 'Admin Demo',
                'username' => 'admindemo',
                'password' => Hash::make('password'),
                'is_active' => true,
            ]
        );

        User::firstOrCreate(
            ['email' => 'operario@farmss.com'],
            [
                'company_id' => $company->id,
                'role_id' => $operatorRole->id,
                'name' => 'Operario Demo',
                'username' => 'operario1',
                'password' => Hash::make('password'),
                'is_active' => true,
            ]
        );

        $this->call([
            RoleSeeder::class,
            SubscriptionPlanSeeder::class,
            InventarioSeeder::class,
        ]);

        $ganados = [
            [
                'codigo' => 'VAC-001',
                'nombre' => 'Luna',
                'especie' => 'bovino',
                'raza' => 'Holstein',
                'color' => 'Blanco con negro',
                'sexo' => 'hembra',
                'edad_meses' => 48,
                'peso_kg' => 520.50,
                'fecha_parto' => '2026-02-10',
                'condicion_corporal' => 3.00,
                'estado_reproductivo' => 'lactando',
                'origen' => 'compra',
                'fecha_ingreso' => '2025-01-15',
                'categoria' => 'vaca_produccion',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'Alta producción.',
                'activo' => true,
            ],
            [
                'codigo' => 'VAC-002',
                'nombre' => 'Estrella',
                'especie' => 'bovino',
                'raza' => 'Jersey',
                'color' => 'Café claro',
                'sexo' => 'hembra',
                'edad_meses' => 42,
                'peso_kg' => 430.00,
                'fecha_parto' => '2026-01-20',
                'condicion_corporal' => 2.75,
                'estado_reproductivo' => 'lactando',
                'origen' => 'compra',
                'fecha_ingreso' => '2025-03-01',
                'categoria' => 'vaca_produccion',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'Buena persistencia de lactancia.',
                'activo' => true,
            ],
            [
                'codigo' => 'VAC-003',
                'nombre' => 'Canela',
                'especie' => 'bovino',
                'raza' => 'Pardo Suizo',
                'color' => 'Café',
                'sexo' => 'hembra',
                'edad_meses' => 60,
                'peso_kg' => 540.00,
                'fecha_parto' => null,
                'condicion_corporal' => 3.50,
                'estado_reproductivo' => 'seca',
                'origen' => 'nacimiento',
                'fecha_ingreso' => '2022-05-10',
                'categoria' => 'vaca_seca',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'En descanso preparto.',
                'activo' => true,
            ],
            [
                'codigo' => 'NOV-001',
                'nombre' => 'Mora',
                'especie' => 'bovino',
                'raza' => 'Holstein',
                'color' => 'Negro',
                'sexo' => 'hembra',
                'edad_meses' => 18,
                'peso_kg' => 320.00,
                'fecha_parto' => null,
                'condicion_corporal' => 3.00,
                'estado_reproductivo' => 'vacia',
                'origen' => 'nacimiento',
                'fecha_ingreso' => '2024-10-12',
                'categoria' => 'novilla',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'Novilla de reemplazo.',
                'activo' => true,
            ],
            [
                'codigo' => 'NOV-002',
                'nombre' => 'Perla',
                'especie' => 'bovino',
                'raza' => 'Jersey',
                'color' => 'Café oscuro',
                'sexo' => 'hembra',
                'edad_meses' => 20,
                'peso_kg' => 340.00,
                'fecha_parto' => null,
                'condicion_corporal' => 3.25,
                'estado_reproductivo' => 'servida',
                'origen' => 'nacimiento',
                'fecha_ingreso' => '2024-08-05',
                'categoria' => 'novilla',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'Pendiente confirmación.',
                'activo' => true,
            ],
            [
                'codigo' => 'TER-001',
                'nombre' => 'Nube',
                'especie' => 'bovino',
                'raza' => 'Holstein',
                'color' => 'Blanca',
                'sexo' => 'hembra',
                'edad_meses' => 6,
                'peso_kg' => 120.00,
                'fecha_parto' => null,
                'condicion_corporal' => 2.50,
                'estado_reproductivo' => 'vacia',
                'origen' => 'nacimiento',
                'fecha_ingreso' => '2025-10-01',
                'categoria' => 'ternera',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'Ternera en crecimiento.',
                'activo' => true,
            ],
            [
                'codigo' => 'TER-002',
                'nombre' => 'Brisa',
                'especie' => 'bovino',
                'raza' => 'Jersey',
                'color' => 'Marrón',
                'sexo' => 'hembra',
                'edad_meses' => 4,
                'peso_kg' => 95.00,
                'fecha_parto' => null,
                'condicion_corporal' => 2.75,
                'estado_reproductivo' => 'vacia',
                'origen' => 'nacimiento',
                'fecha_ingreso' => '2025-12-02',
                'categoria' => 'ternera',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'Buena adaptación.',
                'activo' => true,
            ],
            [
                'codigo' => 'TOR-001',
                'nombre' => 'Bravo',
                'especie' => 'bovino',
                'raza' => 'Brahman',
                'color' => 'Gris',
                'sexo' => 'macho',
                'edad_meses' => 50,
                'peso_kg' => 710.00,
                'fecha_parto' => null,
                'condicion_corporal' => 3.50,
                'estado_reproductivo' => 'vacia',
                'origen' => 'compra',
                'fecha_ingreso' => '2024-02-10',
                'categoria' => 'toro',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'Toro reproductor.',
                'activo' => true,
            ],
            [
                'codigo' => 'NOV-003',
                'nombre' => 'Aurora',
                'especie' => 'bovino',
                'raza' => 'Holstein',
                'color' => 'Blanco con manchas',
                'sexo' => 'hembra',
                'edad_meses' => 22,
                'peso_kg' => 360.00,
                'fecha_parto' => null,
                'condicion_corporal' => 3.00,
                'estado_reproductivo' => 'prenada',
                'origen' => 'compra',
                'fecha_ingreso' => '2025-01-20',
                'categoria' => 'novilla',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'Novilla preñada.',
                'activo' => true,
            ],
            [
                'codigo' => 'VAC-004',
                'nombre' => 'Sol',
                'especie' => 'bovino',
                'raza' => 'Jersey',
                'color' => 'Café claro con blanco',
                'sexo' => 'hembra',
                'edad_meses' => 55,
                'peso_kg' => 460.00,
                'fecha_parto' => '2026-03-05',
                'condicion_corporal' => 3.25,
                'estado_reproductivo' => 'lactando',
                'origen' => 'compra',
                'fecha_ingreso' => '2024-11-15',
                'categoria' => 'vaca_produccion',
                'estado' => 'activo',
                'madre_id' => null,
                'padre_id' => null,
                'foto_path' => null,
                'qr_path' => null,
                'notas' => 'Producción estable.',
                'activo' => true,
            ],
        ];

        foreach ($ganados as $item) {
            Ganado::updateOrCreate(
                [
                    'empresa_id' => $company->id,
                    'codigo' => $item['codigo'],
                ],
                array_merge($item, [
                    'empresa_id' => $company->id,
                ])
            );
        }
    }
}