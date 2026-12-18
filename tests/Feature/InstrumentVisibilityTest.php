<?php

namespace Tests\Feature;

use App\Models\Instrument;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class InstrumentVisibilityTest extends TestCase
{
    use RefreshDatabase;

    public function test_inactive_instruments_are_hidden_from_all_public_pages_and_api(): void
    {
        $active = Instrument::create([
            'name' => 'Anemometer Aktif',
            'category' => 'Meteorologi',
            'status' => 'aktif',
        ]);

        $inactive = Instrument::create([
            'name' => 'Barometer Nonaktif',
            'category' => 'Meteorologi',
            'status' => 'nonaktif',
        ]);

        // 1. Beranda (/)
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Welcome')
                ->has('instruments', 1)
                ->where('instruments.0.id', $active->id)
            );

        // 2. Virtual Tour (/virtual-tour)
        $this->get('/virtual-tour')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('VirtualTour')
                ->has('initialInstruments', 1)
                ->where('initialInstruments.0.id', $active->id)
            );

        // 3. Informasi Alat (/informasi-alat & /informasi-alat/{id})
        $this->get('/informasi-alat')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('InformasiAlat')
                ->has('instruments', 1)
                ->where('instruments.0.id', $active->id)
            );

        $this->get("/informasi-alat/{$inactive->id}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('InformasiAlat')
                ->has('instruments', 1)
                ->where('instruments.0.id', $active->id)
            );

        // 4. Detail Kerja Alat (/detail-kerja-alat & /detail-kerja-alat/{id})
        $this->get('/detail-kerja-alat')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('DetailKerjaAlat')
                ->has('instruments', 1)
                ->where('instruments.0.id', $active->id)
                ->where('instrument.id', $active->id)
            );

        $this->get("/detail-kerja-alat/{$inactive->id}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('DetailKerjaAlat')
                ->has('instruments', 1)
                ->where('instruments.0.id', $active->id)
                ->where('instrument.id', $active->id)
            );

        $this->get("/detail-kerja-alat?id={$inactive->id}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('DetailKerjaAlat')
                ->has('instruments', 1)
                ->where('instrument.id', $active->id)
            );

        // 5. Public API (/api/instruments & /api/instruments/{id})
        $this->getJson('/api/instruments')
            ->assertOk()
            ->assertJsonCount(1)
            ->assertJsonFragment(['id' => $active->id])
            ->assertJsonMissing(['id' => $inactive->id]);

        $this->getJson("/api/instruments/{$active->id}")
            ->assertOk()
            ->assertJsonFragment(['id' => $active->id]);

        $this->getJson("/api/instruments/{$inactive->id}")
            ->assertNotFound();
    }

    public function test_toggling_instrument_in_admin_updates_public_visibility_and_keeps_admin_list(): void
    {
        $admin = User::factory()->create(['role' => 'super']);
        $instrument = Instrument::create([
            'name' => 'Thermometer Uji',
            'category' => 'Klimatologi',
            'status' => 'aktif',
        ]);

        // Toggle to nonaktif
        $this->actingAs($admin)
            ->patch("/admin/instruments/{$instrument->id}/toggle")
            ->assertRedirect(route('admin.instruments'));

        // Still visible in Admin Data Alat
        $this->actingAs($admin)
            ->get('/admin/instruments')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Instruments')
                ->has('instruments', 1)
                ->where('instruments.0.status', 'nonaktif')
            );

        // Hidden on all public endpoints when all instruments are nonaktif
        $this->get('/')->assertOk()->assertInertia(fn (Assert $page) => $page->has('instruments', 0));
        $this->get('/virtual-tour')->assertOk()->assertInertia(fn (Assert $page) => $page->has('initialInstruments', 0));
        $this->get('/informasi-alat')->assertOk()->assertInertia(fn (Assert $page) => $page->has('instruments', 0));
        $this->get('/detail-kerja-alat')->assertOk()->assertInertia(fn (Assert $page) => $page->has('instruments', 0)->where('instrument', null));
        $this->getJson('/api/instruments')->assertOk()->assertJsonCount(0);
    }
}
