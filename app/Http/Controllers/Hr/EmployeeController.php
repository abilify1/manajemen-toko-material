<?php

namespace App\Http\Controllers\Hr;

use App\Http\Controllers\Controller;
use App\Http\Requests\HR\StoreEmployeeRequest;
use App\Models\Employee;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeController extends Controller
{
    private array $positions = [
        'Kepala Toko',
        'Wakil Kepala Toko',
        'Supervisor',
        'Kasir',
        'Gudang',
        'Sales',
        'Staff Administrasi',
        'Staff Keuangan',
        'Staff SDM',
        'Staff Pemasaran',
        'Satpam',
        'Driver',
        'OB',
    ];

    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));
        $employees = Employee::query()
            ->when($search !== '', fn ($query) => $query->where('name', 'like', "%{$search}%")->orWhere('employee_code', 'like', "%{$search}%"))
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('hr/employees/index', compact('employees', 'search'));
    }

    public function create(): Response
    {
        return Inertia::render('hr/employees/create', [
            'positions' => $this->positions,
        ]);
    }

    public function store(StoreEmployeeRequest $request): RedirectResponse
    {
        Employee::create($request->validated());

        return redirect()->route('hr.employees.index');
    }

    public function edit(Employee $employee): Response
    {
        return Inertia::render('hr/employees/edit', [
            'employee' => $employee,
            'positions' => $this->positions,
        ]);
    }

    public function update(StoreEmployeeRequest $request, Employee $employee): RedirectResponse
    {
        $employee->update($request->validated());

        return redirect()->route('hr.employees.index');
    }
}
