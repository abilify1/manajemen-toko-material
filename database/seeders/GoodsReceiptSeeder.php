<?php

namespace Database\Seeders;

use App\Enums\GoodsReceiptStatus;
use App\Enums\QcStatus;
use App\Models\GoodsReceipt;
use App\Models\GoodsReceiptItem;
use App\Models\Item;
use App\Models\Supplier;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class GoodsReceiptSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->where('email', 'admin@material-store.test')->first();
        if (! $admin) {
            return;
        }

        $supplier = Supplier::query()->where('code', 'SUP-001')->first();
        $item = Item::query()->where('code', 'BJ-001')->first();
        if (! $supplier || ! $item) {
            return;
        }

        $receipt = GoodsReceipt::query()->updateOrCreate(
            ['receipt_number' => 'GR-20260517-0001'],
            [
                'receipt_date' => Carbon::parse('2026-05-17')->toDateString(),
                'supplier_id' => $supplier->id,
                'status' => GoodsReceiptStatus::Completed,
                'notes' => 'Initial stock replenishment for demo data.',
                'created_by' => $admin->id,
                'approved_by' => $admin->id,
                'approved_at' => Carbon::parse('2026-05-17 09:00:00'),
            ]
        );

        GoodsReceiptItem::query()->updateOrCreate(
            ['goods_receipt_id' => $receipt->id, 'item_id' => $item->id],
            [
                'quantity' => 20,
                'received_quantity' => 20,
                'approved_quantity' => 20,
                'purchase_price' => 55000,
                'line_total' => 1100000,
                'qc_status' => QcStatus::Approved,
                'qc_notes' => 'Approved for demo stock.',
                'qc_checked_by' => $admin->id,
                'qc_checked_at' => Carbon::parse('2026-05-17 09:15:00'),
            ]
        );
    }
}
