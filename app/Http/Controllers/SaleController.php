<?php

namespace App\Http\Controllers;

use App\Http\Requests\Sales\CancelSaleRequest;
use App\Http\Requests\Sales\StoreSaleRequest;
use App\Models\Item;
use App\Models\Sale;
use App\Services\AuditLogService;
use App\Services\Sales\SalesService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Enums\SalePaymentStatus;

class SaleController extends Controller
{
    public function __construct(private readonly SalesService $salesService) {}

    public function index(Request $request): Response
    {
        $sales = Sale::query()->with(['creator:id,name'])->latest()->paginate(10)->withQueryString();
        return Inertia::render('sales/index', ['sales' => $sales]);
    }

    public function create(): Response
    {
        return Inertia::render('sales/create', ['formOptions' => ['items' => Item::query()->where('is_active', true)->orderBy('name')->get(['id','code','name','default_sale_price','current_stock'])]]);
    }

    public function store(StoreSaleRequest $request): RedirectResponse
    {
        $sale = $this->salesService->createSale($request->validated(), $request->user());
        app(AuditLogService::class)->fromRequest($request, 'sales', 'sale.create', $request->user(), $sale, ['description' => 'Sale created'], [], ['sale_number' => $sale->sale_number, 'total_amount' => $sale->total_amount]);
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Sale created successfully.']);
        return redirect()->route('sales.show', $sale);
    }

    public function show(Sale $sale): Response
    {
        $sale->load(['creator:id,name', 'items.item:id,code,name,current_stock']);
        return Inertia::render('sales/show', ['sale' => $sale]);
    }

    public function cancel(CancelSaleRequest $request, Sale $sale): RedirectResponse
    {
        $sale = $this->salesService->cancelSale($sale, $request->user());
        app(AuditLogService::class)->fromRequest($request, 'sales', 'sale.cancel', $request->user(), $sale, ['description' => 'Sale cancelled'], [], ['sale_number' => $sale->sale_number, 'payment_status' => $sale->payment_status]);
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Sale cancelled and stock restored.']);
        return redirect()->route('sales.show', $sale);
    }
}
