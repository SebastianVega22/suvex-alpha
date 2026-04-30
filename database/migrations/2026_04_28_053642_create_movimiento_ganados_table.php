<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('movimientos_ganado', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            $table->foreignId('ganado_id')
                ->constrained('ganado')
                ->cascadeOnDelete();

            $table->enum('tipo_movimiento', [
                'compra',
                'venta',
                'traslado',
                'muerte',
                'descarte',
                'otro',
            ]);

            $table->date('fecha_movimiento');

            $table->string('motivo')->nullable();
            $table->decimal('valor', 14, 2)->nullable();

            $table->string('destino_origen')->nullable();
            $table->string('responsable')->nullable();

            $table->text('observaciones')->nullable();

            $table->boolean('activo')->default(true);

            $table->timestamps();

            $table->index(['empresa_id', 'ganado_id']);
            $table->index(['empresa_id', 'tipo_movimiento']);
            $table->index(['empresa_id', 'fecha_movimiento']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('movimientos_ganado');
    }
};