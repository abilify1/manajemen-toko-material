<?php

namespace App\Http\Controllers;

use App\Models\CustomerReceivable;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ReceivableController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = [
            'status' => trim((string) $request->string('status')),
        ];

        $receivables = CustomerReceivable::query()
            ->with(['sale:id,sale_number', 'creator:id,name'])
            ->when($filters['status'] !== '', fn ($query) => $query->where('status', $filters['status']))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('finance/receivables/index', compact('receivables', 'filters'));
    }
}
