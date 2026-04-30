<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        $users = User::with([
            'company:id,name',
            'role:id,name',
        ])
            ->whereHas('role', function ($query) {
                $query->where('name', '!=', 'Super Admin');
            })
            ->latest()
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'username' => $user->username,
                    'email' => $user->email,
                    'photo_path' => $user->photo_path,
                    'photo_url' => $user->photo_path
                        ? asset('storage/' . $user->photo_path)
                        : null,
                    'is_active' => $user->is_active,
                    'company' => $user->company,
                    'role' => $user->role,
                ];
            });

        return Inertia::render('SuperAdmin/Users/Index', [
            'users' => $users,
        ]);
    }

    public function create()
    {
        return Inertia::render('SuperAdmin/Users/Create', [
            'companies' => Company::select('id', 'name')
                ->where('is_active', true)
                ->orderBy('name')
                ->get(),
            'roles' => Role::select('id', 'name')
                ->whereIn('name', ['Admin', 'Operator'])
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company_id' => ['required', 'exists:companies,id'],
            'role_id' => ['required', 'exists:roles,id'],
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:255', 'unique:users,username'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'password' => ['required', 'string', 'min:6'],
            'is_active' => ['required', 'boolean'],
        ]);

        $photoPath = null;

        if ($request->hasFile('photo')) {
            $photoPath = $request->file('photo')->store('users/photo_perfil', 'public');
        }

        User::create([
            'company_id' => $validated['company_id'],
            'role_id' => $validated['role_id'],
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'],
            'photo_path' => $photoPath,
            'password' => Hash::make($validated['password']),
            'is_active' => $validated['is_active'],
        ]);

        return redirect()
            ->route('super-admin.users.index')
            ->with('success', 'Usuario creado correctamente.');
    }

    public function edit(User $user)
    {
        return Inertia::render('SuperAdmin/Users/Edit', [
            'userData' => [
                'id' => $user->id,
                'company_id' => $user->company_id,
                'role_id' => $user->role_id,
                'name' => $user->name,
                'username' => $user->username,
                'email' => $user->email,
                'photo_path' => $user->photo_path,
                'photo_url' => $user->photo_path
                    ? asset('storage/' . $user->photo_path)
                    : null,
                'is_active' => $user->is_active,
            ],
            'companies' => Company::select('id', 'name')
                ->where('is_active', true)
                ->orderBy('name')
                ->get(),
            'roles' => Role::select('id', 'name')
                ->whereIn('name', ['Admin', 'Operator'])
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'company_id' => ['required', 'exists:companies,id'],
            'role_id' => ['required', 'exists:roles,id'],
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:255', 'unique:users,username,' . $user->id],
            'email' => ['required', 'email', 'max:255', 'unique:users,email,' . $user->id],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'password' => ['nullable', 'string', 'min:6'],
            'is_active' => ['required', 'boolean'],
        ]);

        $photoPath = $user->photo_path;

        if ($request->hasFile('photo')) {
            $photoPath = $request->file('photo')->store('users/photo_perfil', 'public');
        }

        $dataToUpdate = [
            'company_id' => $validated['company_id'],
            'role_id' => $validated['role_id'],
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'],
            'photo_path' => $photoPath,
            'is_active' => $validated['is_active'],
        ];

        if (!empty($validated['password'])) {
            $dataToUpdate['password'] = Hash::make($validated['password']);
        }

        $user->update($dataToUpdate);

        return redirect()
            ->route('super-admin.users.index')
            ->with('success', 'Usuario actualizado correctamente.');
    }
}