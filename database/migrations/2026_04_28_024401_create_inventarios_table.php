<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('inventarios', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            $table->string('nombre');

            $table->enum('tipo', [
                'concentrado',
                'forraje',
                'medicamento',
                'pajilla',
                'suplemento',
                'herramienta',
                'otro',
            ])->default('otro');

            $table->enum('unidad_medida', [
                'kg',
                'bulto',
                'litro',
                'ml',
                'unidad',
                'dosis',
            ])->default('unidad');

            $table->decimal('cantidad_actual', 12, 2)->default(0);
            $table->decimal('cantidad_minima', 12, 2)->default(0);
            $table->decimal('costo_unitario', 12, 2)->nullable();

            $table->date('fecha_vencimiento')->nullable();

            $table->string('lote')->nullable();
            $table->string('proveedor')->nullable();

            $table->boolean('requiere_retiro')->default(false);
            $table->integer('dias_retiro_leche')->nullable();

            $table->text('observaciones')->nullable();

            $table->boolean('activo')->default(true);

            $table->timestamps();

            $table->index(['empresa_id', 'tipo']);
            $table->index(['empresa_id', 'activo']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inventarios');
    }
};