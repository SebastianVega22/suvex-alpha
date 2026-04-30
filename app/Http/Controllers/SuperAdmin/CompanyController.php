<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class CompanyController extends Controller
{
    public function index()
    {
        $companies = Company::latest()
            ->get()
            ->map(function ($company) {
                return [
                    'id' => $company->id,
                    'name' => $company->name,
                    'logo_path' => $company->logo_path,
                    'logo_url' => $company->logo_path
                        ? asset('storage/' . $company->logo_path)
                        : null,
                    'email' => $company->email,
                    'phone' => $company->phone,
                    'address' => $company->address,
                    'max_users' => $company->max_users,
                    'is_active' => $company->is_active,
                ];
            });

        return Inertia::render('SuperAdmin/Companies/Index', [
            'companies' => $companies,
        ]);
    }

    public function create()
    {
        return Inertia::render('SuperAdmin/Companies/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'address' => ['nullable', 'string', 'max:255'],
            'max_users' => ['required', 'integer', 'min:1'],
            'is_active' => ['required', 'boolean'],
        ]);

        $logoPath = null;

        if ($request->hasFile('logo')) {
            $logoPath = $request->file('logo')->store('companies/logos', 'public');
        }

        Company::create([
            'name' => $validated['name'],
            'logo_path' => $logoPath,
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'address' => $validated['address'] ?? null,
            'max_users' => $validated['max_users'],
            'is_active' => $validated['is_active'],
        ]);

        return redirect()
            ->route('super-admin.companies.index')
            ->with('success', 'Compañía creada correctamente.');
    }

    public function edit(Company $company)
    {
        return Inertia::render('SuperAdmin/Companies/Edit', [
            'company' => [
                'id' => $company->id,
                'name' => $company->name,
                'logo_path' => $company->logo_path,
                'logo_url' => $company->logo_path
                    ? asset('storage/' . $company->logo_path)
                    : null,
                'email' => $company->email,
                'phone' => $company->phone,
                'address' => $company->address,
                'max_users' => $company->max_users,
                'is_active' => $company->is_active,
            ],
        ]);
    }

    public function update(Request $request, Company $company)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'address' => ['nullable', 'string', 'max:255'],
            'max_users' => ['required', 'integer', 'min:1'],
            'is_active' => ['required', 'boolean'],
        ]);

        $logoPath = $company->logo_path;

        if ($request->hasFile('logo')) {
            if ($company->logo_path && Storage::disk('public')->exists($company->logo_path)) {
                Storage::disk('public')->delete($company->logo_path);
            }

            $logoPath = $request->file('logo')->store('companies/logos', 'public');
        }

        $company->update([
            'name' => $validated['name'],
            'logo_path' => $logoPath,
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'address' => $validated['address'] ?? null,
            'max_users' => $validated['max_users'],
            'is_active' => $validated['is_active'],
        ]);

        return redirect()
            ->route('super-admin.companies.index')
            ->with('success', 'Compañía actualizada correctamente.');
    }
}