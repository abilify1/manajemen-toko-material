<?php

namespace Tests\Feature;

use App\Models\CashEntry;
use App\Models\GoodsReceipt;
use App\Models\Item;
use App\Models\Sale;
use App\Models\StockMovement;
use App\Models\Supplier;
use App\Models\ItemCategory;
use App\Models\ItemUnit;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page()
    {
        $response = $this->get(route('dashboard'));
        $response->assertRedirect(route('login'));
    }

    public function test_authenticated_verified_users_can_visit_the_dashboard_and_receive_metrics(): void
    {
        $user = User::factory()->create(['email_verified_at' => now()]);
        $this->actingAs($user);

        $category = ItemCategory::create(['name' => 'Category 1', 'slug' => 'category-1', 'is_active' => true]);
        $unit = ItemUnit::create(['name' => 'Unit 1', 'code' => 'U1', 'is_active' => true]);
        $supplier = Supplier::create(['code' => 'SUP-1', 'name' => 'Supplier 1', 'is_active' => true]);
        $item = Item::create(['code' => 'ITM-1', 'name' => 'Item 1', 'item_category_id' => $category->id, 'item_unit_id' => $unit->id, 'primary_supplier_id' => $supplier->id, 'default_purchase_price' => 10, 'default_sale_price' => 15, 'minimum_stock' => 5, 'current_stock' => 3, 'requires_qc' => true, 'is_active' => true]);
        GoodsReceipt::create(['receipt_number' => 'GR-1', 'receipt_date' => today(), 'supplier_id' => $supplier->id, 'status' => 'pending_qc', 'created_by' => $user->id]);
        Sale::create(['sale_number' => 'SL-1', 'sale_date' => today(), 'subtotal_amount' => 100, 'discount_amount' => 0, 'total_amount' => 100, 'payment_method' => 'cash', 'payment_status' => 'paid', 'created_by' => $user->id]);
        CashEntry::create(['entry_number' => 'CE-1', 'entry_date' => today(), 'entry_type' => 'income', 'amount' => 50, 'description' => 'Cash', 'validation_status' => 'draft', 'created_by' => $user->id]);
        StockMovement::create(['item_id' => $item->id, 'movement_type' => 'inbound', 'source_type' => GoodsReceipt::class, 'source_id' => 1, 'quantity' => 1, 'balance_before' => 2, 'balance_after' => 3, 'happened_at' => now(), 'created_by' => $user->id]);

        $response = $this->get(route('dashboard'));
        $response->assertOk();
        $response->assertInertia(fn ($page) => $page
            ->component('dashboard')
            ->has('kpis.activeItems')
            ->where('kpis.pendingGoodsReceipts', 1)
            ->where('kpis.salesToday', 100)
            ->where('kpis.cashEntriesToday', 50)
            ->has('recentActivity.goodsReceipts', 1)
            ->has('recentActivity.sales', 1)
            ->has('recentActivity.stockMovements', 1)
        );
    }
}
