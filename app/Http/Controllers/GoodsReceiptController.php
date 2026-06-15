<?php

namespace App\Http\Controllers;

use App\Enums\GoodsReceiptStatus;
use App\Enums\QcStatus;
use App\Http\Requests\GoodsReceipts\ApproveGoodsReceiptRequest;
use App\Http\Requests\GoodsReceipts\StoreGoodsReceiptRequest;
use App\Models\GoodsReceipt;
use App\Models\GoodsReceiptItem;
use App\Models\Item;
use App\Models\Supplier;
use App\Services\AuditLogService;
use App\Services\DocumentNumberService;
use App\Services\Inventory\InventoryService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class GoodsReceiptController extends Controller
{
    public function __construct(
        private readonly InventoryService $inventoryService,
        private readonly AuditLogService $auditLogService,
        private readonly DocumentNumberService $documentNumberService,
    ) {}

    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));

        $goodsReceipts = GoodsReceipt::query()
            ->with(['supplier:id,name', 'creator:id,name'])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($searchQuery) use ($search): void {
                    $searchQuery->where('receipt_number', 'like', "%{$search}%")
                        ->orWhereHas('supplier', fn ($supplierQuery) => $supplierQuery->where('name', 'like', "%{$search}%"));
                });
            })
            ->latest('receipt_date')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('goods-receipts/index', [
            'filters' => ['search' => $search],
            'goodsReceipts' => $goodsReceipts,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('goods-receipts/create', [
            'formOptions' => [
                'suppliers' => Supplier::query()->where('is_active', true)->orderBy('name')->get(['id', 'name']),
                'items' => Item::query()
                    ->where('is_active', true)
                    ->orderBy('name')
                    ->get(['id', 'code', 'name', 'default_purchase_price', 'requires_qc']),
            ],
        ]);
    }

    public function store(StoreGoodsReceiptRequest $request): RedirectResponse
    {
        $payload = $request->validated();

        $goodsReceipt = DB::transaction(function () use ($payload, $request): GoodsReceipt {
            $goodsReceipt = GoodsReceipt::create([
                'receipt_number' => $this->nextReceiptNumber(),
                'receipt_date' => $payload['receipt_date'],
                'supplier_id' => $payload['supplier_id'],
                'status' => GoodsReceiptStatus::PendingQc,
                'notes' => $payload['notes'] ?? null,
                'created_by' => $request->user()->id,
            ]);

            foreach ($payload['items'] as $lineItem) {
                GoodsReceiptItem::create([
                    'goods_receipt_id' => $goodsReceipt->id,
                    'item_id' => $lineItem['item_id'],
                    'quantity' => $lineItem['quantity'],
                    'received_quantity' => $lineItem['quantity'],
                    'purchase_price' => $lineItem['purchase_price'],
                    'line_total' => $lineItem['quantity'] * $lineItem['purchase_price'],
                    'qc_status' => QcStatus::Pending,
                ]);
            }

            return $goodsReceipt;
        });
        $this->auditLogService->fromRequest($request, 'goods_receipts', 'goods_receipt.create', $request->user(), $goodsReceipt, ['description' => 'Goods receipt created'], [], ['receipt_number' => $goodsReceipt->receipt_number, 'supplier_id' => $goodsReceipt->supplier_id]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Goods receipt created successfully.']);

        return redirect()->route('goods-receipts.show', $goodsReceipt);
    }

    public function show(GoodsReceipt $goodsReceipt): Response
    {
        $goodsReceipt->load([
            'supplier:id,name',
            'creator:id,name',
            'approver:id,name',
            'items.item:id,code,name,current_stock',
        ]);

        return Inertia::render('goods-receipts/show', [
            'goodsReceipt' => $goodsReceipt,
        ]);
    }

    public function approve(ApproveGoodsReceiptRequest $request, GoodsReceipt $goodsReceipt): RedirectResponse
    {
        $goodsReceipt = $this->inventoryService->approveGoodsReceipt(
            $goodsReceipt,
            $request->validated('items'),
            $request->user(),
        );
        $this->auditLogService->fromRequest($request, 'goods_receipts', 'goods_receipt.approve', $request->user(), $goodsReceipt, ['description' => 'Goods receipt approved'], [], ['receipt_number' => $goodsReceipt->receipt_number, 'status' => $goodsReceipt->status]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Goods receipt approved and stock updated.']);

        return redirect()->route('goods-receipts.show', $goodsReceipt);
    }

    public function reject(Request $request, GoodsReceipt $goodsReceipt): RedirectResponse
    {
        $validated = $request->validate([
            'rejection_reason' => ['required', 'string', 'max:500'],
        ]);

        if (! in_array($goodsReceipt->status, [GoodsReceiptStatus::PendingQc->value, GoodsReceiptStatus::Approved->value])) {
            abort(422, 'Goods receipt cannot be rejected in its current status.');
        }

        $goodsReceipt->update([
            'status' => GoodsReceiptStatus::Cancelled,
            'notes' => $validated['rejection_reason'],
        ]);
        $this->auditLogService->fromRequest($request, 'goods_receipts', 'goods_receipt.reject', $request->user(), $goodsReceipt, ['description' => 'Goods receipt rejected'], [], ['receipt_number' => $goodsReceipt->receipt_number, 'status' => $goodsReceipt->status]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Goods receipt rejected.']);

        return redirect()->route('goods-receipts.show', $goodsReceipt);
    }

    private function nextReceiptNumber(): string
    {
        return $this->documentNumberService->nextReceiptNumber();
    }
}
