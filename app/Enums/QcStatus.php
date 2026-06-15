<?php

namespace App\Enums;

enum QcStatus: string
{
    case Pending = 'pending';
    case Approved = 'approved';
    case Passed = 'passed';
    case Damaged = 'damaged';
    case Returned = 'returned';
}
