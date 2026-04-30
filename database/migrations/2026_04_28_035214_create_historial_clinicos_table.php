<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('historial_clinico', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            $table->foreignId('ganado_id')
                ->constrained('ganado')
                ->cascadeOnDelete();

            $table->foreignId('inventario_id')
                ->nullable()
                ->constrained('inventarios')
                ->nullOnDelete();

            $table->enum('tipo_evento', [
                'vacuna',
                'enfermedad',
                'tratamiento',
                'revision',
                'mastitis',
                'parto_complicado',
                'otro',
            ])->default('revision');

            $table->date('fecha_inicio');
            $table->date('fecha_fin')->nullable();

            $table->string('diagnostico')->nullable();
            $table->text('tratamiento')->nullable();

            $table->decimal('dosis', 10, 2)->nullable();

            $table->enum('unidad_dosis', [
                'ml',
                'litro',
                'mg',
                'g',
                'kg',
                'dosis',
                'unidad',
            ])->nullable();

            $table->decimal('cantidad_usada', 12, 2)->nullable();

            $table->boolean('requiere_retiro')->default(false);
            $table->integer('dias_retiro_leche')->nullable();
            $table->date('fecha_inicio_retiro')->nullable();
            $table->date('fecha_fin_retiro')->nullable();

            $table->string('responsable')->nullable();
            $table->text('observaciones')->nullable();

            $table->boolean('activo')->default(true);

            $table->timestamps();

            $table->index(['empresa_id', 'ganado_id']);
            $table->index(['empresa_id', 'tipo_evento']);
            $table->index(['empresa_id', 'fecha_inicio']);
            $table->index(['empresa_id', 'requiere_retiro']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('historial_clinico');
    }
};