<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('ganado', function (Blueprint $table) {
            $table->unsignedInteger('numero_partos')
                ->default(0)
                ->after('fecha_parto');
        });
    }

    public function down(): void
    {
        Schema::table('ganado', function (Blueprint $table) {
            $table->dropColumn('numero_partos');
        });
    }
};