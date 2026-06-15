<?php

namespace App\Enums;

enum ValidationStatus: string
{
    case Draft = 'draft';
    case Approved = 'approved';
    case Rejected = 'rejected';
}
