<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminAccountSettingsTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_account_settings_page_with_usernames(): void
    {
        $admin = User::factory()->create([
            'name' => 'Admin Utama',
            'username' => 'adminutama',
            'email' => 'utama@bmkg.go.id',
            'role' => 'super',
        ]);

        $this->actingAs($admin)
            ->get('/admin/users')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Users')
                ->has('users', 1)
                ->where('users.0.username', 'adminutama')
            );
    }

    public function test_admin_can_update_own_profile_and_password(): void
    {
        $admin = User::factory()->create([
            'name' => 'Admin Lama',
            'username' => 'adminlama',
            'email' => 'lama@bmkg.go.id',
            'password' => Hash::make('oldpassword123'),
            'role' => 'super',
        ]);

        $this->actingAs($admin)
            ->from('/admin/users')
            ->put('/admin/profile', [
                'name' => 'Admin Baru',
                'username' => 'adminbaru',
                'email' => 'baru@bmkg.go.id',
            ])
            ->assertRedirect('/admin/users')
            ->assertSessionHasNoErrors();

        $admin->refresh();
        $this->assertSame('Admin Baru', $admin->name);
        $this->assertSame('adminbaru', $admin->username);
        $this->assertSame('baru@bmkg.go.id', $admin->email);

        // Wrong current password fails
        $this->actingAs($admin)
            ->from('/admin/users')
            ->put('/admin/profile/password', [
                'current_password' => 'wrongpassword',
                'password' => 'newpassword123',
                'password_confirmation' => 'newpassword123',
            ])
            ->assertSessionHasErrors('current_password');

        // Correct current password updates password
        $this->actingAs($admin)
            ->from('/admin/users')
            ->put('/admin/profile/password', [
                'current_password' => 'oldpassword123',
                'password' => 'newpassword123',
                'password_confirmation' => 'newpassword123',
            ])
            ->assertRedirect('/admin/users')
            ->assertSessionHasNoErrors();

        $this->assertTrue(Hash::check('newpassword123', $admin->fresh()->password));
    }

    public function test_admin_can_create_and_edit_other_admin_account(): void
    {
        $admin = User::factory()->create(['role' => 'super']);

        $this->actingAs($admin)
            ->post('/admin/users', [
                'name' => 'Petugas Observasi',
                'username' => 'petugas_obs',
                'email' => 'petugas@bmkg.go.id',
                'role' => 'editor',
                'password' => 'rahasia123',
            ])
            ->assertRedirect(route('admin.users'))
            ->assertSessionHasNoErrors();

        $created = User::where('username', 'petugas_obs')->first();
        $this->assertNotNull($created);

        $this->actingAs($admin)
            ->from('/admin/users')
            ->put("/admin/users/{$created->id}", [
                'name' => 'Petugas Senior',
                'username' => 'petugas_senior',
                'email' => 'senior@bmkg.go.id',
                'role' => 'super',
            ])
            ->assertRedirect('/admin/users')
            ->assertSessionHasNoErrors();

        $created->refresh();
        $this->assertSame('Petugas Senior', $created->name);
        $this->assertSame('petugas_senior', $created->username);
        $this->assertSame('senior@bmkg.go.id', $created->email);
        $this->assertSame('super', $created->role);
    }
}
