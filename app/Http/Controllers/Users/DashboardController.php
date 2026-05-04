<?php

namespace App\Http\Controllers\Users;

use App\Http\Controllers\Controller;
use App\Services\IndicadoresService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __construct(
        protected IndicadoresService $indicadoresService
    ) {}

    public function index(Request $request)
    {
        abort_unless(
            in_array(auth()->user()?->role?->name, ['Admin', 'Operator']),
            403
        );

        $desde = $request->input('desde', Carbon::now()->startOfMonth()->format('Y-m-d'));
        $hasta = $request->input('hasta', Carbon::today()->format('Y-m-d'));

        $data = $this->indicadoresService->resumen(
            empresaId: auth()->user()->company_id,
            desde: $desde,
            hasta: $hasta
        );

        return Inertia::render('Users/Dashboard', [
            'dashboard' => $data,
        ]);
    }
}