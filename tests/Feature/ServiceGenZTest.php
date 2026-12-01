<?php

namespace Tests\Feature;

use App\Models\Portfolio;
use App\Models\Service;
use App\Models\User;
use Database\Seeders\PortfolioSeeder;
use Database\Seeders\ServiceSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ServiceGenZTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_pages_render_correctly_with_seeded_data(): void
    {
        $this->seed([ServiceSeeder::class, PortfolioSeeder::class]);

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Home')
                ->has('latestPortfolios', 4)
            );

        $this->get('/layanan')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Services')
                ->has('services', 6)
                ->where('initialCategory', 'Semua')
            );

        $this->get('/layanan?kategori=Laptop')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Services')
                ->where('initialCategory', 'Laptop')
            );

        $this->get('/galeri')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Gallery')
                ->has('portfolios', 6)
            );

        $this->get('/lokasi')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Location')
            );
    }

    public function test_admin_dashboard_requires_authentication(): void
    {
        $this->get('/dashboard')->assertRedirect('/login');
    }

    public function test_admin_can_crud_services(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->post('/dashboard/services', [
                'name' => 'Ganti Keyboard Laptop',
                'category' => 'Laptop',
                'description' => 'Penggantian keyboard laptop error atau tombol mati.',
                'icon_name' => 'Laptop',
            ])
            ->assertRedirect();

        $service = Service::where('name', 'Ganti Keyboard Laptop')->firstOrFail();

        $this->actingAs($user)
            ->put("/dashboard/services/{$service->id}", [
                'name' => 'Ganti Keyboard Backlight Laptop',
                'category' => 'Laptop',
                'description' => 'Penggantian keyboard backlight rapi bergaransi.',
                'icon_name' => 'Laptop',
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('services', [
            'id' => $service->id,
            'name' => 'Ganti Keyboard Backlight Laptop',
        ]);

        $this->actingAs($user)
            ->delete("/dashboard/services/{$service->id}")
            ->assertRedirect();

        $this->assertDatabaseMissing('services', ['id' => $service->id]);
    }

    public function test_admin_can_upload_update_and_delete_portfolio_photos(): void
    {
        Storage::fake('public');
        $user = User::factory()->create();

        $file = UploadedFile::fake()->image('iphone-lcd.jpg', 800, 600);

        $this->actingAs($user)
            ->post('/dashboard/portfolios', [
                'device_name' => 'iPhone 14 Pro — Ganti Backdoor',
                'issue_summary' => 'Kaca belakang pecah terkena benturan.',
                'category' => 'HP',
                'technician_note' => 'Pelepasan kaca pecah menggunakan laser & pasang kaca baru presisi.',
                'image' => $file,
            ])
            ->assertRedirect();

        $portfolio = Portfolio::where('device_name', 'iPhone 14 Pro — Ganti Backdoor')->firstOrFail();
        $this->assertNotNull($portfolio->image_path);
        Storage::disk('public')->assertExists($portfolio->image_path);

        $oldPath = $portfolio->image_path;
        $newFile = UploadedFile::fake()->image('iphone-lcd-v2.jpg', 800, 600);

        $this->actingAs($user)
            ->put("/dashboard/portfolios/{$portfolio->id}", [
                'device_name' => 'iPhone 14 Pro — Ganti Backdoor & Frame',
                'issue_summary' => 'Kaca belakang pecah & frame lecet.',
                'category' => 'HP',
                'technician_note' => 'Pemasangan selesai rapi.',
                'image' => $newFile,
            ])
            ->assertRedirect();

        $portfolio->refresh();
        Storage::disk('public')->assertMissing($oldPath);
        Storage::disk('public')->assertExists($portfolio->image_path);

        $this->actingAs($user)
            ->delete("/dashboard/portfolios/{$portfolio->id}")
            ->assertRedirect();

        Storage::disk('public')->assertMissing($portfolio->image_path);
        $this->assertDatabaseMissing('portfolios', ['id' => $portfolio->id]);
    }
}
