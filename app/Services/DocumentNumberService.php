<?php

namespace App\Services;

use App\Models\CashEntry;
use App\Models\GoodsReceipt;
use App\Models\PurchaseOrder;
use App\Models\Sale;

class DocumentNumberService
{
    public function nextReceiptNumber(): string
    {
        $today = now()->format('Ymd');
        $count = GoodsReceipt::query()->whereDate('created_at', today())->count() + 1;

        return sprintf('GR-%s-%04d', $today, $count);
    }

    public function nextSaleNumber(): string
    {
        $today = now()->format('Ymd');
        $count = Sale::query()->whereDate('created_at', today())->count() + 1;

        return sprintf('SL-%s-%04d', $today, $count);
    }

    public function nextEntryNumber(): string
    {
        $today = now()->format('Ymd');
        $count = CashEntry::query()->whereDate('created_at', today())->count() + 1;

        return sprintf('CE-%s-%04d', $today, $count);
    }

    public function nextPONumber(): string
    {
        $today = now()->format('Ymd');
        $count = PurchaseOrder::query()->whereDate('created_at', today())->count() + 1;

        return sprintf('PO-%s-%04d', $today, $count);
    }
}
