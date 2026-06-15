<?php

namespace App\Models;

use App\Enums\CashEntryType;
use App\Enums\ValidationStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'entry_number',
    'entry_date',
    'entry_type',
    'reference_type',
    'reference_id',
    'amount',
    'description',
    'validation_status',
    'created_by',
    'validated_by',
    'validated_at',
])]
class CashEntry extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'entry_date' => 'date',
            'validated_at' => 'datetime',
            'amount' => 'decimal:2',
            'entry_type' => CashEntryType::class,
            'validation_status' => ValidationStatus::class,
        ];
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function validator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'validated_by');
    }
}
