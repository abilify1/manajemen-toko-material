<?php

namespace App\Http\Controllers\Hr;

use App\Http\Controllers\Controller;
use App\Http\Requests\HR\StoreLeaveRequestRequest;
use App\Models\Employee;
use App\Models\LeaveRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LeaveRequestController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));

        $leaveRequests = LeaveRequest::query()
            ->with('employee:id,name,employee_code')
            ->when($search !== '', fn ($query) => $query->whereHas('employee', fn ($q) => $q->where('name', 'like', "%{$search}%")))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('hr/leave-requests/index', compact('leaveRequests', 'search'));
    }

    public function create(): Response
    {
        return Inertia::render('hr/leave-requests/create', [
            'employees' => Employee::query()->where('employment_status', 'active')->orderBy('name')->get(['id', 'name', 'employee_code']),
        ]);
    }

    public function store(StoreLeaveRequestRequest $request): RedirectResponse
    {
        LeaveRequest::create(array_merge($request->validated(), [
            'status' => 'pending',
            'created_by' => $request->user()->id,
        ]));

        return redirect()->route('hr.leave-requests.index');
    }

    public function approve(Request $request, LeaveRequest $leaveRequest): RedirectResponse
    {
        $request->validate(['status' => 'required|in:approved,rejected']);

        $leaveRequest->update([
            'status' => $request->input('status'),
            'reviewed_by' => $request->user()->id,
            'reviewed_at' => now(),
        ]);

        return redirect()->route('hr.leave-requests.index');
    }
}
