<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AuditController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = [
            'action' => trim((string) $request->string('action')),
            'event' => trim((string) $request->string('event')),
            'date' => trim((string) $request->string('date')),
        ];

        $logs = AuditLog::query()
            ->with(['actor:id,name'])
            ->when($filters['action'] !== '', fn ($query) => $query->where('action', 'like', "%{$filters['action']}%"))
            ->when($filters['event'] !== '', fn ($query) => $query->where('module', 'like', "%{$filters['event']}%"))
            ->when($filters['date'] !== '', fn ($query) => $query->whereDate('created_at', $filters['date']))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('audit/index', [
            'filters' => $filters,
            'logs' => $logs,
        ]);
    }
}
