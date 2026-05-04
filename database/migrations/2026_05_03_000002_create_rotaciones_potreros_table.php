<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rotaciones_potreros', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            $table->foreignId('potrero_id')
                ->constrained('potreros')
                ->cascadeOnDelete();

            $table->date('fecha_entrada');
            $table->date('fecha_salida')->nullable();

            $table->string('lote_nombre');
            $table->unsignedInteger('cantidad_animales')->default(0);

            $table->text('observaciones')->nullable();
            $table->boolean('activo')->default(true);

            $table->timestamps();

            $table->index(['empresa_id', 'potrero_id']);
            $table->index(['empresa_id', 'fecha_entrada']);
            $table->index(['empresa_id', 'fecha_salida']);
            $table->index(['empresa_id', 'activo']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rotaciones_potreros');
    }
};
