<?php

namespace Database\Seeders;

use App\Models\ItemCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ItemCategorySeeder extends Seeder
{
    public function run(): void
    {
        foreach (['Semen', 'Pasir', 'Besi', 'Cat', 'Keramik', 'Pipa', 'Kayu', 'Alat Bangunan'] as $name) {
            ItemCategory::query()->updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'description' => null, 'is_active' => true]
            );
        }
    }
}
