<?php

use App\Http\Controllers\ItemController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GoodsReceiptController;
use App\Http\Controllers\SaleController;
use App\Http\Controllers\ReportsController;
use App\Http\Controllers\StockMovementController;
use App\Http\Controllers\SupplierController;
use App\Http\Controllers\CashEntryController;
use App\Http\Controllers\AuditController;
use App\Http\Controllers\PayableController;
use App\Http\Controllers\PurchaseOrderController;
use App\Http\Controllers\ReceivableController;
use App\Http\Controllers\Hr\AttendanceController;
use App\Http\Controllers\Hr\EmployeeController;
use App\Http\Controllers\Hr\LeaveRequestController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('items', [ItemController::class, 'index'])
        ->middleware('can:items.view')
        ->name('items.index');
    Route::get('items/create', [ItemController::class, 'create'])
        ->middleware('can:items.create')
        ->name('items.create');
    Route::post('items', [ItemController::class, 'store'])
        ->middleware('can:items.create')
        ->name('items.store');
    Route::get('items/{item}/edit', [ItemController::class, 'edit'])
        ->middleware('can:items.update')
        ->name('items.edit');
    Route::put('items/{item}', [ItemController::class, 'update'])
        ->middleware('can:items.update')
        ->name('items.update');

    Route::get('suppliers', [SupplierController::class, 'index'])
        ->middleware('can:suppliers.view')
        ->name('suppliers.index');
    Route::get('suppliers/create', [SupplierController::class, 'create'])
        ->middleware('can:suppliers.create')
        ->name('suppliers.create');
    Route::post('suppliers', [SupplierController::class, 'store'])
        ->middleware('can:suppliers.create')
        ->name('suppliers.store');
    Route::get('suppliers/{supplier}/edit', [SupplierController::class, 'edit'])
        ->middleware('can:suppliers.update')
        ->name('suppliers.edit');
    Route::put('suppliers/{supplier}', [SupplierController::class, 'update'])
        ->middleware('can:suppliers.update')
        ->name('suppliers.update');

    Route::get('goods-receipts', [GoodsReceiptController::class, 'index'])
        ->middleware('can:goods_receipts.view')
        ->name('goods-receipts.index');
    Route::get('goods-receipts/create', [GoodsReceiptController::class, 'create'])
        ->middleware('can:goods_receipts.create')
        ->name('goods-receipts.create');
    Route::post('goods-receipts', [GoodsReceiptController::class, 'store'])
        ->middleware('can:goods_receipts.create')
        ->name('goods-receipts.store');
    Route::get('goods-receipts/{goodsReceipt}', [GoodsReceiptController::class, 'show'])
        ->middleware('can:goods_receipts.view')
        ->name('goods-receipts.show');
    Route::post('goods-receipts/{goodsReceipt}/approve', [GoodsReceiptController::class, 'approve'])
        ->middleware('can:goods_receipts.approve')
        ->name('goods-receipts.approve');
    Route::post('goods-receipts/{goodsReceipt}/reject', [GoodsReceiptController::class, 'reject'])
        ->middleware('can:goods_receipts.approve')
        ->name('goods-receipts.reject');

    Route::get('purchase-orders', [PurchaseOrderController::class, 'index'])
        ->middleware('can:purchase_orders.view')
        ->name('purchase-orders.index');
    Route::get('purchase-orders/create', [PurchaseOrderController::class, 'create'])
        ->middleware('can:purchase_orders.create')
        ->name('purchase-orders.create');
    Route::post('purchase-orders', [PurchaseOrderController::class, 'store'])
        ->middleware('can:purchase_orders.create')
        ->name('purchase-orders.store');
    Route::get('purchase-orders/{purchaseOrder}', [PurchaseOrderController::class, 'show'])
        ->middleware('can:purchase_orders.view')
        ->name('purchase-orders.show');
    Route::post('purchase-orders/{purchaseOrder}/approve', [PurchaseOrderController::class, 'approve'])
        ->middleware('can:purchase_orders.approve')
        ->name('purchase-orders.approve');

    Route::get('sales', [SaleController::class, 'index'])
        ->middleware('can:sales.view')
        ->name('sales.index');
    Route::get('sales/create', [SaleController::class, 'create'])
        ->middleware('can:sales.create')
        ->name('sales.create');
    Route::post('sales', [SaleController::class, 'store'])
        ->middleware('can:sales.create')
        ->name('sales.store');
    Route::get('sales/{sale}', [SaleController::class, 'show'])
        ->middleware('can:sales.view')
        ->name('sales.show');
    Route::post('sales/{sale}/cancel', [SaleController::class, 'cancel'])
        ->middleware('can:sales.cancel')
        ->name('sales.cancel');

    Route::get('finance', [CashEntryController::class, 'index'])
        ->middleware('can:finance.view')
        ->name('finance.index');
    Route::get('finance/create', [CashEntryController::class, 'create'])
        ->middleware('can:finance.create')
        ->name('finance.create');
    Route::post('finance', [CashEntryController::class, 'store'])
        ->middleware('can:finance.create')
        ->name('finance.store');
    Route::get('finance/payables', [PayableController::class, 'index'])
        ->middleware('can:finance.view')
        ->name('finance.payables');
    Route::get('finance/receivables', [ReceivableController::class, 'index'])
        ->middleware('can:finance.view')
        ->name('finance.receivables');
    Route::get('finance/{cashEntry}', [CashEntryController::class, 'show'])
        ->middleware('can:finance.view')
        ->name('finance.show');
    Route::patch('finance/{cashEntry}/validate', [CashEntryController::class, 'validateEntry'])
        ->middleware('can:finance.validate')
        ->name('finance.validate');

    Route::get('stock-movements', [StockMovementController::class, 'index'])
        ->middleware('can:inventory.view')
        ->name('stock-movements.index');

    Route::get('audit', [AuditController::class, 'index'])
        ->middleware('can:audit.view')
        ->name('audit.index');

    Route::prefix('hr')->name('hr.')->group(function () {
        Route::get('employees', [EmployeeController::class, 'index'])->middleware('can:employees.view')->name('employees.index');
        Route::get('employees/create', [EmployeeController::class, 'create'])->middleware('can:employees.manage')->name('employees.create');
        Route::post('employees', [EmployeeController::class, 'store'])->middleware('can:employees.manage')->name('employees.store');
        Route::get('employees/{employee}/edit', [EmployeeController::class, 'edit'])->middleware('can:employees.manage')->name('employees.edit');
        Route::put('employees/{employee}', [EmployeeController::class, 'update'])->middleware('can:employees.manage')->name('employees.update');
        Route::get('attendances', [AttendanceController::class, 'index'])->middleware('can:attendances.manage')->name('attendances.index');
        Route::get('attendances/create', [AttendanceController::class, 'create'])->middleware('can:attendances.manage')->name('attendances.create');
        Route::post('attendances', [AttendanceController::class, 'store'])->middleware('can:attendances.manage')->name('attendances.store');
        Route::get('leave-requests', [LeaveRequestController::class, 'index'])->middleware('can:employees.view')->name('leave-requests.index');
        Route::get('leave-requests/create', [LeaveRequestController::class, 'create'])->middleware('can:employees.manage')->name('leave-requests.create');
        Route::post('leave-requests', [LeaveRequestController::class, 'store'])->middleware('can:employees.manage')->name('leave-requests.store');
        Route::post('leave-requests/{leaveRequest}/approve', [LeaveRequestController::class, 'approve'])->middleware('can:employees.manage')->name('leave-requests.approve');
    });

    Route::prefix('reports')->middleware('can:reports.view')->name('reports.')->group(function () {
        Route::get('inventory', [ReportsController::class, 'inventory'])->name('inventory');
        Route::get('inventory/export', [ReportsController::class, 'exportInventory'])->name('inventory.export');
        Route::get('goods-receipts', [ReportsController::class, 'goodsReceipts'])->name('goods-receipts');
        Route::get('goods-receipts/export', [ReportsController::class, 'exportGoodsReceipts'])->name('goods-receipts.export');
        Route::get('sales', [ReportsController::class, 'sales'])->name('sales');
        Route::get('sales/export', [ReportsController::class, 'exportSales'])->name('sales.export');
        Route::get('finance', [ReportsController::class, 'finance'])->name('finance');
        Route::get('finance/export', [ReportsController::class, 'exportFinance'])->name('finance.export');
    });
});

require __DIR__.'/settings.php';
