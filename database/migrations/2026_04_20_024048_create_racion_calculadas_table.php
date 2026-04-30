<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('raciones_calculadas', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            $table->foreignId('ganado_id')
                ->constrained('ganado')
                ->cascadeOnDelete();

            $table->foreignId('produccion_leche_id')
                ->constrained('produccion_leche')
                ->cascadeOnDelete();

            $table->foreignId('configuracion_racion_id')
                ->nullable()
                ->constrained('configuracion_raciones')
                ->nullOnDelete();

            $table->date('fecha');

            $table->decimal('litros_total', 8, 2)->default(0);

            $table->integer('dias_en_leche')->nullable();

            $table->decimal('kg_concentrado', 8, 2)->default(0);
            $table->decimal('kg_forraje', 8, 2)->default(0);
            $table->decimal('kg_suplemento', 8, 2)->default(0);

            $table->decimal('costo_concentrado', 10, 2)->nullable();
            $table->decimal('costo_total', 10, 2)->nullable();
            $table->decimal('costo_por_litro', 10, 2)->nullable();

            $table->text('observacion_tecnica')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('raciones_calculadas');
    }
};