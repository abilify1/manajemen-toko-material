<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(RolePermissionSeeder::class);
        $this->call(UserSeeder::class);
        $this->call(ItemCategorySeeder::class);
        $this->call(ItemUnitSeeder::class);
        $this->call(SupplierSeeder::class);
        $this->call(ItemSeeder::class);

        $admin = User::query()->firstOrCreate(
            ['email' => 'admin@material-store.test'],
            ['name' => 'Super Admin', 'password' => 'password']
        );

        $admin->assignRole('superadmin');

        $this->call(GoodsReceiptSeeder::class);
        $this->call(SaleSeeder::class);
    }
}
