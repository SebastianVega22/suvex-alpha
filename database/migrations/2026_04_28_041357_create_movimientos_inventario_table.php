<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('movimientos_inventario', function (Blueprint $table) {
            $table->id();

            $table->foreignId('empresa_id')
                ->constrained('companies')
                ->cascadeOnDelete();

            $table->foreignId('inventario_id')
                ->constrained('inventarios')
                ->cascadeOnDelete();

            $table->nullableMorphs('origen');

            $table->enum('tipo', [
                'entrada',
                'salida',
                'ajuste',
            ]);

            $table->date('fecha_movimiento');

            $table->decimal('cantidad', 12, 2);
            $table->decimal('stock_anterior', 12, 2);
            $table->decimal('stock_nuevo', 12, 2);

            $table->decimal('costo_unitario', 12, 2)->nullable();
            $table->decimal('costo_total', 14, 2)->nullable();

            $table->string('responsable')->nullable();
            $table->text('descripcion')->nullable();

            $table->timestamps();

            $table->index(['empresa_id', 'inventario_id']);
            $table->index(['empresa_id', 'tipo']);
            $table->index(['empresa_id', 'fecha_movimiento']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('movimientos_inventario');
    }
};