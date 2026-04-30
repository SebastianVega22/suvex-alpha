<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('produccion_leche', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            $table->foreignId('ganado_id')
                ->constrained('ganado')
                ->cascadeOnDelete();

            $table->date('fecha');

            $table->decimal('litros_am', 8, 2)->default(0);
            $table->decimal('litros_pm', 8, 2)->default(0);
            $table->decimal('litros_total', 8, 2)->default(0);

            $table->integer('dias_en_leche')->nullable();

            $table->enum('etapa_lactancia', [
                'inicio',
                'pico',
                'media',
                'tardia',
                'seca',
            ])->nullable();

            $table->text('observaciones')->nullable();

            $table->boolean('activo')->default(true);

            $table->timestamps();

            $table->unique(['ganado_id', 'fecha']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('produccion_leche');
    }
};