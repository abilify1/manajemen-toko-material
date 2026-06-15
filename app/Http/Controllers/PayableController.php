<?php

namespace App\Http\Controllers;

use App\Models\SupplierPayable;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PayableController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = [
            'status' => trim((string) $request->string('status')),
        ];

        $payables = SupplierPayable::query()
            ->with(['supplier:id,name', 'goodsReceipt:id,receipt_number'])
            ->when($filters['status'] !== '', fn ($query) => $query->where('status', $filters['status']))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('finance/payables/index', compact('payables', 'filters'));
    }
}
