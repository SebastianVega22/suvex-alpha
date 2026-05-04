<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\SuperAdmin\CompanyController;
use App\Http\Controllers\SuperAdmin\UserController;
use App\Http\Controllers\SuperAdmin\SubscriptionController;
use App\Http\Controllers\Users\ReporteController;
use App\Http\Controllers\Users\DashboardController;
use App\Http\Controllers\Users\GanadoController;
use App\Http\Controllers\Users\ProduccionLecheController;
use App\Http\Controllers\Users\ConfiguracionRacionController;
use App\Http\Controllers\Users\RacionCalculadaController;
use App\Http\Controllers\Users\InventarioController;
use App\Http\Controllers\Users\HistorialClinicoController;
use App\Http\Controllers\Users\MovimientoInventarioController;
use App\Http\Controllers\Users\EventoReproductivoController;
use App\Http\Controllers\Users\MovimientoGanadoController;
use App\Http\Controllers\Users\AgendaController;
use App\Http\Controllers\Users\PotreroController;
use App\Http\Controllers\Users\RotacionPotreroController;

Route::get('/', function () {
    return Inertia::render('Landing');
})->name('landing');

Route::middleware(['auth'])->group(function () {

    Route::get('/dashboard', function () {
        $user = auth()->user();

        if ($user->role?->name === 'Super Admin') {
            return redirect()->route('super-admin.dashboard');
        }

        if (in_array($user->role?->name, ['Admin', 'Operator'])) {
            return redirect()->route('users.dashboard');
        }

        abort(403, 'Rol no autorizado.');
    })->name('dashboard');

    Route::prefix('super-admin')->name('super-admin.')->group(function () {

        Route::get('/dashboard', function () {
            abort_unless(auth()->user()?->role?->name === 'Super Admin', 403);

            return Inertia::render('SuperAdmin/Dashboard');
        })->name('dashboard');

        Route::get('/companies', [CompanyController::class, 'index'])->name('companies.index');
        Route::get('/companies/create', [CompanyController::class, 'create'])->name('companies.create');
        Route::post('/companies', [CompanyController::class, 'store'])->name('companies.store');
        Route::get('/companies/{company}/edit', [CompanyController::class, 'edit'])->name('companies.edit');
        Route::put('/companies/{company}', [CompanyController::class, 'update'])->name('companies.update');

        Route::get('/users', [UserController::class, 'index'])->name('users.index');
        Route::get('/users/create', [UserController::class, 'create'])->name('users.create');
        Route::post('/users', [UserController::class, 'store'])->name('users.store');
        Route::get('/users/{user}/edit', [UserController::class, 'edit'])->name('users.edit');
        Route::put('/users/{user}', [UserController::class, 'update'])->name('users.update');

        Route::get('/subscriptions', [SubscriptionController::class, 'index'])->name('subscriptions.index');
        Route::get('/subscriptions/create', [SubscriptionController::class, 'create'])->name('subscriptions.create');
        Route::post('/subscriptions', [SubscriptionController::class, 'store'])->name('subscriptions.store');
        Route::get('/subscriptions/{subscription}/edit', [SubscriptionController::class, 'edit'])->name('subscriptions.edit');
        Route::put('/subscriptions/{subscription}', [SubscriptionController::class, 'update'])->name('subscriptions.update');
        Route::patch('/subscriptions/{subscription}/renew', [SubscriptionController::class, 'renew'])->name('subscriptions.renew');
        Route::patch('/subscriptions/{subscription}/end-date', [SubscriptionController::class, 'updateEndDate'])->name('subscriptions.update-end-date');
    });

    Route::prefix('users')->name('users.')->group(function () {

        Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
        Route::get('/agenda', [AgendaController::class, 'index'])->name('agenda.index');


Route::get('/reportes', [ReporteController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('reportes.index');
        Route::get('/reportes/export/produccion', [ReporteController::class, 'exportProduccion'])->name('reportes.produccion.export');
        Route::get('/reportes/export/reproduccion', [ReporteController::class, 'exportReproduccion'])->name('reportes.reproduccion.export');
        Route::get('/reportes/export/inventario', [ReporteController::class, 'exportInventario'])->name('reportes.inventario.export');
        Route::get('/reportes/export/proyeccion', [ReporteController::class, 'exportProyeccion'])->name('reportes.proyeccion.export');
        Route::get('/reportes/export/praderas', [ReporteController::class, 'exportPraderas'])->name('reportes.praderas.export');
        Route::get('/raciones-calculadas', [RacionCalculadaController::class, 'index'])->name('raciones-calculadas.index');

        Route::get('/configuracion-raciones', [ConfiguracionRacionController::class, 'index'])->name('configuracion-raciones.index');
        Route::get('/configuracion-raciones/create', [ConfiguracionRacionController::class, 'create'])->name('configuracion-raciones.create');
        Route::post('/configuracion-raciones', [ConfiguracionRacionController::class, 'store'])->name('configuracion-raciones.store');
        Route::get('/configuracion-raciones/{configuracionRacion}/edit', [ConfiguracionRacionController::class, 'edit'])->name('configuracion-raciones.edit');
        Route::put('/configuracion-raciones/{configuracionRacion}', [ConfiguracionRacionController::class, 'update'])->name('configuracion-raciones.update');

        Route::get('/inventario', [InventarioController::class, 'index'])->name('inventario.index');
        Route::get('/inventario/create', [InventarioController::class, 'create'])->name('inventario.create');
        Route::post('/inventario', [InventarioController::class, 'store'])->name('inventario.store');
        Route::get('/inventario/{inventario}/edit', [InventarioController::class, 'edit'])->name('inventario.edit');
        Route::put('/inventario/{inventario}', [InventarioController::class, 'update'])->name('inventario.update');
        Route::get('/inventario-exportar', [InventarioController::class, 'export'])->name('inventario.export');
        Route::get('/inventario-plantilla', [InventarioController::class, 'template'])->name('inventario.template');
        Route::post('/inventario-importar', [InventarioController::class, 'import'])->name('inventario.import');

        Route::get('/potreros', [PotreroController::class, 'index'])->name('potreros.index');
        Route::get('/potreros/create', [PotreroController::class, 'create'])->name('potreros.create');
        Route::post('/potreros', [PotreroController::class, 'store'])->name('potreros.store');
        Route::get('/potreros/{potrero}/edit', [PotreroController::class, 'edit'])->name('potreros.edit');
        Route::put('/potreros/{potrero}', [PotreroController::class, 'update'])->name('potreros.update');

        Route::get('/rotaciones-potreros', [RotacionPotreroController::class, 'index'])->name('rotaciones-potreros.index');
        Route::get('/rotaciones-potreros/create', [RotacionPotreroController::class, 'create'])->name('rotaciones-potreros.create');
        Route::post('/rotaciones-potreros', [RotacionPotreroController::class, 'store'])->name('rotaciones-potreros.store');
        Route::get('/rotaciones-potreros/{rotacionPotrero}/edit', [RotacionPotreroController::class, 'edit'])->name('rotaciones-potreros.edit');
        Route::put('/rotaciones-potreros/{rotacionPotrero}', [RotacionPotreroController::class, 'update'])->name('rotaciones-potreros.update');

        Route::get('/movimientos-inventario', [MovimientoInventarioController::class, 'index'])->name('movimientos-inventario.index');
        Route::get('/movimientos-inventario/entrada/create', [MovimientoInventarioController::class, 'createEntrada'])->name('movimientos-inventario.entrada.create');
        Route::post('/movimientos-inventario/entrada', [MovimientoInventarioController::class, 'storeEntrada'])->name('movimientos-inventario.entrada.store');
        Route::get('/movimientos-inventario/ajuste/create', [MovimientoInventarioController::class, 'createAjuste'])->name('movimientos-inventario.ajuste.create');
        Route::post('/movimientos-inventario/ajuste', [MovimientoInventarioController::class, 'storeAjuste'])->name('movimientos-inventario.ajuste.store');

        Route::get('/ganado', [GanadoController::class, 'index'])->name('ganado.index');
        Route::get('/ganado/create', [GanadoController::class, 'create'])->name('ganado.create');
        Route::post('/ganado', [GanadoController::class, 'store'])->name('ganado.store');
        Route::get('/ganado/{ganado}', [GanadoController::class, 'show'])->name('ganado.show');
        Route::get('/ganado/{ganado}/edit', [GanadoController::class, 'edit'])->name('ganado.edit');
        Route::put('/ganado/{ganado}', [GanadoController::class, 'update'])->name('ganado.update');
        Route::get('/ganado-exportar', [GanadoController::class, 'export'])->name('ganado.export');
        Route::get('/ganado-plantilla', [GanadoController::class, 'template'])->name('ganado.template');
        Route::post('/ganado-importar', [GanadoController::class, 'import'])->name('ganado.import');

        Route::get('/movimientos-ganado', [MovimientoGanadoController::class, 'index'])->name('movimientos-ganado.index');
        Route::get('/movimientos-ganado/create', [MovimientoGanadoController::class, 'create'])->name('movimientos-ganado.create');
        Route::post('/movimientos-ganado', [MovimientoGanadoController::class, 'store'])->name('movimientos-ganado.store');
        Route::get('/movimientos-ganado/{movimientoGanado}/edit', [MovimientoGanadoController::class, 'edit'])->name('movimientos-ganado.edit');
        Route::put('/movimientos-ganado/{movimientoGanado}', [MovimientoGanadoController::class, 'update'])->name('movimientos-ganado.update');

        Route::get('/eventos-reproductivos', [EventoReproductivoController::class, 'index'])->name('eventos-reproductivos.index');
        Route::get('/eventos-reproductivos/create', [EventoReproductivoController::class, 'create'])->name('eventos-reproductivos.create');
        Route::post('/eventos-reproductivos', [EventoReproductivoController::class, 'store'])->name('eventos-reproductivos.store');
        Route::get('/eventos-reproductivos/{eventoReproductivo}/edit', [EventoReproductivoController::class, 'edit'])->name('eventos-reproductivos.edit');
        Route::put('/eventos-reproductivos/{eventoReproductivo}', [EventoReproductivoController::class, 'update'])->name('eventos-reproductivos.update');

        Route::get('/historial-clinico', [HistorialClinicoController::class, 'index'])->name('historial-clinico.index');
        Route::get('/historial-clinico/create', [HistorialClinicoController::class, 'create'])->name('historial-clinico.create');
        Route::post('/historial-clinico', [HistorialClinicoController::class, 'store'])->name('historial-clinico.store');
        Route::get('/historial-clinico/{historialClinico}/edit', [HistorialClinicoController::class, 'edit'])->name('historial-clinico.edit');
        Route::put('/historial-clinico/{historialClinico}', [HistorialClinicoController::class, 'update'])->name('historial-clinico.update');

        Route::get('/produccion-leche', [ProduccionLecheController::class, 'index'])->name('produccion-leche.index');
        Route::get('/produccion-leche/create', [ProduccionLecheController::class, 'create'])->name('produccion-leche.create');
        Route::post('/produccion-leche', [ProduccionLecheController::class, 'store'])->name('produccion-leche.store');
        Route::get('/produccion-leche/{produccionLeche}/edit', [ProduccionLecheController::class, 'edit'])->name('produccion-leche.edit');
        Route::put('/produccion-leche/{produccionLeche}', [ProduccionLecheController::class, 'update'])->name('produccion-leche.update');
    });
});

require __DIR__ . '/auth.php';
