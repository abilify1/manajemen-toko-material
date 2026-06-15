<?php

namespace App\Services\Inventory;

use App\Enums\GoodsReceiptStatus;
use App\Enums\QcStatus;
use App\Enums\StockMovementType;
use App\Models\GoodsReceipt;
use App\Models\GoodsReceiptItem;
use App\Models\Item;
use App\Models\StockMovement;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class InventoryService
{
    public function approveGoodsReceipt(GoodsReceipt $goodsReceipt, array $lineReviews, User $actor): GoodsReceipt
    {
        return DB::transaction(function () use ($goodsReceipt, $lineReviews, $actor): GoodsReceipt {
            $goodsReceipt->loadMissing('items.item');

            foreach ($goodsReceipt->items as $lineItem) {
                $review = $lineReviews[$lineItem->id] ?? null;

                if ($review === null) {
                    continue;
                }

                $approvedQuantity = (int) ($review['approved_quantity'] ?? 0);
                $qcStatus = (string) $review['qc_status'];

                $lineItem->update([
                    'approved_quantity' => $approvedQuantity,
                    'qc_status' => $qcStatus,
                    'qc_notes' => $review['qc_notes'] ?? null,
                    'qc_checked_by' => $actor->id,
                    'qc_checked_at' => now(),
                ]);

                if ($qcStatus !== QcStatus::Approved->value || $approvedQuantity <= 0) {
                    continue;
                }

                /** @var Item $item */
                $item = $lineItem->item()->lockForUpdate()->firstOrFail();
                $balanceBefore = $item->current_stock;
                $balanceAfter = $balanceBefore + $approvedQuantity;

                $item->update([
                    'current_stock' => $balanceAfter,
                ]);

                StockMovement::create([
                    'item_id' => $item->id,
                    'movement_type' => StockMovementType::Inbound,
                    'source_type' => GoodsReceiptItem::class,
                    'source_id' => $lineItem->id,
                    'quantity' => $approvedQuantity,
                    'balance_before' => $balanceBefore,
                    'balance_after' => $balanceAfter,
                    'happened_at' => now(),
                    'notes' => 'Approved from goods receipt '.$goodsReceipt->receipt_number,
                    'created_by' => $actor->id,
                ]);
            }

            $goodsReceipt->update([
                'status' => GoodsReceiptStatus::Completed,
                'approved_by' => $actor->id,
                'approved_at' => now(),
            ]);

            return $goodsReceipt->fresh(['supplier', 'items.item', 'approver']);
        });
    }
}
