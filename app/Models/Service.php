<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;

    public const CATEGORIES = [
        'HP',
        'Laptop',
        'Elektronik Rumah Tangga',
    ];

    protected $fillable = [
        'name',
        'category',
        'description',
        'estimated_time',
        'starting_price',
        'icon_name',
    ];

    protected function casts(): array
    {
        return [
            'starting_price' => 'integer',
        ];
    }
}
