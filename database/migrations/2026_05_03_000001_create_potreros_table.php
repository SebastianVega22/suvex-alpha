<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('potreros', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            $table->string('nombre');
            $table->decimal('area_hectareas', 10, 2);

            $table->enum('estado', [
                'disponible',
                'ocupado',
                'descanso',
                'mantenimiento',
            ])->default('disponible');

            $table->date('fecha_ultima_ocupacion')->nullable();
            $table->date('fecha_ultimo_descanso')->nullable();
            $table->unsignedInteger('dias_descanso_objetivo')->default(30);

            $table->text('observaciones')->nullable();
            $table->boolean('activo')->default(true);

            $table->timestamps();

            $table->unique(['empresa_id', 'nombre']);
            $table->index(['empresa_id', 'estado']);
            $table->index(['empresa_id', 'activo']);
            $table->index(['empresa_id', 'fecha_ultimo_descanso']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('potreros');
    }
};
