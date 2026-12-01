<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Portfolio extends Model
{
    use HasFactory;

    public const CATEGORIES = [
        'HP',
        'Laptop',
        'Elektronik Rumah Tangga',
    ];

    protected $fillable = [
        'device_name',
        'issue_summary',
        'duration',
        'category',
        'technician_note',
        'image_path',
    ];

    protected $appends = [
        'image_url',
        'is_placeholder',
    ];

    /**
     * Resolve public image URL, falling back to high-quality category placeholders when image_path is null.
     */
    public function getImageUrlAttribute(): string
    {
        if (! empty($this->image_path)) {
            if (Str::startsWith($this->image_path, ['http://', 'https://', '/'])) {
                return $this->image_path;
            }

            return '/storage/' . ltrim($this->image_path, '/');
        }

        $haystack = Str::lower(($this->device_name ?? '') . ' ' . ($this->issue_summary ?? ''));

        if ($this->category === 'HP') {
            if (Str::contains($haystack, ['baterai', 'charger', 'konektor', 'daya', 'battery'])) {
                return '/images/placeholders/phone-battery.jpg';
            }

            return '/images/placeholders/phone-lcd.jpg';
        }

        if ($this->category === 'Laptop') {
            if (Str::contains($haystack, ['motherboard', 'ic', 'mati', 'short', 'board'])) {
                return '/images/placeholders/laptop-board.jpg';
            }

            return '/images/placeholders/laptop-ssd.jpg';
        }

        if (Str::contains($haystack, ['mesin cuci', 'washer', 'modul'])) {
            return '/images/placeholders/washer-repair.jpg';
        }

        return '/images/placeholders/fridge-repair.jpg';
    }

    public function getIsPlaceholderAttribute(): bool
    {
        return empty($this->image_path);
    }
}
