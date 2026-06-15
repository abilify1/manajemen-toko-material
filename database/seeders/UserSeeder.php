<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Seed representative users for each application role.
     */
    public function run(): void
    {
        $users = [
            ['name' => 'Super Admin', 'email' => 'admin@material-store.test', 'role' => 'superadmin'],
            ['name' => 'Owner', 'email' => 'owner@material-store.test', 'role' => 'owner'],
            ['name' => 'Finance Manager', 'email' => 'finance.manager@material-store.test', 'role' => 'finance_manager'],
            ['name' => 'Finance Staff', 'email' => 'finance.staff@material-store.test', 'role' => 'finance_staff'],
            ['name' => 'Warehouse Manager', 'email' => 'warehouse.manager@material-store.test', 'role' => 'warehouse_manager'],
            ['name' => 'Warehouse Admin', 'email' => 'warehouse.admin@material-store.test', 'role' => 'warehouse_admin'],
            ['name' => 'QC Staff', 'email' => 'qc.staff@material-store.test', 'role' => 'qc_staff'],
            ['name' => 'HR Manager', 'email' => 'hr.manager@material-store.test', 'role' => 'hr_manager'],
            ['name' => 'HR Staff', 'email' => 'hr.staff@material-store.test', 'role' => 'hr_staff'],
        ];

        foreach ($users as $userData) {
            $user = User::query()->firstOrCreate(
                ['email' => $userData['email']],
                ['name' => $userData['name'], 'password' => 'password']
            );

            $user->syncRoles([$userData['role']]);
        }
    }
}
