<?php

namespace Tests\Feature;

use App\Models\CashEntry;
use App\Models\GoodsReceipt;
use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\ItemUnit;
use App\Models\Supplier;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Tests\TestCase;

class ReportsTest extends TestCase
{
    use RefreshDatabase;

    public function test_reports_routes_are_protected_by_permission(): void
    {
        Permission::findOrCreate('reports.view', 'web');

        $user = User::factory()->create();

        $this->actingAs($user)->get(route('reports.inventory'))->assertForbidden();

        $user->givePermissionTo('reports.view');

        $this->actingAs($user)->get(route('reports.inventory'))->assertOk();
    }

    public function test_inventory_report_filters_by_status(): void
    {
        Permission::findOrCreate('reports.view', 'web');
        $user = User::factory()->create();
        $user->givePermissionTo('reports.view');

        $category = ItemCategory::create(['name' => 'Category', 'slug' => 'category']);
        $unit = ItemUnit::create(['name' => 'Piece', 'code' => 'PCS']);
        Item::create(['code' => 'ITM-001', 'name' => 'Low Item', 'item_category_id' => $category->id, 'item_unit_id' => $unit->id, 'current_stock' => 1, 'minimum_stock' => 2]);
        Item::create(['code' => 'ITM-002', 'name' => 'Healthy Item', 'item_category_id' => $category->id, 'item_unit_id' => $unit->id, 'current_stock' => 10, 'minimum_stock' => 2]);

        $response = $this->actingAs($user)->get(route('reports.inventory', ['status' => 'low']));

        $response->assertOk();
        $response->assertInertia(fn ($page) => $page->component('reports/inventory')->has('items.data', 1));
    }

    public function test_finance_csv_export_returns_csv_content_type(): void
    {
        Permission::findOrCreate('reports.view', 'web');
        $user = User::factory()->create();
        $user->givePermissionTo('reports.view');

        CashEntry::create(['entry_number' => 'CE-1', 'entry_date' => '2026-05-01', 'entry_type' => 'income', 'amount' => 100, 'description' => 'Cash sale', 'validation_status' => 'draft', 'created_by' => $user->id]);

        $response = $this->actingAs($user)->get(route('reports.finance.export', ['entry_type' => 'income']));

        $response->assertOk();
        $response->assertHeader('content-type', 'text/csv; charset=UTF-8');
        $response->assertHeader('content-disposition');
    }
}
