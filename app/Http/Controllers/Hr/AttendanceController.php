<?php

namespace App\Http\Controllers\Hr;

use App\Http\Controllers\Controller;
use App\Http\Requests\HR\StoreAttendanceRequest;
use App\Models\Attendance;
use App\Models\Employee;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AttendanceController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));
        $attendances = Attendance::query()
            ->with('employee:id,name,employee_code')
            ->when($search !== '', fn ($query) => $query->whereHas('employee', fn ($q) => $q->where('name', 'like', "%{$search}%")))
            ->latest('attendance_date')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('hr/attendances/index', compact('attendances'));
    }

    public function create(): Response
    {
        return Inertia::render('hr/attendances/create', [
            'employees' => Employee::query()->where('employment_status', 'active')->orderBy('name')->get(['id', 'name', 'employee_code']),
        ]);
    }

    public function store(StoreAttendanceRequest $request): RedirectResponse
    {
        Attendance::create(array_merge($request->validated(), [
            'created_by' => $request->user()->id,
        ]));

        return redirect()->route('hr.attendances.index');
    }
}
