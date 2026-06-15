<?php

namespace Tests\Feature;

use App\Models\Supplier;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Tests\TestCase;

class AuthorizationTest extends TestCase
{
    use RefreshDatabase;

    public function test_item_create_is_protected_by_permission(): void
    {
        Permission::findOrCreate('items.create', 'web');

        $user = User::factory()->create();
        $this->actingAs($user);

        $this->get(route('items.create'))->assertForbidden();

        $user->givePermissionTo('items.create');

        $this->actingAs($user)
            ->get(route('items.create'))
            ->assertOk();
    }

    public function test_supplier_edit_is_protected_by_permission(): void
    {
        Permission::findOrCreate('suppliers.update', 'web');

        $supplier = Supplier::create(['code' => 'SUP-001', 'name' => 'Test Supplier']);
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('suppliers.edit', $supplier))
            ->assertForbidden();

        $user->givePermissionTo('suppliers.update');

        $this->actingAs($user)
            ->get(route('suppliers.edit', $supplier))
            ->assertOk();
    }

    public function test_goods_receipt_create_is_protected_by_permission(): void
    {
        Permission::findOrCreate('goods_receipts.create', 'web');

        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('goods-receipts.create'))
            ->assertForbidden();

        $user->givePermissionTo('goods_receipts.create');

        $this->actingAs($user)
            ->get(route('goods-receipts.create'))
            ->assertOk();
    }

    public function test_stock_movements_index_is_protected_by_permission(): void
    {
        Permission::findOrCreate('inventory.view', 'web');

        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('stock-movements.index'))
            ->assertForbidden();

        $user->givePermissionTo('inventory.view');

        $this->actingAs($user)
            ->get(route('stock-movements.index'))
            ->assertOk();
    }

    public function test_sales_index_is_protected_by_permission(): void
    {
        Permission::findOrCreate('sales.view', 'web');

        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('sales.index'))
            ->assertForbidden();

        $user->givePermissionTo('sales.view');

        $this->actingAs($user)
            ->get(route('sales.index'))
            ->assertOk();
    }

    public function test_audit_index_is_protected_by_permission(): void
    {
        Permission::findOrCreate('audit.view', 'web');

        $user = User::factory()->create();

        $this->actingAs($user)->get(route('audit.index'))->assertForbidden();

        $user->givePermissionTo('audit.view');

        $this->actingAs($user)->get(route('audit.index'))->assertOk();
    }

    public function test_hr_pages_are_protected_by_permission(): void
    {
        Permission::findOrCreate('employees.view', 'web');
        Permission::findOrCreate('employees.manage', 'web');
        Permission::findOrCreate('attendances.manage', 'web');

        $user = User::factory()->create();

        $this->actingAs($user)->get(route('hr.employees.index'))->assertForbidden();
        $this->actingAs($user)->get(route('hr.employees.create'))->assertForbidden();
        $this->actingAs($user)->post(route('hr.employees.store'), [])->assertForbidden();
        $this->actingAs($user)->get(route('hr.attendances.index'))->assertForbidden();

        $user->givePermissionTo(['employees.view', 'employees.manage', 'attendances.manage']);

        $this->actingAs($user)->get(route('hr.employees.index'))->assertOk();
        $this->actingAs($user)->get(route('hr.employees.create'))->assertOk();
        $this->actingAs($user)->get(route('hr.attendances.index'))->assertOk();
    }
}
