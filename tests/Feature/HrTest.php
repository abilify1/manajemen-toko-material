<?php

namespace Tests\Feature;

use App\Models\Employee;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Tests\TestCase;

class HrTest extends TestCase
{
    use RefreshDatabase;

    public function test_employee_create_persists_record(): void
    {
        Permission::findOrCreate('employees.manage', 'web');
        $user = User::factory()->create();
        $user->givePermissionTo('employees.manage');

        $this->actingAs($user)->post(route('hr.employees.store'), [
            'employee_code' => 'EMP-001',
            'name' => 'Jane Doe',
            'position' => 'HR Staff',
            'phone' => '08123456789',
            'address' => null,
            'hire_date' => '2026-05-18',
            'employment_status' => 'active',
            'notes' => null,
        ])->assertRedirect(route('hr.employees.index'));

        $this->assertDatabaseHas('employees', ['employee_code' => 'EMP-001']);
    }

    public function test_employee_create_rejects_invalid_data(): void
    {
        Permission::findOrCreate('employees.manage', 'web');
        $user = User::factory()->create();
        $user->givePermissionTo('employees.manage');

        $this->actingAs($user)->post(route('hr.employees.store'), [])->assertSessionHasErrors(['employee_code', 'name', 'position', 'employment_status']);
    }

    public function test_hr_pages_render(): void
    {
        Permission::findOrCreate('employees.view', 'web');
        Permission::findOrCreate('attendances.manage', 'web');
        $user = User::factory()->create();
        $user->givePermissionTo(['employees.view', 'attendances.manage']);

        Employee::create([
            'employee_code' => 'EMP-100',
            'name' => 'John Smith',
            'position' => 'Operator',
            'employment_status' => 'active',
        ]);

        $this->actingAs($user)->get(route('hr.employees.index'))->assertOk();
        $this->actingAs($user)->get(route('hr.leave-requests.index'))->assertOk();
    }
}
