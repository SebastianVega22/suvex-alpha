<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\CompanySubscription;
use App\Models\SubscriptionPlan;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubscriptionController extends Controller
{
    public function index()
{
    $subscriptions = CompanySubscription::with([
        'company:id,name',
        'subscriptionPlan:id,name'
    ])
        ->latest()
        ->get()
        ->map(function ($subscription) {
            return [
                'id' => $subscription->id,
                'company_id' => $subscription->company_id,
                'subscription_plan_id' => $subscription->subscription_plan_id,
                'company' => $subscription->company,
                'subscription_plan' => $subscription->subscriptionPlan,
                'starts_at' => optional($subscription->starts_at)->format('Y-m-d'),
                'ends_at' => optional($subscription->ends_at)->format('Y-m-d'),
                'status' => $subscription->status,
                'is_active' => $subscription->is_active,
            ];
        });

    $plans = SubscriptionPlan::where('is_active', true)
        ->select('id', 'name', 'duration_days')
        ->orderBy('name')
        ->get();

    return Inertia::render('SuperAdmin/Subscriptions/Index', [
        'subscriptions' => $subscriptions,
        'plans' => $plans,
    ]);
}

    public function create()
    {
        return Inertia::render('SuperAdmin/Subscriptions/Create', [
            'companies' => Company::select('id', 'name')
                ->orderBy('name')
                ->get(),
            'plans' => SubscriptionPlan::where('is_active', true)
                ->select('id', 'name', 'duration_days')
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company_id' => ['required', 'exists:companies,id'],
            'plan_id' => ['required', 'exists:subscription_plans,id'],
            'starts_at' => ['required', 'date'],
            'status' => ['required', 'in:trial,active,expired,cancelled'],
        ]);

        $plan = SubscriptionPlan::findOrFail($validated['plan_id']);

        CompanySubscription::where('company_id', $validated['company_id'])
            ->where('is_active', true)
            ->update([
                'is_active' => false,
                'status' => 'cancelled',
            ]);

        CompanySubscription::create([
            'company_id' => $validated['company_id'],
            'subscription_plan_id' => $plan->id,
            'starts_at' => $validated['starts_at'],
            'ends_at' => Carbon::parse($validated['starts_at'])
                ->addDays($plan->duration_days),
            'status' => $validated['status'],
            'is_active' => true,
        ]);

        return redirect()
            ->route('super-admin.subscriptions.index')
            ->with('success', 'Suscripción creada correctamente.');
    }

    public function edit(CompanySubscription $subscription)
    {
        return Inertia::render('SuperAdmin/Subscriptions/Edit', [
            'subscription' => [
                'id' => $subscription->id,
                'company_id' => $subscription->company_id,
                'subscription_plan_id' => $subscription->subscription_plan_id,
                'starts_at' => optional($subscription->starts_at)->format('Y-m-d'),
                'ends_at' => optional($subscription->ends_at)->format('Y-m-d'),
                'status' => $subscription->status,
                'is_active' => $subscription->is_active,
            ],
            'companies' => Company::select('id', 'name')
                ->orderBy('name')
                ->get(),
            'plans' => SubscriptionPlan::where('is_active', true)
                ->select('id', 'name', 'duration_days')
                ->orderBy('name')
                ->get(),
        ]);
    }
public function renew(Request $request, CompanySubscription $subscription)
{
    $validated = $request->validate([
        'plan_id' => ['required', 'exists:subscription_plans,id'],
    ]);

    $plan = SubscriptionPlan::findOrFail($validated['plan_id']);

    $baseEndDate = $subscription->ends_at
        ? Carbon::parse($subscription->ends_at)
        : now();

    $subscription->update([
        'subscription_plan_id' => $plan->id,
        'ends_at' => $baseEndDate->copy()->addDays($plan->duration_days),
        'status' => 'active',
        'is_active' => true,
    ]);

    return redirect()
        ->route('super-admin.subscriptions.index')
        ->with('success', 'Suscripción renovada correctamente.');
}

public function updateEndDate(Request $request, CompanySubscription $subscription)
{
    $validated = $request->validate([
        'ends_at' => ['required', 'date', 'after_or_equal:' . $subscription->starts_at->format('Y-m-d')],
    ]);

    $subscription->update([
        'ends_at' => Carbon::parse($validated['ends_at']),
        'status' => Carbon::parse($validated['ends_at'])->isPast() ? 'expired' : 'active',
        'is_active' => true,
    ]);

    return redirect()
        ->route('super-admin.subscriptions.index')
        ->with('success', 'Fecha de vencimiento actualizada correctamente.');
}
    public function update(Request $request, CompanySubscription $subscription)
    {
        $validated = $request->validate([
            'company_id' => ['required', 'exists:companies,id'],
            'plan_id' => ['required', 'exists:subscription_plans,id'],
            'starts_at' => ['required', 'date'],
            'status' => ['required', 'in:trial,active,expired,cancelled'],
            'is_active' => ['required', 'in:0,1'],
        ]);

        $plan = SubscriptionPlan::findOrFail($validated['plan_id']);

        if ((bool) $validated['is_active']) {
            CompanySubscription::where('company_id', $validated['company_id'])
                ->where('id', '!=', $subscription->id)
                ->where('is_active', true)
                ->update([
                    'is_active' => false,
                    'status' => 'cancelled',
                ]);
        }

        $subscription->update([
            'company_id' => $validated['company_id'],
            'subscription_plan_id' => $plan->id,
            'starts_at' => $validated['starts_at'],
            'ends_at' => Carbon::parse($validated['starts_at'])
                ->addDays($plan->duration_days),
            'status' => $validated['status'],
            'is_active' => (bool) $validated['is_active'],
        ]);

        return redirect()
            ->route('super-admin.subscriptions.index')
            ->with('success', 'Suscripción actualizada correctamente.');
    }
}