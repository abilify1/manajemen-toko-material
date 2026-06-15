<?php

namespace App\Models;

use App\Enums\SalePaymentStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'sale_number',
    'sale_date',
    'customer_name',
    'subtotal_amount',
    'discount_amount',
    'total_amount',
    'payment_method',
    'payment_status',
    'notes',
    'created_by',
    'approved_by',
    'approved_at',
])]
class Sale extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'sale_date' => 'date',
            'subtotal_amount' => 'decimal:2',
            'discount_amount' => 'decimal:2',
            'total_amount' => 'decimal:2',
            'approved_at' => 'datetime',
            'payment_status' => SalePaymentStatus::class,
        ];
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    public function items(): HasMany
    {
        return $this->hasMany(SaleItem::class);
    }
}
