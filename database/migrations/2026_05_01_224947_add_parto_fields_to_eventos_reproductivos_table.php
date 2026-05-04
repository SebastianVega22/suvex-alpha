<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('eventos_reproductivos', function (Blueprint $table) {
            $table->string('cria_codigo')->nullable()->after('cantidad_pajillas_usadas');

            $table->enum('cria_sexo', [
                'hembra',
                'macho',
            ])->nullable()->after('cria_codigo');

            $table->boolean('cria_viva')->nullable()->after('cria_sexo');

            $table->decimal('cria_peso_kg', 8, 2)->nullable()->after('cria_viva');

            $table->enum('tipo_parto', [
                'normal',
                'asistido',
                'cesarea',
                'distocico',
            ])->nullable()->after('cria_peso_kg');

            $table->boolean('parto_complicado')->default(false)->after('tipo_parto');
        });
    }

    public function down(): void
    {
        Schema::table('eventos_reproductivos', function (Blueprint $table) {
            $table->dropColumn([
                'cria_codigo',
                'cria_sexo',
                'cria_viva',
                'cria_peso_kg',
                'tipo_parto',
                'parto_complicado',
            ]);
        });
    }
};