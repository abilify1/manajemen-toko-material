<?php

namespace App\Http\Controllers;

use App\Http\Requests\Suppliers\StoreSupplierRequest;
use App\Http\Requests\Suppliers\UpdateSupplierRequest;
use App\Models\Supplier;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SupplierController extends Controller
{
    public function __construct(private readonly AuditLogService $auditLogService) {}

    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));

        $suppliers = Supplier::query()
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($searchQuery) use ($search): void {
                    $searchQuery->where('name', 'like', "%{$search}%")
                        ->orWhere('code', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('suppliers/index', [
            'filters' => ['search' => $search],
            'suppliers' => $suppliers,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('suppliers/create');
    }

    public function store(StoreSupplierRequest $request): RedirectResponse
    {
        $supplier = Supplier::create($request->validated());
        $this->auditLogService->fromRequest($request, 'suppliers', 'supplier.create', $request->user(), $supplier, ['description' => 'Supplier created'], [], ['name' => $supplier->name, 'code' => $supplier->code]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Supplier created successfully.']);

        return redirect()->route('suppliers.index');
    }

    public function edit(Supplier $supplier): Response
    {
        return Inertia::render('suppliers/edit', [
            'supplier' => $supplier,
        ]);
    }

    public function update(UpdateSupplierRequest $request, Supplier $supplier): RedirectResponse
    {
        $oldValues = $supplier->only(['name', 'code', 'email', 'phone', 'is_active']);
        $supplier->update($request->validated());
        $this->auditLogService->fromRequest($request, 'suppliers', 'supplier.update', $request->user(), $supplier, ['description' => 'Supplier updated'], $oldValues, $supplier->fresh()->only(['name', 'code', 'email', 'phone', 'is_active']));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Supplier updated successfully.']);

        return redirect()->route('suppliers.index');
    }
}
