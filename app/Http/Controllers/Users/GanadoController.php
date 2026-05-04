<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Models\Ganado;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use App\Exports\GanadoExport;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\GanadoImport;
use Illuminate\Validation\ValidationException;

class GanadoController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $ganado = Ganado::with([
            'empresa:id,name',
            'madre:id,codigo,nombre',
            'padre:id,codigo,nombre',
        ])
            ->where('empresa_id', $user->company_id)
            ->latest()
            ->get()
            ->map(function ($animal) {
                return [
                    'id' => $animal->id,
                    'codigo' => $animal->codigo,
                    'nombre' => $animal->nombre,
                    'especie' => $animal->especie,
                    'raza' => $animal->raza,
                    'color' => $animal->color,
                    'sexo' => $animal->sexo,
                    'edad_meses' => $animal->edad_meses,
                    'peso_kg' => $animal->peso_kg,
                    'fecha_parto' => optional($animal->fecha_parto)->format('Y-m-d'),
                    'condicion_corporal' => $animal->condicion_corporal,
                    'estado_reproductivo' => $animal->estado_reproductivo,
                    'origen' => $animal->origen,
                    'fecha_ingreso' => optional($animal->fecha_ingreso)->format('Y-m-d'),
                    'categoria' => $animal->categoria,
                    'estado' => $animal->estado,
                    'activo' => $animal->activo,
                    'foto_path' => $animal->foto_path,
                    'foto_url' => $animal->foto_path ? asset('storage/' . $animal->foto_path) : null,
                    'madre' => $animal->madre,
                    'padre' => $animal->padre,
                    'notas' => $animal->notas,
                ];
            });

        return Inertia::render('Users/Ganado/Index', [
            'ganado' => $ganado,
        ]);
    }

    public function create()
    {
        $user = auth()->user();

        $animales = Ganado::where('empresa_id', $user->company_id)
            ->where('activo', true)
            ->select('id', 'codigo', 'nombre', 'sexo')
            ->orderBy('codigo')
            ->get();

        return Inertia::render('Users/Ganado/Create', [
            'madres' => $animales->where('sexo', 'hembra')->values(),
            'padres' => $animales->where('sexo', 'macho')->values(),
        ]);
    }

    public function store(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'codigo' => [
                'required',
                'string',
                'max:255',
                'unique:ganado,codigo,NULL,id,empresa_id,' . $user->company_id,
            ],
            'nombre' => ['nullable', 'string', 'max:255'],
            'especie' => ['required', 'in:bovino,bufalino,caprino,ovino,porcino'],
            'raza' => ['nullable', 'string', 'max:255'],
            'color' => ['nullable', 'string', 'max:255'],
            'sexo' => ['required', 'in:hembra,macho'],
            'edad_meses' => ['nullable', 'integer', 'min:0'],
            'peso_kg' => ['nullable', 'numeric', 'min:0'],
            'fecha_parto' => ['nullable', 'date'],
            'condicion_corporal' => ['nullable', 'numeric', 'min:1', 'max:5'],
            'estado_reproductivo' => ['required', 'in:vacia,servida,prenada,lactando,seca'],
            'origen' => ['required', 'in:nacimiento,compra,traslado,otro'],
            'fecha_ingreso' => ['nullable', 'date'],
            'categoria' => ['nullable', 'in:ternera,ternero,novilla,novillo,vaca_produccion,vaca_seca,toro'],
            'estado' => ['required', 'in:activo,vendido,muerto,descartado,trasladado'],
            'madre_id' => ['nullable', 'exists:ganado,id'],
            'padre_id' => ['nullable', 'exists:ganado,id'],
            'foto' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'notas' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $fotoPath = null;

        if ($request->hasFile('foto')) {
            $fotoPath = $request->file('foto')->store('ganado/fotos', 'public');
        }

        Ganado::create([
            'empresa_id' => $user->company_id,
            'codigo' => $validated['codigo'],
            'nombre' => $validated['nombre'] ?? null,
            'especie' => $validated['especie'],
            'raza' => $validated['raza'] ?? null,
            'color' => $validated['color'] ?? null,
            'sexo' => $validated['sexo'],
            'edad_meses' => $validated['edad_meses'] ?? null,
            'peso_kg' => $validated['peso_kg'] ?? null,
            'fecha_parto' => $validated['fecha_parto'] ?? null,
            'condicion_corporal' => $validated['condicion_corporal'] ?? null,
            'estado_reproductivo' => $validated['estado_reproductivo'],
            'origen' => $validated['origen'],
            'fecha_ingreso' => $validated['fecha_ingreso'] ?? null,
            'categoria' => $validated['categoria'] ?? null,
            'estado' => $validated['estado'],
            'madre_id' => $validated['madre_id'] ?? null,
            'padre_id' => $validated['padre_id'] ?? null,
            'foto_path' => $fotoPath,
            'qr_path' => null,
            'notas' => $validated['notas'] ?? null,
            'activo' => $validated['activo'],
        ]);

        return redirect()
            ->route('users.ganado.index')
            ->with('success', 'Animal registrado correctamente.');
    }

   public function show(Ganado $ganado)
{
    abort_unless($ganado->empresa_id === auth()->user()->company_id, 403);

    $ganado->load([
        'madre:id,codigo,nombre',
        'padre:id,codigo,nombre',
    ]);

    $historialReproductivo = $ganado->eventosReproductivos()
        ->latest('fecha_evento')
        ->take(10)
        ->get()
        ->map(fn ($item) => [
            'id' => $item->id,
            'tipo_evento' => $item->tipo_evento,
            'fecha_evento' => optional($item->fecha_evento)->format('Y-m-d'),
            'resultado' => $item->resultado,
            'observacion_celo' => $item->observacion_celo,
            'observaciones' => $item->observaciones,
            'cria_codigo' => $item->cria_codigo,
            'cria_sexo' => $item->cria_sexo,
            'cria_viva' => $item->cria_viva,
            'tipo_parto' => $item->tipo_parto,
        ]);

    $historialClinico = $ganado->historialClinico()
        ->latest('fecha_inicio')
        ->take(5)
        ->get()
        ->map(fn ($item) => [
            'id' => $item->id,
            'tipo_evento' => $item->tipo_evento,
            'fecha_inicio' => optional($item->fecha_inicio)->format('Y-m-d'),
            'diagnostico' => $item->diagnostico,
            'tratamiento' => $item->tratamiento,
        ]);

    $produccionesRecientes = $ganado->produccionesLeche()
        ->latest('fecha')
        ->take(5)
        ->get()
        ->map(fn ($item) => [
            'id' => $item->id,
            'fecha' => optional($item->fecha)->format('Y-m-d'),
            'litros_manana' => $item->litros_manana,
            'litros_tarde' => $item->litros_tarde,
            'litros_total' => $item->litros_total,
        ]);

    return Inertia::render('Users/Ganado/Show', [
        'animal' => [
            'id' => $ganado->id,
            'codigo' => $ganado->codigo,
            'nombre' => $ganado->nombre,
            'especie' => $ganado->especie,
            'raza' => $ganado->raza,
            'color' => $ganado->color,
            'sexo' => $ganado->sexo,
            'edad_meses' => $ganado->edad_meses,
            'peso_kg' => $ganado->peso_kg,
            'fecha_parto' => optional($ganado->fecha_parto)->format('Y-m-d'),
            'numero_partos' => $ganado->numero_partos,
            'estado_reproductivo' => $ganado->estado_reproductivo,
            'condicion_corporal' => $ganado->condicion_corporal,
            'origen' => $ganado->origen,
            'fecha_ingreso' => optional($ganado->fecha_ingreso)->format('Y-m-d'),
            'categoria' => $ganado->categoria,
            'estado' => $ganado->estado,
            'activo' => $ganado->activo,
            'foto_url' => $ganado->foto_path ? asset('storage/' . $ganado->foto_path) : null,
            'notas' => $ganado->notas,
            'madre' => $ganado->madre,
            'padre' => $ganado->padre,
        ],
        'historial_reproductivo' => $historialReproductivo,
        'historial_clinico' => $historialClinico,
        'producciones_recientes' => $produccionesRecientes,
    ]);
}
    public function edit(Ganado $ganado)
    {
        abort_unless($ganado->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $animales = Ganado::where('empresa_id', $user->company_id)
            ->where('id', '!=', $ganado->id)
            ->where('activo', true)
            ->select('id', 'codigo', 'nombre', 'sexo')
            ->orderBy('codigo')
            ->get();

        return Inertia::render('Users/Ganado/Edit', [
            'animal' => [
                'id' => $ganado->id,
                'codigo' => $ganado->codigo,
                'nombre' => $ganado->nombre,
                'especie' => $ganado->especie,
                'raza' => $ganado->raza,
                'color' => $ganado->color,
                'sexo' => $ganado->sexo,
                'edad_meses' => $ganado->edad_meses,
                'peso_kg' => $ganado->peso_kg,
                'fecha_parto' => optional($ganado->fecha_parto)->format('Y-m-d'),
                'condicion_corporal' => $ganado->condicion_corporal,
                'estado_reproductivo' => $ganado->estado_reproductivo,
                'origen' => $ganado->origen,
                'fecha_ingreso' => optional($ganado->fecha_ingreso)->format('Y-m-d'),
                'categoria' => $ganado->categoria,
                'estado' => $ganado->estado,
                'activo' => $ganado->activo,
                'foto_url' => $ganado->foto_path ? asset('storage/' . $ganado->foto_path) : null,
                'madre_id' => $ganado->madre_id,
                'padre_id' => $ganado->padre_id,
                'notas' => $ganado->notas,
            ],
            'madres' => $animales->where('sexo', 'hembra')->values(),
            'padres' => $animales->where('sexo', 'macho')->values(),
        ]);
    }

    public function update(Request $request, Ganado $ganado)
    {
        abort_unless($ganado->empresa_id === auth()->user()->company_id, 403);

        $user = auth()->user();

        $validated = $request->validate([
            'codigo' => [
                'required',
                'string',
                'max:255',
                'unique:ganado,codigo,' . $ganado->id . ',id,empresa_id,' . $user->company_id,
            ],
            'nombre' => ['nullable', 'string', 'max:255'],
            'especie' => ['required', 'in:bovino,bufalino,caprino,ovino,porcino'],
            'raza' => ['nullable', 'string', 'max:255'],
            'color' => ['nullable', 'string', 'max:255'],
            'sexo' => ['required', 'in:hembra,macho'],
            'edad_meses' => ['nullable', 'integer', 'min:0'],
            'peso_kg' => ['nullable', 'numeric', 'min:0'],
            'fecha_parto' => ['nullable', 'date'],
            'condicion_corporal' => ['nullable', 'numeric', 'min:1', 'max:5'],
            'estado_reproductivo' => ['required', 'in:vacia,servida,prenada,lactando,seca'],
            'origen' => ['required', 'in:nacimiento,compra,traslado,otro'],
            'fecha_ingreso' => ['nullable', 'date'],
            'categoria' => ['nullable', 'in:ternera,ternero,novilla,novillo,vaca_produccion,vaca_seca,toro'],
            'estado' => ['required', 'in:activo,vendido,muerto,descartado,trasladado'],
            'madre_id' => ['nullable', 'exists:ganado,id'],
            'padre_id' => ['nullable', 'exists:ganado,id'],
            'foto' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'notas' => ['nullable', 'string'],
            'activo' => ['required', 'boolean'],
        ]);

        $fotoPath = $ganado->foto_path;

        if ($request->hasFile('foto')) {
            if ($ganado->foto_path && Storage::disk('public')->exists($ganado->foto_path)) {
                Storage::disk('public')->delete($ganado->foto_path);
            }

            $fotoPath = $request->file('foto')->store('ganado/fotos', 'public');
        }

        $ganado->update([
            'codigo' => $validated['codigo'],
            'nombre' => $validated['nombre'] ?? null,
            'especie' => $validated['especie'],
            'raza' => $validated['raza'] ?? null,
            'color' => $validated['color'] ?? null,
            'sexo' => $validated['sexo'],
            'edad_meses' => $validated['edad_meses'] ?? null,
            'peso_kg' => $validated['peso_kg'] ?? null,
            'fecha_parto' => $validated['fecha_parto'] ?? null,
            'condicion_corporal' => $validated['condicion_corporal'] ?? null,
            'estado_reproductivo' => $validated['estado_reproductivo'],
            'origen' => $validated['origen'],
            'fecha_ingreso' => $validated['fecha_ingreso'] ?? null,
            'categoria' => $validated['categoria'] ?? null,
            'estado' => $validated['estado'],
            'madre_id' => $validated['madre_id'] ?? null,
            'padre_id' => $validated['padre_id'] ?? null,
            'foto_path' => $fotoPath,
            'notas' => $validated['notas'] ?? null,
            'activo' => $validated['activo'],
        ]);

        return redirect()
            ->route('users.ganado.index')
            ->with('success', 'Animal actualizado correctamente.');
    }
    public function export()
{
    return Excel::download(
        new GanadoExport(auth()->user()->company_id),
        'ganado.xlsx'
    );
}
public function template()
{
    return Excel::download(
        new GanadoExport(auth()->user()->company_id),
        'plantilla_ganado.xlsx'
    );
}

public function import(Request $request)
{
    $request->validate([
        'archivo' => ['required', 'file', 'mimes:xlsx,xls,csv'],
    ]);

    Excel::import(
        new GanadoImport(auth()->user()->company_id),
        $request->file('archivo')
    );

    return redirect()
        ->route('users.ganado.index')
        ->with('success', 'Ganado importado correctamente.');
}
}