<?php

namespace App\Services\Sales;

use App\Enums\SalePaymentStatus;
use App\Enums\StockMovementType;
use App\Models\Item;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\StockMovement;
use App\Models\User;
use App\Services\DocumentNumberService;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\DB;

class SalesService
{
    public function __construct(private readonly DocumentNumberService $documentNumberService) {}
    public function createSale(array $payload, User $actor): Sale
    {
        return DB::transaction(function () use ($payload, $actor): Sale {
            $sale = Sale::create([
                'sale_number' => $this->documentNumberService->nextSaleNumber(),
                'sale_date' => $payload['sale_date'],
                'customer_name' => $payload['customer_name'] ?? null,
                'subtotal_amount' => 0,
                'discount_amount' => 0,
                'total_amount' => 0,
                'payment_method' => $payload['payment_method'],
                'payment_status' => SalePaymentStatus::Unpaid,
                'notes' => $payload['notes'] ?? null,
                'created_by' => $actor->id,
            ]);

            $subtotal = 0;
            $discount = 0;

            foreach ($payload['items'] as $line) {
                $item = Item::query()->lockForUpdate()->findOrFail($line['item_id']);
                $quantity = (int) $line['quantity'];
                if ($item->current_stock < $quantity) {
                    throw ValidationException::withMessages([
                        'items' => ["Insufficient stock for item {$item->name}."]
                    ]);
                }
                $unitPrice = (float) $line['unit_price'];
                $lineDiscount = (float) ($line['discount_amount'] ?? 0);
                $lineSubtotal = ($quantity * $unitPrice) - $lineDiscount;
                $balanceBefore = $item->current_stock;
                $balanceAfter = $balanceBefore - $quantity;
                $item->update(['current_stock' => $balanceAfter]);
                SaleItem::create([
                    'sale_id' => $sale->id,
                    'item_id' => $item->id,
                    'quantity' => $quantity,
                    'unit_price' => $unitPrice,
                    'discount_amount' => $lineDiscount,
                    'subtotal_amount' => $lineSubtotal,
                ]);
                StockMovement::create([
                    'item_id' => $item->id,
                    'movement_type' => StockMovementType::Outbound,
                    'source_type' => Sale::class,
                    'source_id' => $sale->id,
                    'quantity' => $quantity,
                    'balance_before' => $balanceBefore,
                    'balance_after' => $balanceAfter,
                    'happened_at' => now(),
                    'notes' => 'Sale '.$sale->sale_number,
                    'created_by' => $actor->id,
                ]);
                $subtotal += $quantity * $unitPrice;
                $discount += $lineDiscount;
            }

            $sale->update(['subtotal_amount' => $subtotal, 'discount_amount' => $discount, 'total_amount' => $subtotal - $discount]);
            return $sale->fresh(['items.item', 'creator']);
        });
    }

    public function cancelSale(Sale $sale, User $actor): Sale
    {
        return DB::transaction(function () use ($sale, $actor): Sale {
            $sale->loadMissing('items.item');
            if ($sale->payment_status === SalePaymentStatus::Cancelled) {
                return $sale;
            }
            foreach ($sale->items as $line) {
                $item = $line->item()->lockForUpdate()->firstOrFail();
                $before = $item->current_stock;
                $after = $before + $line->quantity;
                $item->update(['current_stock' => $after]);
                StockMovement::create([
                    'item_id' => $item->id,
                    'movement_type' => StockMovementType::Inbound,
                    'source_type' => Sale::class,
                    'source_id' => $sale->id,
                    'quantity' => $line->quantity,
                    'balance_before' => $before,
                    'balance_after' => $after,
                    'happened_at' => now(),
                    'notes' => 'Sale cancelled '.$sale->sale_number,
                    'created_by' => $actor->id,
                ]);
            }
            $sale->update(['payment_status' => SalePaymentStatus::Cancelled, 'approved_by' => $actor->id, 'approved_at' => now()]);
            return $sale->fresh(['items.item', 'creator']);
        });
    }


}
