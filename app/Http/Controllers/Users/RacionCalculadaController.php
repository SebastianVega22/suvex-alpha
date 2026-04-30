<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\RacionCalculada;
use Inertia\Inertia;

class RacionCalculadaController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $raciones = RacionCalculada::with([
            'ganado:id,codigo,nombre',
            'produccionLeche:id,fecha,litros_am,litros_pm,litros_total',
            'configuracionRacion:id,nombre',
        ])
            ->where('empresa_id', $user->company_id)
            ->latest('fecha')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'fecha' => optional($item->fecha)->format('Y-m-d'),
                    'litros_total' => $item->litros_total,
                    'dias_en_leche' => $item->dias_en_leche,
                    'kg_concentrado' => $item->kg_concentrado,
                    'kg_forraje' => $item->kg_forraje,
                    'kg_suplemento' => $item->kg_suplemento,
                    'observacion_tecnica' => $item->observacion_tecnica,
                    'ganado' => $item->ganado,
                    'produccion_leche' => $item->produccionLeche,
                    'configuracion_racion' => $item->configuracionRacion,
                ];
            });

        return Inertia::render('Users/RacionesCalculadas/Index', [
            'raciones' => $raciones,
        ]);
    }
}