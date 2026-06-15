<?php

namespace Database\Seeders;

use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\ItemUnit;
use App\Models\Supplier;
use Illuminate\Database\Seeder;

class ItemSeeder extends Seeder
{
    public function run(): void
    {
        $category = ItemCategory::first() ?? ItemCategory::factory()->create(['name' => 'General', 'slug' => 'general']);
        $unit = ItemUnit::first() ?? ItemUnit::factory()->create(['name' => 'Unit', 'code' => 'unit']);
        $supplier = Supplier::first();

        $items = [
            ['code' => 'BJ-001', 'name' => 'Semen 50kg', 'default_purchase_price' => 55000, 'default_sale_price' => 62000, 'minimum_stock' => 10, 'requires_qc' => false],
            ['code' => 'BJ-002', 'name' => 'Pasir 1 Truk', 'default_purchase_price' => 1500000, 'default_sale_price' => 1800000, 'minimum_stock' => 2, 'requires_qc' => true],
            ['code' => 'BJ-003', 'name' => 'Batu Bata Merah', 'default_purchase_price' => 500, 'default_sale_price' => 700, 'minimum_stock' => 1000, 'requires_qc' => false],
            ['code' => 'BJ-004', 'name' => 'Besi Beton 10mm', 'default_purchase_price' => 45000, 'default_sale_price' => 52000, 'minimum_stock' => 50, 'requires_qc' => true],
            ['code' => 'BJ-005', 'name' => 'Cat Tembok Putih 5kg', 'default_purchase_price' => 85000, 'default_sale_price' => 105000, 'minimum_stock' => 5, 'requires_qc' => false],
            ['code' => 'BJ-006', 'name' => 'Paku 5cm', 'default_purchase_price' => 15000, 'default_sale_price' => 20000, 'minimum_stock' => 20, 'requires_qc' => false],
            ['code' => 'BJ-007', 'name' => 'Pipa PVC 1/2"', 'default_purchase_price' => 12000, 'default_sale_price' => 16000, 'minimum_stock' => 30, 'requires_qc' => false],
            ['code' => 'BJ-008', 'name' => 'Keramik 40x40', 'default_purchase_price' => 55000, 'default_sale_price' => 68000, 'minimum_stock' => 25, 'requires_qc' => true],
        ];

        foreach ($items as $data) {
            Item::create(array_merge($data, [
                'item_category_id' => $category->id,
                'item_unit_id' => $unit->id,
                'primary_supplier_id' => $supplier?->id,
                'current_stock' => rand(20, 100),
                'is_active' => true,
            ]));
        }
    }
}
