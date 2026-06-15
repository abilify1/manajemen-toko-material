<?php

namespace App\Http\Controllers;

use App\Models\CashEntry;
use App\Models\GoodsReceipt;
use App\Models\Item;
use App\Models\Sale;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class ReportsController extends Controller
{
    public function inventory(Request $request): InertiaResponse
    {
        $filters = [
            'search' => trim((string) $request->string('search')),
            'status' => trim((string) $request->string('status')),
            'from' => trim((string) $request->string('from')),
            'to' => trim((string) $request->string('to')),
        ];

        $items = Item::query()
            ->with(['category:id,name', 'unit:id,name,code', 'supplier:id,name'])
            ->when($filters['search'] !== '', fn ($query) => $query->where(function ($subQuery) use ($filters): void {
                $subQuery->where('code', 'like', "%{$filters['search']}%")
                    ->orWhere('name', 'like', "%{$filters['search']}%");
            }))
            ->when($filters['status'] === 'low', fn ($query) => $query->whereColumn('current_stock', '<=', 'minimum_stock'))
            ->when($filters['status'] === 'out', fn ($query) => $query->where('current_stock', '<=', 0))
            ->when($filters['status'] === 'active', fn ($query) => $query->where('is_active', true))
            ->when($filters['status'] === 'inactive', fn ($query) => $query->where('is_active', false))
            ->when($filters['from'] !== '', fn ($query) => $query->whereDate('created_at', '>=', $filters['from']))
            ->when($filters['to'] !== '', fn ($query) => $query->whereDate('created_at', '<=', $filters['to']))
            ->orderBy('code')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('reports/inventory', compact('items', 'filters'));
    }

    public function goodsReceipts(Request $request): InertiaResponse
    {
        $filters = [
            'from' => trim((string) $request->string('from')),
            'to' => trim((string) $request->string('to')),
            'status' => trim((string) $request->string('status')),
        ];

        $goodsReceipts = GoodsReceipt::query()
            ->with(['supplier:id,name', 'creator:id,name'])
            ->when($filters['from'] !== '', fn ($query) => $query->whereDate('receipt_date', '>=', $filters['from']))
            ->when($filters['to'] !== '', fn ($query) => $query->whereDate('receipt_date', '<=', $filters['to']))
            ->when($filters['status'] !== '', fn ($query) => $query->where('status', $filters['status']))
            ->latest('receipt_date')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('reports/goods-receipts', compact('goodsReceipts', 'filters'));
    }

    public function sales(Request $request): InertiaResponse
    {
        $filters = [
            'from' => trim((string) $request->string('from')),
            'to' => trim((string) $request->string('to')),
            'status' => trim((string) $request->string('status')),
            'payment_method' => trim((string) $request->string('payment_method')),
        ];

        $sales = Sale::query()
            ->with(['creator:id,name'])
            ->when($filters['from'] !== '', fn ($query) => $query->whereDate('sale_date', '>=', $filters['from']))
            ->when($filters['to'] !== '', fn ($query) => $query->whereDate('sale_date', '<=', $filters['to']))
            ->when($filters['status'] !== '', fn ($query) => $query->where('payment_status', $filters['status']))
            ->when($filters['payment_method'] !== '', fn ($query) => $query->where('payment_method', $filters['payment_method']))
            ->latest('sale_date')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('reports/sales', compact('sales', 'filters'));
    }

    public function finance(Request $request): InertiaResponse
    {
        $filters = [
            'from' => trim((string) $request->string('from')),
            'to' => trim((string) $request->string('to')),
            'entry_type' => trim((string) $request->string('entry_type')),
            'validation_status' => trim((string) $request->string('validation_status')),
        ];

        $cashEntries = CashEntry::query()
            ->with(['creator:id,name', 'validator:id,name'])
            ->when($filters['from'] !== '', fn ($query) => $query->whereDate('entry_date', '>=', $filters['from']))
            ->when($filters['to'] !== '', fn ($query) => $query->whereDate('entry_date', '<=', $filters['to']))
            ->when($filters['entry_type'] !== '', fn ($query) => $query->where('entry_type', $filters['entry_type']))
            ->when($filters['validation_status'] !== '', fn ($query) => $query->where('validation_status', $filters['validation_status']))
            ->latest('entry_date')
            ->latest('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('reports/finance', compact('cashEntries', 'filters'));
    }

    public function exportInventory(Request $request)
    {
        return $this->csvResponse('inventory-report.csv', ['Item Code', 'Item Name', 'Category', 'Unit', 'Stock', 'Minimum Stock', 'Status'], $this->inventoryRows($request));
    }

    public function exportGoodsReceipts(Request $request)
    {
        return $this->csvResponse('goods-receipts-report.csv', ['Receipt Number', 'Date', 'Supplier', 'Status'], $this->goodsReceiptRows($request));
    }

    public function exportSales(Request $request)
    {
        return $this->csvResponse('sales-report.csv', ['Sale Number', 'Date', 'Customer', 'Payment Method', 'Payment Status', 'Total'], $this->salesRows($request));
    }

    public function exportFinance(Request $request)
    {
        return $this->csvResponse('finance-report.csv', ['Entry Number', 'Date', 'Type', 'Status', 'Amount', 'Description'], $this->financeRows($request));
    }

    private function csvResponse(string $filename, array $headers, iterable $rows)
    {
        return Response::streamDownload(function () use ($headers, $rows): void {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, $headers);
            foreach ($rows as $row) {
                fputcsv($handle, $row);
            }
            fclose($handle);
        }, $filename, ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    private function inventoryRows(Request $request): iterable
    {
        return Item::query()
            ->with(['category:id,name', 'unit:id,name,code'])
            ->when(trim((string) $request->string('search')) !== '', fn ($query) => $query->where(function ($searchQuery) use ($request): void {
                $search = trim((string) $request->string('search'));
                $searchQuery->where('code', 'like', '%'.$search.'%')
                    ->orWhere('name', 'like', '%'.$search.'%');
            }))
            ->orderBy('code')
            ->get()
            ->map(fn ($item) => [$item->code, $item->name, $item->category?->name ?? '-', $item->unit?->code ?? '-', $item->current_stock, $item->minimum_stock, $item->is_active ? 'Active' : 'Inactive']);
    }

    private function goodsReceiptRows(Request $request): iterable
    {
        return GoodsReceipt::query()
            ->with(['supplier:id,name'])
            ->when(trim((string) $request->string('from')) !== '', fn ($query) => $query->whereDate('receipt_date', '>=', trim((string) $request->string('from'))))
            ->when(trim((string) $request->string('to')) !== '', fn ($query) => $query->whereDate('receipt_date', '<=', trim((string) $request->string('to'))))
            ->when(trim((string) $request->string('status')) !== '', fn ($query) => $query->where('status', trim((string) $request->string('status'))))
            ->latest('receipt_date')
            ->get()
            ->map(fn ($receipt) => [$receipt->receipt_number, $receipt->receipt_date->toDateString(), $receipt->supplier?->name ?? '-', $receipt->status]);
    }

    private function salesRows(Request $request): iterable
    {
        return Sale::query()
            ->when(trim((string) $request->string('from')) !== '', fn ($query) => $query->whereDate('sale_date', '>=', trim((string) $request->string('from'))))
            ->when(trim((string) $request->string('to')) !== '', fn ($query) => $query->whereDate('sale_date', '<=', trim((string) $request->string('to'))))
            ->when(trim((string) $request->string('status')) !== '', fn ($query) => $query->where('payment_status', trim((string) $request->string('status'))))
            ->when(trim((string) $request->string('payment_method')) !== '', fn ($query) => $query->where('payment_method', trim((string) $request->string('payment_method'))))
            ->latest('sale_date')
            ->get()
            ->map(fn ($sale) => [$sale->sale_number, $sale->sale_date->toDateString(), $sale->customer_name ?? '-', $sale->payment_method, $sale->payment_status, $sale->total_amount]);
    }

    private function financeRows(Request $request): iterable
    {
        return CashEntry::query()
            ->when(trim((string) $request->string('from')) !== '', fn ($query) => $query->whereDate('entry_date', '>=', trim((string) $request->string('from'))))
            ->when(trim((string) $request->string('to')) !== '', fn ($query) => $query->whereDate('entry_date', '<=', trim((string) $request->string('to'))))
            ->when(trim((string) $request->string('entry_type')) !== '', fn ($query) => $query->where('entry_type', trim((string) $request->string('entry_type'))))
            ->when(trim((string) $request->string('validation_status')) !== '', fn ($query) => $query->where('validation_status', trim((string) $request->string('validation_status'))))
            ->latest('entry_date')
            ->latest('id')
            ->get()
            ->map(fn ($entry) => [$entry->entry_number, $entry->entry_date->toDateString(), $entry->entry_type, $entry->validation_status, $entry->amount, $entry->description]);
    }
}
