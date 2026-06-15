<?php

namespace App\Http\Controllers;

use App\Enums\ValidationStatus;
use App\Http\Requests\Finance\StoreCashEntryRequest;
use App\Http\Requests\Finance\ValidateCashEntryRequest;
use App\Models\CashEntry;
use App\Services\AuditLogService;
use App\Services\DocumentNumberService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class CashEntryController extends Controller
{
    public function __construct(
        private readonly AuditLogService $auditLogService,
        private readonly DocumentNumberService $documentNumberService,
    ) {}
    public function index(Request $request): Response
    {
        $filters = [
            'date' => trim((string) $request->string('date')),
            'from' => trim((string) $request->string('from')),
            'to' => trim((string) $request->string('to')),
            'entry_type' => trim((string) $request->string('entry_type')),
            'validation_status' => trim((string) $request->string('validation_status')),
        ];

        $cashEntries = CashEntry::query()
            ->with(['creator:id,name', 'validator:id,name'])
            ->when($filters['date'] !== '', fn ($query) => $query->whereDate('entry_date', $filters['date']))
            ->when($filters['date'] === '' && $filters['from'] !== '', fn ($query) => $query->whereDate('entry_date', '>=', $filters['from']))
            ->when($filters['date'] === '' && $filters['to'] !== '', fn ($query) => $query->whereDate('entry_date', '<=', $filters['to']))
            ->when($filters['entry_type'] !== '', fn ($query) => $query->where('entry_type', $filters['entry_type']))
            ->when($filters['validation_status'] !== '', fn ($query) => $query->where('validation_status', $filters['validation_status']))
            ->latest('entry_date')
            ->latest('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('finance/cash-entries/index', [
            'cashEntries' => $cashEntries,
            'filters' => $filters,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('finance/cash-entries/create');
    }

    public function store(StoreCashEntryRequest $request): RedirectResponse
    {
        $payload = $request->validated();

        DB::transaction(function () use ($payload, $request): void {
            $cashEntry = CashEntry::create([
                'entry_number' => $this->nextEntryNumber(),
                'entry_date' => $payload['entry_date'],
                'entry_type' => $payload['entry_type'],
                'reference_type' => $payload['reference_type'] ?? null,
                'reference_id' => $payload['reference_id'] ?? null,
                'amount' => $payload['amount'],
                'description' => $payload['description'],
                'validation_status' => ValidationStatus::Draft,
                'created_by' => $request->user()->id,
            ]);

            $this->auditLogService->fromRequest($request, 'finance', 'cash_entry.create', $request->user(), $cashEntry, ['description' => 'Cash entry created'], [], ['entry_number' => $cashEntry->entry_number, 'amount' => $cashEntry->amount]);
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Cash entry created successfully.']);

        return redirect()->route('finance.index');
    }

    public function show(CashEntry $cashEntry): Response
    {
        $cashEntry->load(['creator:id,name', 'validator:id,name']);

        return Inertia::render('finance/cash-entries/show', [
            'cashEntry' => $cashEntry,
        ]);
    }

    public function validateEntry(ValidateCashEntryRequest $request, CashEntry $cashEntry): RedirectResponse
    {
        $payload = $request->validated();

        if ($cashEntry->validation_status !== ValidationStatus::Draft && $cashEntry->validation_status->value !== $payload['validation_status']) {
            abort(422, 'Cash entry has already been validated.');
        }

        DB::transaction(function () use ($cashEntry, $payload, $request): void {
            $cashEntry->update([
                'validation_status' => $payload['validation_status'],
                'validated_by' => $request->user()->id,
                'validated_at' => now(),
            ]);
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Cash entry validation updated.']);

        return redirect()->route('finance.index');
    }

    private function nextEntryNumber(): string
    {
        return $this->documentNumberService->nextEntryNumber();
    }
}
