<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'code',
    'name',
    'item_category_id',
    'item_unit_id',
    'primary_supplier_id',
    'default_purchase_price',
    'default_sale_price',
    'minimum_stock',
    'current_stock',
    'requires_qc',
    'is_active',
    'notes',
])]
class Item extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'default_purchase_price' => 'decimal:2',
            'default_sale_price' => 'decimal:2',
            'requires_qc' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(ItemCategory::class, 'item_category_id');
    }

    public function unit(): BelongsTo
    {
        return $this->belongsTo(ItemUnit::class, 'item_unit_id');
    }

    public function supplier(): BelongsTo
    {
        return $this->belongsTo(Supplier::class, 'primary_supplier_id');
    }
}
