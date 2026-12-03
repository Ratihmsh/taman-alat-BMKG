<?php

namespace Tests\Feature;

use App\Models\PageVisit;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class PageVisitTrackingTest extends TestCase
{
    use RefreshDatabase;

    public function test_refreshing_home_does_not_double_count_same_visitor(): void
    {
        $headers = ['User-Agent' => 'Chrome/130.0'];

        $this->withHeaders($headers)->get('/')->assertStatus(200);
        $this->withHeaders($headers)->get('/')->assertStatus(200);
        $this->withHeaders($headers)->get('/')->assertStatus(200);

        $this->assertEquals(1, PageVisit::where('page', '/')->count());
    }

    public function test_same_ip_and_user_agent_without_session_cookie_does_not_double_count_same_day(): void
    {
        $headers = ['User-Agent' => 'Chrome/130.0'];

        $this->withHeaders($headers)->get('/')->assertStatus(200);

        // Simulate incognito / cleared session on the same day
        $this->flushSession();

        $this->withHeaders($headers)->get('/')->assertStatus(200);

        $this->assertEquals(1, PageVisit::where('page', '/')->count());
    }

    public function test_different_browser_on_same_day_counts_as_new_visit(): void
    {
        $this->withHeaders(['User-Agent' => 'Chrome/130.0'])->get('/')->assertStatus(200);
        $this->flushSession();
        $this->withHeaders(['User-Agent' => 'Firefox/132.0'])->get('/')->assertStatus(200);

        $this->assertEquals(2, PageVisit::where('page', '/')->count());
    }

    public function test_virtual_tour_and_next_day_visits_are_tracked_uniquely(): void
    {
        $headers = ['User-Agent' => 'Chrome/130.0'];

        $this->withHeaders($headers)->get('/')->assertStatus(200);
        $this->withHeaders($headers)->get('/virtual-tour')->assertStatus(200);
        $this->withHeaders($headers)->get('/virtual-tour')->assertStatus(200);

        $this->assertEquals(1, PageVisit::where('page', '/')->count());
        $this->assertEquals(1, PageVisit::where('page', '/virtual-tour')->count());

        // Next day
        Carbon::setTestNow(now()->addDay());
        $this->withHeaders($headers)->get('/')->assertStatus(200);
        Carbon::setTestNow();

        $this->assertEquals(2, PageVisit::where('page', '/')->count());
    }
}
