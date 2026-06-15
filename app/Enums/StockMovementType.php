<?php

namespace App\Enums;

enum StockMovementType: string
{
    case Inbound = 'inbound';
    case Outbound = 'outbound';
    case Adjustment = 'adjustment';
    case Returned = 'returned';
    case Damaged = 'damaged';
}
