<?php

namespace App\Models;

use App\Enums\QcStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'goods_receipt_id',
    'item_id',
    'quantity',
    'received_quantity',
    'approved_quantity',
    'purchase_price',
    'line_total',
    'qc_status',
    'qc_notes',
    'qc_checked_by',
    'qc_checked_at',
])]
class GoodsReceiptItem extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'purchase_price' => 'decimal:2',
            'line_total' => 'decimal:2',
            'qc_checked_at' => 'datetime',
            'qc_status' => QcStatus::class,
        ];
    }

    public function goodsReceipt(): BelongsTo
    {
        return $this->belongsTo(GoodsReceipt::class);
    }

    public function item(): BelongsTo
    {
        return $this->belongsTo(Item::class);
    }

    public function qcChecker(): BelongsTo
    {
        return $this->belongsTo(User::class, 'qc_checked_by');
    }
}
