<?php

namespace Tests\Feature;

use App\Models\CashEntry;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Tests\TestCase;

class FinanceTest extends TestCase
{
    use RefreshDatabase;

    public function test_finance_routes_are_protected_by_permission(): void
    {
        Permission::findOrCreate('finance.view', 'web');

        $user = User::factory()->create();
        $this->actingAs($user)->get(route('finance.index'))->assertForbidden();

        $user->givePermissionTo('finance.view');
        $this->actingAs($user)->get(route('finance.index'))->assertOk();
    }

    public function test_creating_cash_entry_requires_permission(): void
    {
        Permission::findOrCreate('finance.create', 'web');

        $user = User::factory()->create();
        $this->actingAs($user)->post(route('finance.store'), ['entry_date' => now()->toDateString(), 'entry_type' => 'income', 'amount' => 100, 'description' => 'Cash sale'])->assertForbidden();

        $user->givePermissionTo('finance.create');
        $this->actingAs($user)->post(route('finance.store'), ['entry_date' => now()->toDateString(), 'entry_type' => 'income', 'amount' => 100, 'description' => 'Cash sale'])->assertRedirect();

        $this->assertDatabaseHas('cash_entries', ['description' => 'Cash sale']);
        $this->assertDatabaseHas('audit_logs', ['action' => 'cash_entry.create']);
    }

    public function test_finance_index_filters_by_type_status_and_date(): void
    {
        Permission::findOrCreate('finance.view', 'web');
        $user = User::factory()->create();
        $user->givePermissionTo('finance.view');

        CashEntry::create(['entry_number' => 'CE-1', 'entry_date' => '2026-05-01', 'entry_type' => 'income', 'amount' => 100, 'description' => 'Income', 'validation_status' => 'draft', 'created_by' => $user->id]);
        CashEntry::create(['entry_number' => 'CE-2', 'entry_date' => '2026-05-02', 'entry_type' => 'expense', 'amount' => 50, 'description' => 'Expense', 'validation_status' => 'approved', 'created_by' => $user->id]);

        $response = $this->actingAs($user)->get(route('finance.index', ['date' => '2026-05-01', 'entry_type' => 'income', 'validation_status' => 'draft']));
        $response->assertOk();
        $response->assertInertia(fn ($page) => $page->component('finance/cash-entries/index')->has('cashEntries.data', 1));
    }

    public function test_validation_action_requires_permission(): void
    {
        Permission::findOrCreate('finance.validate', 'web');
        $creator = User::factory()->create();
        $validator = User::factory()->create();
        $cashEntry = CashEntry::create(['entry_number' => 'CE-3', 'entry_date' => now()->toDateString(), 'entry_type' => 'income', 'amount' => 100, 'description' => 'Test', 'validation_status' => 'draft', 'created_by' => $creator->id]);

        $this->actingAs($validator)->patch(route('finance.validate', $cashEntry), ['validation_status' => 'approved'])->assertForbidden();

        $validator->givePermissionTo('finance.validate');
        $this->actingAs($validator)->patch(route('finance.validate', $cashEntry), ['validation_status' => 'approved'])->assertRedirect();

        $this->assertDatabaseHas('cash_entries', ['id' => $cashEntry->id, 'validation_status' => 'approved', 'validated_by' => $validator->id]);
    }
}
