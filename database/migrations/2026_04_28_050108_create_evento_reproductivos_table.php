<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
       Schema::create('eventos_reproductivos', function (Blueprint $table) {
    $table->id();

    $table->foreignId('empresa_id')
        ->constrained('companies')
        ->cascadeOnDelete();

    $table->foreignId('ganado_id')
        ->constrained('ganado')
        ->cascadeOnDelete();

    // Pajilla (opcional, viene del inventario)
    $table->foreignId('inventario_id')
        ->nullable()
        ->constrained('inventarios')
        ->nullOnDelete();

    // Tipo de evento
    $table->enum('tipo_evento', [
        'celo',
        'inseminacion',
        'monta',
        'palpacion',
        'diagnostico_prenez',
        'aborto',
        'parto',
        'secado',
    ]);

    $table->date('fecha_evento');

    // Datos específicos
    $table->enum('metodo', ['ia', 'monta'])->nullable();
    $table->string('toro_nombre')->nullable();
    $table->text('observacion_celo')->nullable();

    // Resultado
    $table->enum('resultado', [
        'pendiente',
        'prenada',
        'vacia',
    ])->default('pendiente');

    // Fechas automáticas
    $table->date('fecha_proxima_revision')->nullable();
    $table->date('fecha_probable_parto')->nullable();
    $table->date('fecha_probable_secado')->nullable();

    // Uso de pajillas
    $table->decimal('cantidad_pajillas_usadas', 8, 2)->nullable();

    // Control
    $table->string('responsable')->nullable();
    $table->text('observaciones')->nullable();
    $table->boolean('activo')->default(true);

    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('evento_reproductivos');
    }
};
