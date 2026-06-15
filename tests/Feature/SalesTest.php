<?php

namespace Tests\Feature;

use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\ItemUnit;
use App\Models\Sale;
use App\Models\AuditLog;
use App\Models\StockMovement;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Tests\TestCase;

class SalesTest extends TestCase
{
    use RefreshDatabase;

    public function test_creating_sale_decrements_stock_and_writes_stock_movement(): void
    {
        Permission::findOrCreate('sales.create', 'web');

        $user = User::factory()->create();
        $user->givePermissionTo('sales.create');

        $category = ItemCategory::create(['name' => 'Category', 'slug' => 'category']);
        $unit = ItemUnit::create(['name' => 'Piece', 'code' => 'PCS']);
        $item = Item::create(['code' => 'ITM-001', 'name' => 'Widget', 'item_category_id' => $category->id, 'item_unit_id' => $unit->id, 'default_sale_price' => 25, 'current_stock' => 10]);

        $this->actingAs($user)->post(route('sales.store'), [
            'sale_date' => now()->toDateString(),
            'payment_method' => 'cash',
            'items' => [['item_id' => $item->id, 'quantity' => 3, 'unit_price' => 25, 'discount_amount' => 0]],
        ])->assertRedirect();

        $this->assertDatabaseHas('items', ['id' => $item->id, 'current_stock' => 7]);
        $this->assertDatabaseHas('stock_movements', ['item_id' => $item->id, 'movement_type' => 'outbound', 'quantity' => 3]);
        $this->assertDatabaseHas('audit_logs', ['action' => 'sale.create']);
    }

    public function test_insufficient_stock_is_rejected(): void
    {
        Permission::findOrCreate('sales.create', 'web');
        $user = User::factory()->create();
        $user->givePermissionTo('sales.create');
        $category = ItemCategory::create(['name' => 'Category', 'slug' => 'category']);
        $unit = ItemUnit::create(['name' => 'Piece', 'code' => 'PCS']);
        $item = Item::create(['code' => 'ITM-002', 'name' => 'Widget', 'item_category_id' => $category->id, 'item_unit_id' => $unit->id, 'default_sale_price' => 25, 'current_stock' => 1]);

        $this->actingAs($user)->post(route('sales.store'), [
            'sale_date' => now()->toDateString(),
            'payment_method' => 'cash',
            'items' => [['item_id' => $item->id, 'quantity' => 2, 'unit_price' => 25, 'discount_amount' => 0]],
        ])->assertSessionHasErrors();
    }

    public function test_cancel_sale_restores_stock(): void
    {
        Permission::findOrCreate('sales.create', 'web');
        Permission::findOrCreate('sales.cancel', 'web');
        $user = User::factory()->create();
        $user->givePermissionTo(['sales.create', 'sales.cancel']);
        $category = ItemCategory::create(['name' => 'Category', 'slug' => 'category']);
        $unit = ItemUnit::create(['name' => 'Piece', 'code' => 'PCS']);
        $item = Item::create(['code' => 'ITM-003', 'name' => 'Widget', 'item_category_id' => $category->id, 'item_unit_id' => $unit->id, 'default_sale_price' => 25, 'current_stock' => 10]);

        $this->actingAs($user)->post(route('sales.store'), [
            'sale_date' => now()->toDateString(),
            'payment_method' => 'cash',
            'items' => [['item_id' => $item->id, 'quantity' => 4, 'unit_price' => 25, 'discount_amount' => 0]],
        ]);

        $sale = Sale::firstOrFail();

        $this->actingAs($user)->post(route('sales.cancel', $sale), [])->assertRedirect();

        $this->assertDatabaseHas('items', ['id' => $item->id, 'current_stock' => 10]);
        $this->assertDatabaseHas('sales', ['id' => $sale->id, 'payment_status' => 'cancelled']);
        $this->assertDatabaseHas('audit_logs', ['action' => 'sale.cancel']);
    }
}
