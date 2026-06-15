<?php

namespace App\Services\Dashboard;

use App\Enums\GoodsReceiptStatus;
use App\Models\CashEntry;
use App\Models\GoodsReceipt;
use App\Models\Item;
use App\Models\Sale;
use App\Models\StockMovement;
use App\Models\Supplier;

class DashboardService
{
    public function getDashboardData(): array
    {
        $today = today();

        return [
            'kpis' => [
                'activeItems' => Item::query()->where('is_active', true)->count(),
                'activeSuppliers' => Supplier::query()->where('is_active', true)->count(),
                'lowStockItems' => Item::query()->whereColumn('current_stock', '<=', 'minimum_stock')->count(),
                'pendingGoodsReceipts' => GoodsReceipt::query()->whereIn('status', [GoodsReceiptStatus::PendingQc, GoodsReceiptStatus::Draft])->count(),
                'recentStockMovements' => StockMovement::query()->where('happened_at', '>=', now()->subDay())->count(),
                'salesToday' => Sale::query()->whereDate('sale_date', $today)->sum('total_amount'),
                'cashEntriesToday' => CashEntry::query()->whereDate('entry_date', $today)->sum('amount'),
            ],
            'recentActivity' => [
                'goodsReceipts' => $this->recentGoodsReceipts(),
                'sales' => $this->recentSales(),
                'stockMovements' => $this->recentStockMovements(),
            ],
        ];
    }

    private function recentGoodsReceipts(): array
    {
        return GoodsReceipt::query()
            ->with('supplier:id,name')
            ->latest('receipt_date')
            ->limit(5)
            ->get(['id', 'receipt_number', 'receipt_date', 'status', 'supplier_id'])
            ->map(fn (GoodsReceipt $receipt) => [
                'id' => $receipt->id,
                'label' => $receipt->receipt_number,
                'meta' => $receipt->supplier?->name,
                'status' => $receipt->status,
            ])
            ->all();
    }

    private function recentSales(): array
    {
        return Sale::query()
            ->latest('sale_date')
            ->limit(5)
            ->get(['id', 'sale_number', 'sale_date', 'total_amount'])
            ->map(fn (Sale $sale) => [
                'id' => $sale->id,
                'label' => $sale->sale_number,
                'meta' => $sale->sale_date?->format('Y-m-d'),
                'amount' => (float) $sale->total_amount,
            ])
            ->all();
    }

    private function recentStockMovements(): array
    {
        return StockMovement::query()
            ->with('item:id,name,code')
            ->latest('happened_at')
            ->limit(5)
            ->get(['id', 'item_id', 'movement_type', 'quantity', 'happened_at'])
            ->map(fn (StockMovement $movement) => [
                'id' => $movement->id,
                'label' => $movement->item?->code.' · '.$movement->item?->name,
                'meta' => $movement->movement_type->value.' · '.$movement->quantity,
                'at' => $movement->happened_at?->format('Y-m-d H:i'),
            ])
            ->all();
    }
}
