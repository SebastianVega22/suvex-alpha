<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\EventoReproductivo;
use App\Models\HistorialClinico;
use App\Models\Inventario;
use App\Models\Potrero;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AgendaController extends Controller
{
    public function index(Request $request)
    {
        abort_unless(
            in_array(auth()->user()?->role?->name, ['Admin', 'Operator']),
            403
        );

        $filtrosPermitidos = ['todos', 'reproduccion', 'salud', 'inventario', 'praderas'];
        $filtro = strtolower((string) $request->input('filtro', 'todos'));

        if (!in_array($filtro, $filtrosPermitidos, true)) {
            $filtro = 'todos';
        }

        $empresaId = auth()->user()->company_id;
        $today = Carbon::today();

        $partos = EventoReproductivo::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereNotNull('fecha_probable_parto')
            ->whereDate('fecha_probable_parto', '>=', $today)
            ->orderBy('fecha_probable_parto')
            ->take(30)
            ->get()
            ->map(fn($item) => [
                'id' => $item->id,
                'animal' => $this->animalLabel($item->ganado),
                'fecha' => optional($item->fecha_probable_parto)->format('Y-m-d'),
                'diasRestantes' => $item->fecha_probable_parto
                    ? $today->diffInDays($item->fecha_probable_parto, false)
                    : null,
            ]);

        $secados = EventoReproductivo::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereNotNull('fecha_probable_secado')
            ->whereDate('fecha_probable_secado', '>=', $today)
            ->orderBy('fecha_probable_secado')
            ->take(30)
            ->get()
            ->map(fn($item) => [
                'id' => $item->id,
                'animal' => $this->animalLabel($item->ganado),
                'fecha' => optional($item->fecha_probable_secado)->format('Y-m-d'),
                'diasRestantes' => $item->fecha_probable_secado
                    ? $today->diffInDays($item->fecha_probable_secado, false)
                    : null,
            ]);

        $revisiones = EventoReproductivo::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereNotNull('fecha_proxima_revision')
            ->whereDate('fecha_proxima_revision', '>=', $today)
            ->orderBy('fecha_proxima_revision')
            ->take(30)
            ->get()
            ->map(fn($item) => [
                'id' => $item->id,
                'animal' => $this->animalLabel($item->ganado),
                'fecha' => optional($item->fecha_proxima_revision)->format('Y-m-d'),
                'diasRestantes' => $item->fecha_proxima_revision
                    ? $today->diffInDays($item->fecha_proxima_revision, false)
                    : null,
            ]);

        $retirosActivos = HistorialClinico::with('ganado:id,codigo,nombre')
            ->where('empresa_id', $empresaId)
            ->where('activo', true)
            ->where('requiere_retiro', true)
            ->whereNotNull('fecha_fin_retiro')
            ->whereDate('fecha_fin_retiro', '>=', $today)
            ->orderBy('fecha_fin_retiro')
            ->take(30)
            ->get()
            ->map(fn($item) => [
                'id' => $item->id,
                'animal' => $this->animalLabel($item->ganado),
                'fechaFinRetiro' => optional($item->fecha_fin_retiro)->format('Y-m-d'),
                'diasRestantes' => $item->fecha_fin_retiro
                    ? $today->diffInDays($item->fecha_fin_retiro, false)
                    : null,
                'evento' => $item->tipo_evento,
            ]);

        $stockCritico = Inventario::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->whereColumn('cantidad_actual', '<=', 'cantidad_minima')
            ->orderBy('nombre')
            ->take(30)
            ->get([
                'id',
                'nombre',
                'tipo',
                'cantidad_actual',
                'cantidad_minima',
                'unidad_medida',
            ])
            ->map(fn($item) => [
                'id' => $item->id,
                'nombre' => $item->nombre,
                'tipo' => $item->tipo,
                'stock' => $item->cantidad_actual,
                'minimo' => $item->cantidad_minima,
                'unidad' => $item->unidad_medida,
            ]);

        $potrerosListos = Potrero::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->where('estado', 'descanso')
            ->orderBy('nombre')
            ->get()
            ->filter(fn($item) => $item->dias_descanso_actual >= (int) $item->dias_descanso_objetivo)
            ->values()
            ->map(fn($item) => [
                'id' => $item->id,
                'nombre' => $item->nombre,
                'estado' => $item->estado,
                'diasDescanso' => $item->dias_descanso_actual,
                'diasObjetivo' => $item->dias_descanso_objetivo,
                'fechaUltimoDescanso' => optional($item->fecha_ultimo_descanso)->format('Y-m-d'),
                'estadoSugerido' => $item->estado_sugerido,
            ]);

        $potrerosOcupados = Potrero::where('empresa_id', $empresaId)
            ->where('activo', true)
            ->where('estado', 'ocupado')
            ->orderBy('nombre')
            ->take(30)
            ->get()
            ->map(fn($item) => [
                'id' => $item->id,
                'nombre' => $item->nombre,
                'areaHectareas' => $item->area_hectareas,
                'fechaUltimaOcupacion' => optional($item->fecha_ultima_ocupacion)->format('Y-m-d'),
            ]);

        return Inertia::render('Users/Agenda/Index', [
            'agenda' => [
                'filtroActual' => $filtro,
                'filtros' => $filtrosPermitidos,
                'resumen' => [
                    'partos' => $partos->count(),
                    'secados' => $secados->count(),
                    'revisiones' => $revisiones->count(),
                    'retirosActivos' => $retirosActivos->count(),
                    'stockCritico' => $stockCritico->count(),
                    'potrerosListos' => $potrerosListos->count(),
                    'potrerosOcupados' => $potrerosOcupados->count(),
                ],
                'reproduccion' => [
                    'partos' => $partos,
                    'secados' => $secados,
                    'revisiones' => $revisiones,
                ],
                'salud' => [
                    'retirosActivos' => $retirosActivos,
                ],
                'inventario' => [
                    'stockCritico' => $stockCritico,
                ],
                'praderas' => [
                    'potrerosListos' => $potrerosListos,
                    'potrerosOcupados' => $potrerosOcupados,
                ],
            ],
        ]);
    }

    private function animalLabel($animal): string
    {
        if (!$animal) {
            return '-';
        }

        return $animal->codigo . ($animal->nombre ? ' - ' . $animal->nombre : '');
    }
}
