<?php

namespace App\Http\Controllers;

use App\Http\Requests\Catalog\StoreItemRequest;
use App\Http\Requests\Catalog\UpdateItemRequest;
use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\ItemUnit;
use App\Models\Supplier;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ItemController extends Controller
{
    public function __construct(private readonly AuditLogService $auditLogService) {}

    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));

        $items = Item::query()
            ->with(['category:id,name', 'unit:id,name,code', 'supplier:id,name'])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($searchQuery) use ($search): void {
                    $searchQuery->where('name', 'like', "%{$search}%")
                        ->orWhere('code', 'like', "%{$search}%");
                });
            })
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString();

        $summary = [
            'totalCount' => Item::query()->count(),
            'lowStockCount' => Item::query()->whereColumn('current_stock', '<=', 'minimum_stock')->count(),
            'activeCount' => Item::query()->where('is_active', true)->count(),
            'qcCount' => Item::query()->where('requires_qc', true)->count(),
        ];

        return Inertia::render('catalog/items/index', [
            'filters' => ['search' => $search],
            'items' => $items,
            'summary' => $summary,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('catalog/items/create', [
            'formOptions' => $this->formOptions(),
        ]);
    }

    public function store(StoreItemRequest $request): RedirectResponse
    {
        $item = Item::create($request->validated());
        $this->auditLogService->fromRequest($request, 'catalog', 'item.create', $request->user(), $item, ['description' => 'Item created'], [], ['name' => $item->name, 'code' => $item->code]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Item created successfully.']);

        return redirect()->route('items.index');
    }

    public function edit(Item $item): Response
    {
        return Inertia::render('catalog/items/edit', [
            'item' => $item,
            'formOptions' => $this->formOptions(),
        ]);
    }

    public function update(UpdateItemRequest $request, Item $item): RedirectResponse
    {
        $oldValues = $item->only(['name', 'code', 'default_purchase_price', 'default_sale_price', 'minimum_stock', 'current_stock', 'requires_qc', 'is_active']);
        $item->update($request->validated());
        $this->auditLogService->fromRequest($request, 'catalog', 'item.update', $request->user(), $item, ['description' => 'Item updated'], $oldValues, $item->fresh()->only(['name', 'code', 'default_purchase_price', 'default_sale_price', 'minimum_stock', 'current_stock', 'requires_qc', 'is_active']));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Item updated successfully.']);

        return redirect()->route('items.index');
    }

    private function formOptions(): array
    {
        return [
            'categories' => ItemCategory::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name']),
            'units' => ItemUnit::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name', 'code']),
            'suppliers' => Supplier::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name']),
        ];
    }
}
