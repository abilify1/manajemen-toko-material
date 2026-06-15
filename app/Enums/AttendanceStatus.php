<?php

namespace App\Enums;

enum AttendanceStatus: string
{
    case Present = 'present';
    case Leave = 'leave';
    case Sick = 'sick';
    case Alpha = 'alpha';
}
