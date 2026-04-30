<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ganado', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            // Identificación principal
            $table->string('codigo');
            $table->string('nombre')->nullable();

            // Datos básicos
            $table->enum('especie', [
                'bovino',
                'bufalino',
                'caprino',
                'ovino',
                'porcino',
            ])->default('bovino');

            $table->string('raza')->nullable();
            $table->string('color')->nullable();

            $table->enum('sexo', ['hembra', 'macho']);

            // Datos zootécnicos base
            $table->integer('edad_meses')->nullable();
            $table->decimal('peso_kg', 8, 2)->nullable();

            // NUEVOS CAMPOS CLAVE PARA PRODUCCIÓN Y RACIÓN

            // Fecha de último parto (para calcular días en leche)
            $table->date('fecha_parto')->nullable();

            // Condición corporal (escala 1 a 5 normalmente)
            $table->decimal('condicion_corporal', 3, 2)->nullable();

            // Estado reproductivo
            $table->enum('estado_reproductivo', [
                'vacia',
                'servida',
                'prenada',
                'lactando',
                'seca'
            ])->default('vacia');

            // Origen
            $table->enum('origen', ['nacimiento', 'compra', 'traslado', 'otro'])
                ->default('nacimiento');

            $table->date('fecha_ingreso')->nullable();

            // Clasificación actual
            $table->enum('categoria', [
                'ternera',
                'ternero',
                'novilla',
                'novillo',
                'vaca_produccion',
                'vaca_seca',
                'toro',
            ])->nullable();

            $table->enum('estado', [
                'activo',
                'vendido',
                'muerto',
                'descartado',
                'trasladado',
            ])->default('activo');

            // Genealogía opcional
            $table->foreignId('madre_id')
                ->nullable()
                ->constrained('ganado')
                ->nullOnDelete();

            $table->foreignId('padre_id')
                ->nullable()
                ->constrained('ganado')
                ->nullOnDelete();

            // Archivos
            $table->string('foto_path')->nullable();
            $table->string('qr_path')->nullable();

            // Observaciones
            $table->text('notas')->nullable();

            // Control interno
            $table->boolean('activo')->default(true);

            $table->timestamps();

            $table->unique(['empresa_id', 'codigo']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ganado');
    }
};