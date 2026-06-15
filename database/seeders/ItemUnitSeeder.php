<?php

namespace Database\Seeders;

use App\Models\ItemUnit;
use Illuminate\Database\Seeder;

class ItemUnitSeeder extends Seeder
{
    public function run(): void
    {
        $units = [
            ['name' => 'Sak', 'code' => 'sak'],
            ['name' => 'Kilogram', 'code' => 'kg'],
            ['name' => 'Batang', 'code' => 'btg'],
            ['name' => 'Liter', 'code' => 'ltr'],
            ['name' => 'Lembar', 'code' => 'lbr'],
            ['name' => 'Buah', 'code' => 'pcs'],
        ];

        foreach ($units as $unit) {
            ItemUnit::query()->updateOrCreate(
                ['code' => $unit['code']],
                ['name' => $unit['name'], 'is_active' => true]
            );
        }
    }
}
