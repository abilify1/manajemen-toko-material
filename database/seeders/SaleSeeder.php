<?php

namespace Database\Seeders;

use App\Enums\SalePaymentStatus;
use App\Models\Item;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class SaleSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->where('email', 'admin@material-store.test')->first();
        $items = Item::query()->whereIn('code', ['BJ-001', 'BJ-005'])->get()->keyBy('code');

        if (! $admin || $items->count() < 2) {
            return;
        }

        $sale = Sale::query()->updateOrCreate(
            ['sale_number' => 'SL-20260517-0001'],
            [
                'sale_date' => Carbon::parse('2026-05-17')->toDateString(),
                'customer_name' => 'Toko Bangunan Maju Jaya',
                'subtotal_amount' => 722000,
                'discount_amount' => 12000,
                'total_amount' => 710000,
                'payment_method' => 'cash',
                'payment_status' => SalePaymentStatus::Paid,
                'notes' => 'Seeded demo sale.',
                'created_by' => $admin->id,
                'approved_by' => $admin->id,
                'approved_at' => Carbon::parse('2026-05-17 14:30:00'),
            ]
        );

        $lines = [
            ['item' => $items['BJ-001'], 'quantity' => 4, 'unit_price' => 62000, 'discount_amount' => 0],
            ['item' => $items['BJ-005'], 'quantity' => 5, 'unit_price' => 105000, 'discount_amount' => 12000],
        ];

        foreach ($lines as $line) {
            SaleItem::query()->updateOrCreate(
                ['sale_id' => $sale->id, 'item_id' => $line['item']->id],
                [
                    'quantity' => $line['quantity'],
                    'unit_price' => $line['unit_price'],
                    'discount_amount' => $line['discount_amount'],
                    'subtotal_amount' => ($line['quantity'] * $line['unit_price']) - $line['discount_amount'],
                ]
            );
        }
    }
}
