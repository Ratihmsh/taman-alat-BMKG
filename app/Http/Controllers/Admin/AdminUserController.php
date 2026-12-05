<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Services\ActivityLogger;

class AdminUserController extends Controller
{
    public function index()
    {
        $users = User::orderBy('id')->get()->map(function ($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'username' => $user->username,
                'email' => $user->email,
                'role' => $user->role,
                'created_at' => $user->created_at?->format('Y-m-d H:i'),
            ];
        });

        return Inertia::render('Admin/Users', [
            'users' => $users,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'username' => 'nullable|string|alpha_dash|max:255|unique:users,username',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:8',
            'role' => ['required', Rule::in(['super', 'editor'])],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'username' => ! empty($validated['username']) ? $validated['username'] : $this->generateUsername($validated['email']),
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
        ]);

        ActivityLogger::record('create', User::class, $user->id, "Menambahkan admin '{$user->name}'");

        return redirect()->route('admin.users')->with('success', 'Akun admin berhasil ditambahkan.');
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'username' => ['required', 'string', 'alpha_dash', 'max:255', Rule::unique('users', 'username')->ignore($user->id)],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'role' => ['required', Rule::in(['super', 'editor'])],
        ]);

        $user->update($validated);

        ActivityLogger::record('update', User::class, $user->id, "Memperbarui data admin '{$user->name}'");

        return back()->with('success', "Data akun '{$user->name}' berhasil diperbarui.");
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'username' => ['required', 'string', 'alpha_dash', 'max:255', Rule::unique('users', 'username')->ignore($user->id)],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
        ]);

        $user->update($validated);

        ActivityLogger::record('update', User::class, $user->id, "Memperbarui profil akun sendiri '{$user->name}'");

        return back()->with('success', 'Profil akun Anda berhasil diperbarui.');
    }

    public function updatePassword(Request $request)
    {
        $validated = $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $user = $request->user();
        $user->update([
            'password' => Hash::make($validated['password']),
        ]);

        ActivityLogger::record('update', User::class, $user->id, "Mengubah password akun sendiri '{$user->name}'");

        return back()->with('success', 'Password akun Anda berhasil diperbarui.');
    }

    private function generateUsername(string $email): string
    {
        $base = Str::slug(Str::before($email, '@'), '') ?: 'admin';
        $username = $base;
        $suffix = 1;

        while (User::where('username', $username)->exists()) {
            $username = $base.$suffix++;
        }

        return $username;
    }

    public function destroy(User $user)
    {
        if ($user->id === auth()->id()) {
            return back()->with('error', 'Anda tidak dapat menghapus akun sendiri.');
        }

        $name = $user->name;
        $user->delete();

        ActivityLogger::record('delete', User::class, null, "Menghapus admin '{$name}'");

        return redirect()->route('admin.users')->with('success', 'Akun admin berhasil dihapus.');
    }

    public function resetPassword(Request $request, User $user)
    {
        $validated = $request->validate([
            'password' => 'required|string|min:8',
        ]);

        $user->update(['password' => Hash::make($validated['password'])]);

        ActivityLogger::record('update', User::class, $user->id, "Mereset password admin '{$user->name}'");

        return back()->with('success', "Password untuk '{$user->name}' berhasil direset.");
    }

    public function updateRole(Request $request, User $user)
    {
        $validated = $request->validate([
            'role' => ['required', Rule::in(['super', 'editor'])],
        ]);

        $user->update(['role' => $validated['role']]);

        ActivityLogger::record('update', User::class, $user->id, "Mengubah role admin '{$user->name}' menjadi {$validated['role']}");

        return back()->with('success', 'Role admin berhasil diperbarui.');
    }
}