<?php

namespace App\Enums;

enum GoodsReceiptStatus: string
{
    case Draft = 'draft';
    case PendingQc = 'pending_qc';
    case Approved = 'approved';
    case Completed = 'completed';
    case Cancelled = 'cancelled';
}
