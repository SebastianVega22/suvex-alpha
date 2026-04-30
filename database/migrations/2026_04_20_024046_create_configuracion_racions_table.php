<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('configuracion_raciones', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            $table->string('nombre');

            $table->integer('dias_lactancia_min')->nullable();
            $table->integer('dias_lactancia_max')->nullable();

            $table->decimal('litros_min', 8, 2)->nullable();
            $table->decimal('litros_max', 8, 2)->nullable();

            $table->enum('condicion_corporal', [
                'baja',
                'media',
                'alta',
            ])->nullable();

            $table->decimal('kg_concentrado', 8, 2)->default(0);
            $table->decimal('kg_forraje', 8, 2)->default(0);
            $table->decimal('kg_suplemento', 8, 2)->default(0);

            $table->text('observaciones')->nullable();

            $table->boolean('activa')->default(true);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('configuracion_raciones');
    }
};