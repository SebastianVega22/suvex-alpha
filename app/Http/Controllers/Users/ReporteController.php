<?php

namespace App\Http\Controllers\Users;

use App\Exports\ReporteInventarioExport;
use App\Exports\ReportePraderasExport;
use App\Exports\ReporteProduccionExport;
use App\Exports\ReporteProyeccionExport;
use App\Exports\ReporteReproductivoExport;
use App\Http\Controllers\Controller;
use App\Services\ReportesService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class ReporteController extends Controller
{
    public function __construct(
        protected ReportesService $reportesService
    ) {}

    public function index(Request $request)
    {
        abort_unless(
            in_array(auth()->user()?->role?->name, ['Admin', 'Operator']),
            403
        );

        [$desde, $hasta] = $this->resolverFiltrosFecha($request);

        $data = $this->reportesService->resumen(
            empresaId: auth()->user()->company_id,
            desde: $desde,
            hasta: $hasta,
        );

        return Inertia::render('Users/Reportes/Index', $data);
    }

    public function exportProduccion(Request $request)
    {
        return $this->descargarExportable(
            $request,
            fn(int $empresaId, string $desde, string $hasta) => new ReporteProduccionExport($empresaId, $desde, $hasta),
            'reporte_produccion.xlsx'
        );
    }

    public function exportReproduccion(Request $request)
    {
        return $this->descargarExportable(
            $request,
            fn(int $empresaId, string $desde, string $hasta) => new ReporteReproductivoExport($empresaId, $desde, $hasta),
            'reporte_reproductivo.xlsx'
        );
    }

    public function exportInventario(Request $request)
    {
        return $this->descargarExportable(
            $request,
            fn(int $empresaId, string $desde, string $hasta) => new ReporteInventarioExport($empresaId, $desde, $hasta),
            'reporte_inventario.xlsx'
        );
    }

    public function exportProyeccion(Request $request)
    {
        return $this->descargarExportable(
            $request,
            fn(int $empresaId, string $desde, string $hasta) => new ReporteProyeccionExport($empresaId, $desde, $hasta),
            'reporte_proyecciones.xlsx'
        );
    }

    public function exportPraderas(Request $request)
    {
        return $this->descargarExportable(
            $request,
            fn(int $empresaId, string $desde, string $hasta) => new ReportePraderasExport($empresaId, $desde, $hasta),
            'reporte_praderas.xlsx'
        );
    }

    private function descargarExportable(Request $request, callable $factory, string $nombreArchivo)
    {
        abort_unless(
            in_array(auth()->user()?->role?->name, ['Admin', 'Operator']),
            403
        );

        [$desde, $hasta] = $this->resolverFiltrosFecha($request);

        return Excel::download(
            $factory((int) auth()->user()->company_id, $desde, $hasta),
            $nombreArchivo
        );
    }

    private function resolverFiltrosFecha(Request $request): array
    {
        $defaultDesde = Carbon::now()->startOfMonth()->toDateString();
        $defaultHasta = Carbon::today()->toDateString();

        $validated = $request->validate([
            'desde' => ['nullable', 'date', 'before_or_equal:hasta'],
            'hasta' => ['nullable', 'date', 'after_or_equal:desde'],
        ]);

        $desde = !empty($validated['desde'])
            ? Carbon::parse($validated['desde'])->toDateString()
            : $defaultDesde;

        $hasta = !empty($validated['hasta'])
            ? Carbon::parse($validated['hasta'])->toDateString()
            : $defaultHasta;

        if (Carbon::parse($desde)->greaterThan(Carbon::parse($hasta))) {
            return [$defaultDesde, $defaultHasta];
        }

        return [$desde, $hasta];
    }
}
