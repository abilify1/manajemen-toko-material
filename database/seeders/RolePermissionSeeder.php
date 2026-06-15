<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    /**
     * Seed the application's roles and baseline permissions.
     */
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $permissions = [
            'dashboard.view',
            'users.view',
            'users.create',
            'users.update',
            'items.view',
            'items.create',
            'items.update',
            'suppliers.view',
            'suppliers.create',
            'suppliers.update',
            'goods_receipts.view',
            'goods_receipts.create',
            'goods_receipts.approve',
            'inventory.view',
            'inventory.adjust',
            'purchase_orders.view',
            'purchase_orders.create',
            'purchase_orders.approve',
            'sales.view',
            'sales.create',
            'sales.cancel',
            'finance.view',
            'finance.create',
            'finance.validate',
            'reports.view',
            'audit.view',
            'employees.view',
            'employees.manage',
            'attendances.manage',
        ];

        foreach ($permissions as $name) {
            Permission::findOrCreate($name, 'web');
        }

        $roles = [
            'superadmin' => $permissions,
            'owner' => ['dashboard.view', 'reports.view', 'audit.view'],
            'finance_manager' => [
                'dashboard.view',
                'sales.view',
                'finance.view',
                'finance.validate',
                'purchase_orders.view',
                'purchase_orders.approve',
                'reports.view',
                'audit.view',
            ],
            'finance_staff' => [
                'dashboard.view',
                'sales.view',
                'sales.create',
                'finance.view',
                'finance.create',
            ],
            'warehouse_manager' => [
                'dashboard.view',
                'items.view',
                'items.create',
                'items.update',
                'suppliers.view',
                'suppliers.create',
                'suppliers.update',
                'goods_receipts.view',
                'goods_receipts.create',
                'goods_receipts.approve',
                'inventory.view',
                'inventory.adjust',
                'purchase_orders.view',
                'purchase_orders.create',
                'reports.view',
            ],
            'warehouse_admin' => [
                'dashboard.view',
                'items.view',
                'items.create',
                'items.update',
                'suppliers.view',
                'suppliers.create',
                'suppliers.update',
                'goods_receipts.view',
                'goods_receipts.create',
                'inventory.view',
                'inventory.adjust',
                'purchase_orders.view',
                'purchase_orders.create',
            ],
            'qc_staff' => [
                'dashboard.view',
                'goods_receipts.view',
                'goods_receipts.approve',
                'inventory.view',
            ],
            'hr_manager' => [
                'dashboard.view',
                'employees.view',
                'employees.manage',
                'attendances.manage',
                'reports.view',
                'audit.view',
            ],
            'hr_staff' => [
                'dashboard.view',
                'employees.view',
                'employees.manage',
                'attendances.manage',
            ],
        ];

        foreach ($roles as $name => $grantedPermissions) {
            $role = Role::findOrCreate($name, 'web');
            $role->syncPermissions($grantedPermissions);
        }
    }
}
