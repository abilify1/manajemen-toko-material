<?php

namespace Database\Seeders;

use App\Models\Supplier;
use Illuminate\Database\Seeder;

class SupplierSeeder extends Seeder
{
    public function run(): void
    {
        $suppliers = [
            [
                'code' => 'SUP-001',
                'name' => 'PT Sumber Maju Material',
                'phone' => '021-555-0101',
                'email' => 'sales@sumbermaju.example',
                'address' => 'Jl. Industri No. 18, Jakarta Barat',
                'supplied_item_notes' => 'Cement, mortar, and general construction materials.',
                'is_active' => true,
            ],
            [
                'code' => 'SUP-002',
                'name' => 'CV Pasir Nusantara',
                'phone' => '021-555-0102',
                'email' => 'order@pasirnusantara.example',
                'address' => 'Jl. Raya Bogor Km 23, Depok',
                'supplied_item_notes' => 'River sand, split stone, and fill materials.',
                'is_active' => true,
            ],
            [
                'code' => 'SUP-003',
                'name' => 'UD Baja Karya',
                'phone' => '021-555-0103',
                'email' => 'info@bajakarya.example',
                'address' => 'Jl. Raya Bekasi No. 77, Bekasi',
                'supplied_item_notes' => 'Steel bars, wire mesh, and structural accessories.',
                'is_active' => true,
            ],
            [
                'code' => 'SUP-004',
                'name' => 'Toko Cat Warna Abadi',
                'phone' => '021-555-0104',
                'email' => 'cs@warnaabadi.example',
                'address' => 'Jl. Gatot Subroto No. 91, Tangerang',
                'supplied_item_notes' => 'Interior and exterior paint products.',
                'is_active' => true,
            ],
        ];

        foreach ($suppliers as $supplier) {
            Supplier::query()->updateOrCreate(
                ['code' => $supplier['code']],
                $supplier
            );
        }
    }
}
