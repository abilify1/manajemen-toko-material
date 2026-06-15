<?php

namespace App\Http\Controllers;

use App\Enums\PurchaseOrderStatus;
use App\Http\Requests\PurchaseOrders\ApprovePurchaseOrderRequest;
use App\Http\Requests\PurchaseOrders\StorePurchaseOrderRequest;
use App\Models\Item;
use App\Models\PurchaseOrder;
use App\Models\Supplier;
use App\Services\AuditLogService;
use App\Services\DocumentNumberService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class PurchaseOrderController extends Controller
{
    public function __construct(
        private readonly AuditLogService $auditLogService,
        private readonly DocumentNumberService $documentNumberService,
    ) {}

    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));

        $purchaseOrders = PurchaseOrder::query()
            ->with(['supplier:id,name', 'creator:id,name'])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($searchQuery) use ($search): void {
                    $searchQuery->where('po_number', 'like', "%{$search}%")
                        ->orWhereHas('supplier', fn ($q) => $q->where('name', 'like', "%{$search}%"));
                });
            })
            ->latest('po_date')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('purchase-orders/index', [
            'filters' => ['search' => $search],
            'purchaseOrders' => $purchaseOrders,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('purchase-orders/create', [
            'formOptions' => [
                'suppliers' => Supplier::query()->where('is_active', true)->orderBy('name')->get(['id', 'name']),
                'items' => Item::query()
                    ->where('is_active', true)
                    ->orderBy('name')
                    ->get(['id', 'code', 'name', 'default_purchase_price']),
            ],
        ]);
    }

    public function store(StorePurchaseOrderRequest $request): RedirectResponse
    {
        $payload = $request->validated();

        $purchaseOrder = DB::transaction(function () use ($payload, $request): PurchaseOrder {
            $totalAmount = 0;
            $items = [];

            foreach ($payload['items'] as $line) {
                $subtotal = $line['quantity'] * $line['unit_price'];
                $totalAmount += $subtotal;
                $items[] = [
                    'item_id' => $line['item_id'],
                    'quantity' => $line['quantity'],
                    'unit_price' => $line['unit_price'],
                    'subtotal' => $subtotal,
                    'notes' => $line['notes'] ?? null,
                ];
            }

            $purchaseOrder = PurchaseOrder::create([
                'po_number' => $this->documentNumberService->nextPONumber(),
                'po_date' => $payload['po_date'],
                'supplier_id' => $payload['supplier_id'],
                'status' => PurchaseOrderStatus::Pending,
                'total_amount' => $totalAmount,
                'notes' => $payload['notes'] ?? null,
                'created_by' => $request->user()->id,
            ]);

            $purchaseOrder->items()->createMany($items);

            return $purchaseOrder;
        });

        $this->auditLogService->fromRequest(
            $request, 'purchase_orders', 'purchase_order.create',
            $request->user(), $purchaseOrder,
            ['description' => 'Purchase order created'],
            [],
            ['po_number' => $purchaseOrder->po_number, 'total_amount' => $purchaseOrder->total_amount],
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Purchase order created successfully.']);

        return redirect()->route('purchase-orders.show', $purchaseOrder);
    }

    public function show(PurchaseOrder $purchaseOrder): Response
    {
        $purchaseOrder->load([
            'supplier:id,name',
            'creator:id,name',
            'approver:id,name',
            'rejector:id,name',
            'items.item:id,code,name,current_stock',
        ]);

        return Inertia::render('purchase-orders/show', [
            'purchaseOrder' => $purchaseOrder,
        ]);
    }

    public function approve(ApprovePurchaseOrderRequest $request, PurchaseOrder $purchaseOrder): RedirectResponse
    {
        if ($purchaseOrder->status !== PurchaseOrderStatus::Pending) {
            abort(422, 'Purchase order is not in pending status.');
        }

        $payload = $request->validated();
        $action = $payload['action'];

        DB::transaction(function () use ($purchaseOrder, $action, $request): void {
            if ($action === 'approved') {
                $purchaseOrder->update([
                    'status' => PurchaseOrderStatus::Approved,
                    'approved_by' => $request->user()->id,
                    'approved_at' => now(),
                ]);
            } else {
                $purchaseOrder->update([
                    'status' => PurchaseOrderStatus::Rejected,
                    'rejected_by' => $request->user()->id,
                    'rejected_at' => now(),
                    'rejection_reason' => $request->validated('rejection_reason'),
                ]);
            }
        });

        $actionLabel = $action === 'approved' ? 'approved' : 'rejected';
        $this->auditLogService->fromRequest(
            $request, 'purchase_orders', "purchase_order.{$actionLabel}",
            $request->user(), $purchaseOrder,
            ['description' => "Purchase order {$actionLabel}"],
            [],
            ['po_number' => $purchaseOrder->po_number, 'status' => $action],
        );

        $message = $action === 'approved'
            ? 'Purchase order approved.'
            : 'Purchase order rejected.';

        Inertia::flash('toast', ['type' => 'success', 'message' => $message]);

        return redirect()->route('purchase-orders.show', $purchaseOrder);
    }
}
