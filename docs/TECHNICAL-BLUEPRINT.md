# Technical Blueprint

## 1. Stack Final

Stack yang dipakai untuk proyek ini:

- `Laravel` sebagai backend utama
- `Inertia.js` sebagai bridge server-driven SPA
- `React` sebagai layer UI
- `shadcn/ui` sebagai component system
- `Tailwind CSS` untuk styling
- `MySQL` sebagai database utama

### Kenapa Stack Ini Dipilih

1. `Laravel` menangani autentikasi, otorisasi, validasi, session, redirect, policy, dan transaksi database dengan baik.
2. `Inertia.js` membuat halaman React tetap terhubung rapat dengan Laravel tanpa perlu membangun REST API terpisah di fase awal.
3. `shadcn/ui` cocok untuk dashboard internal, tabel, form, dialog, sheet, dan pola CRUD modern.
4. Kompleksitas deployment dan integrasi lebih kecil dibanding frontend-backend terpisah.

---

## 2. Arsitektur Aplikasi

### 2.1 Pola Arsitektur

Gunakan pendekatan:

- `Monolith modular`
- `Server-driven SPA`
- `Feature-oriented modules`

Artinya:

1. Satu aplikasi Laravel menjadi pusat bisnis dan routing.
2. Halaman dirender sebagai Inertia pages berbasis React.
3. Logika bisnis ditempatkan di service atau action class, bukan di controller.
4. Struktur kode dipisahkan berdasarkan domain fitur, bukan sekadar tipe file.

### 2.2 Modul Domain

Modul utama:

1. `Auth`
2. `AccessControl`
3. `Dashboard`
4. `Users`
5. `Catalog`
6. `Suppliers`
7. `GoodsReceipts`
8. `Inventory`
9. `Sales`
10. `Finance`
11. `Reports`
12. `Audit`
13. `HR`

---

## 3. Struktur Proyek yang Disarankan

### 3.1 Backend Laravel

```text
app/
  Actions/
    Auth/
    Users/
    Catalog/
    Suppliers/
    GoodsReceipts/
    Inventory/
    Sales/
    Finance/
    HR/
  Data/
    Auth/
    Users/
    Catalog/
    Suppliers/
    GoodsReceipts/
    Inventory/
    Sales/
    Finance/
    HR/
  Enums/
  Http/
    Controllers/
      Web/
        DashboardController.php
        UserController.php
        ItemController.php
        SupplierController.php
        GoodsReceiptController.php
        SaleController.php
        CashEntryController.php
        EmployeeController.php
        AttendanceController.php
        AuditLogController.php
        ReportController.php
    Middleware/
    Requests/
      Users/
      Catalog/
      Suppliers/
      GoodsReceipts/
      Inventory/
      Sales/
      Finance/
      HR/
  Models/
  Observers/
  Policies/
  Services/
    Inventory/
    Finance/
    Reporting/
    Audit/
database/
  migrations/
  seeders/
routes/
  web.php
  auth.php
resources/
  views/
    app.blade.php
  js/
    app.tsx
    types/
    components/
    layouts/
    pages/
```

### 3.2 Frontend React + Inertia

```text
resources/js/
  app.tsx
  pages/
    auth/
    dashboard/
    users/
    catalog/
    suppliers/
    goods-receipts/
    inventory/
    sales/
    finance/
    reports/
    audit/
    hr/
  layouts/
    app-layout.tsx
    auth-layout.tsx
  components/
    app-shell/
    data-table/
    form/
    status/
    charts/
    shared/
    ui/
  lib/
    routes.ts
    permissions.ts
    formatters.ts
    filters.ts
  hooks/
  types/
```

### 3.3 Catatan shadcn/ui

Komponen `shadcn/ui` sebaiknya dipakai untuk:

1. `Button`
2. `Input`
3. `Textarea`
4. `Select`
5. `Checkbox`
6. `Switch`
7. `Dialog`
8. `Sheet`
9. `DropdownMenu`
10. `Table`
11. `Tabs`
12. `Card`
13. `Badge`
14. `Alert`
15. `Skeleton`
16. `Sonner`
17. `Pagination`
18. `Breadcrumb`
19. `Separator`

---

## 4. Paket Laravel yang Disarankan

### Wajib

1. `inertiajs/inertia-laravel`
2. `laravel/breeze` atau starter React Inertia resmi Laravel
3. `spatie/laravel-permission`

### Sangat Disarankan

1. `spatie/laravel-activitylog` untuk audit log
2. `maatwebsite/excel` untuk export Excel
3. `barryvdh/laravel-dompdf` atau pendekatan PDF lain untuk laporan PDF

### Opsional

1. `laravel/pulse` untuk observability
2. `tightenco/ziggy` untuk route helper di React

---

## 5. Model Data Inti

Tabel berikut adalah baseline implementasi.

### 5.1 Access Control

1. `users`
2. `roles`
3. `permissions`
4. `model_has_roles`
5. `model_has_permissions`
6. `role_has_permissions`

### 5.2 Master Data

1. `item_categories`
2. `item_units`
3. `suppliers`
4. `items`

### 5.3 Operasional Gudang

1. `goods_receipts`
2. `goods_receipt_items`
3. `stock_movements`

### 5.4 Penjualan dan Keuangan

1. `sales`
2. `sale_items`
3. `cash_entries`
4. `supplier_payables`
5. `customer_receivables`

### 5.5 HR

1. `employees`
2. `shifts`
3. `attendances`
4. `leave_requests`

### 5.6 Audit

1. `audit_logs`

---

## 6. Relasi Data Inti

Relasi utama:

1. `items` belongs to `item_categories`
2. `items` belongs to `item_units`
3. `items` belongs to `suppliers` sebagai supplier utama
4. `goods_receipts` belongs to `suppliers`
5. `goods_receipt_items` belongs to `goods_receipts`
6. `goods_receipt_items` belongs to `items`
7. `stock_movements` belongs to `items`
8. `sales` has many `sale_items`
9. `sale_items` belongs to `items`
10. `cash_entries` morphs to sumber transaksi bila perlu
11. `attendances` belongs to `employees`
12. `audit_logs` belongs to `users`

### Keputusan Penting

1. `items.current_stock` dipertahankan untuk query cepat.
2. Nilai stok final harus selalu berasal dari mutasi yang valid.
3. Koreksi stok wajib menyimpan alasan dan user pelaku.

---

## 7. Enum yang Perlu Dibuat

Gunakan enum PHP untuk status-status penting.

### 7.1 Inventory

1. `GoodsReceiptStatus`: `draft`, `pending_qc`, `completed`, `cancelled`
2. `QcStatus`: `pending`, `approved`, `damaged`, `returned`
3. `StockMovementType`: `inbound`, `outbound`, `adjustment`, `returned`, `damaged`

### 7.2 Sales and Finance

1. `SalePaymentStatus`: `draft`, `unpaid`, `paid`, `cancelled`
2. `CashEntryType`: `income`, `expense`
3. `ValidationStatus`: `draft`, `validated`, `rejected`

### 7.3 HR

1. `EmploymentStatus`: `active`, `inactive`
2. `AttendanceStatus`: `present`, `leave`, `sick`, `alpha`
3. `LeaveRequestStatus`: `pending`, `approved`, `rejected`

---

## 8. Backend Layering

### 8.1 Controller

Tanggung jawab controller:

1. menerima request
2. memanggil form request
3. memanggil action atau service
4. mengembalikan Inertia response atau redirect

Controller tidak boleh menyimpan logika bisnis berat.

### 8.2 Form Request

Setiap create dan update penting harus memakai Form Request terpisah.

Contoh:

1. `StoreUserRequest`
2. `UpdateUserRequest`
3. `StoreItemRequest`
4. `StoreGoodsReceiptRequest`
5. `ApproveGoodsReceiptQcRequest`
6. `StoreSaleRequest`
7. `StoreCashEntryRequest`
8. `StoreAttendanceRequest`

### 8.3 Action / Service

Gunakan action class untuk operasi tunggal.

Contoh:

1. `CreateUserAction`
2. `CreateItemAction`
3. `CreateGoodsReceiptAction`
4. `ApproveGoodsReceiptAction`
5. `AdjustStockAction`
6. `CreateSaleAction`
7. `CancelSaleAction`
8. `RecordCashEntryAction`

Gunakan service class untuk orkestrasi lintas action.

Contoh:

1. `InventoryService`
2. `FinanceService`
3. `DashboardService`
4. `ReportService`

### 8.4 Observer dan Event

Gunakan observer atau event untuk side effect ringan seperti:

1. audit log
2. notifikasi internal
3. pencatatan timestamp tertentu

Tetap hindari side effect kompleks tersembunyi di model.

---

## 9. Pola Routing

Gunakan route group berbasis middleware dan permission.

Contoh struktur:

```php
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', DashboardController::class)->name('dashboard');

    Route::resource('users', UserController::class);
    Route::resource('items', ItemController::class);
    Route::resource('suppliers', SupplierController::class);
    Route::resource('goods-receipts', GoodsReceiptController::class);
    Route::post('goods-receipts/{goodsReceipt}/approve', ApproveGoodsReceiptController::class)
        ->name('goods-receipts.approve');

    Route::resource('sales', SaleController::class);
    Route::post('sales/{sale}/cancel', CancelSaleController::class)->name('sales.cancel');

    Route::resource('cash-entries', CashEntryController::class)->only(['index', 'store']);
    Route::resource('employees', EmployeeController::class);
    Route::resource('attendances', AttendanceController::class)->only(['index', 'store', 'update']);

    Route::get('/audit-logs', AuditLogController::class)->name('audit-logs.index');
    Route::get('/reports', ReportController::class)->name('reports.index');
});
```

### Aturan Route

1. Gunakan `resource` bila memang CRUD standar.
2. Operasi spesifik seperti `approve`, `cancel`, `validate` dibuat sebagai action route terpisah.
3. Permission tetap dicek di policy atau middleware, bukan mengandalkan UI.

---

## 10. Halaman Frontend Inertia

### 10.1 Auth

1. `auth/login`
2. `auth/forgot-password`
3. `auth/reset-password`

### 10.2 Dashboard

1. `dashboard/index`

### 10.3 Users

1. `users/index`
2. `users/create`
3. `users/edit`
4. `users/show`

### 10.4 Catalog and Suppliers

1. `catalog/items/index`
2. `catalog/items/create`
3. `catalog/items/edit`
4. `suppliers/index`
5. `suppliers/create`
6. `suppliers/edit`

### 10.5 Goods Receipts and Inventory

1. `goods-receipts/index`
2. `goods-receipts/create`
3. `goods-receipts/show`
4. `inventory/stock-movements/index`
5. `inventory/adjustments/create`

### 10.6 Sales and Finance

1. `sales/index`
2. `sales/create`
3. `sales/show`
4. `finance/cash-entries/index`
5. `finance/payables/index`
6. `finance/receivables/index`

### 10.7 HR

1. `hr/employees/index`
2. `hr/employees/create`
3. `hr/attendances/index`
4. `hr/leave-requests/index`

### 10.8 Audit and Reports

1. `audit/index`
2. `reports/index`
3. `reports/inventory`
4. `reports/sales`
5. `reports/finance`
6. `reports/hr`

---

## 11. Layout Frontend

### 11.1 App Layout

Gunakan satu `AppLayout` utama berisi:

1. sidebar navigation
2. topbar
3. breadcrumb
4. user menu
5. flash message area

### 11.2 Komponen Shell

Komponen reusable:

1. `SidebarNav`
2. `Topbar`
3. `PageHeader`
4. `StatCard`
5. `StatusBadge`
6. `ConfirmDialog`
7. `FilterBar`
8. `DataTable`
9. `EmptyState`
10. `PermissionGuard`

### 11.3 Komposisi shadcn/ui

Gunakan pola berikut:

1. `Card` untuk ringkasan dashboard
2. `Table` untuk daftar data
3. `Dialog` untuk confirm destructive action
4. `Sheet` untuk detail cepat atau filter mobile
5. `Tabs` untuk section laporan
6. `Badge` untuk status seperti pembayaran dan QC
7. `Alert` untuk warning stok minimum
8. `Skeleton` untuk loading state
9. `Sonner` untuk feedback submit

---

## 12. Halaman Kritis dan Interaksi

### 12.1 Goods Receipt Create

Fitur utama:

1. pilih supplier
2. input tanggal dokumen
3. tambah banyak item
4. isi jumlah dan harga beli
5. simpan draft

### 12.2 Goods Receipt Review / QC

Fitur utama:

1. lihat daftar item
2. isi status QC per item
3. tambah catatan
4. upload bukti
5. approve hasil akhir

### 12.3 Sale Create

Fitur utama:

1. input pelanggan
2. pilih item
3. validasi stok
4. hitung subtotal dan total
5. pilih metode pembayaran
6. simpan transaksi

### 12.4 Stock Adjustment

Fitur utama:

1. pilih barang
2. input nilai koreksi
3. pilih tipe penyesuaian
4. isi alasan wajib

---

## 13. Dashboard Query Strategy

Dashboard jangan langsung men-query tabel besar secara mentah di komponen.

Gunakan `DashboardService` untuk mengembalikan:

1. total barang aktif
2. item stok minimum
3. jumlah barang masuk hari ini
4. total penjualan hari ini
5. total pemasukan dan pengeluaran periode berjalan
6. jumlah pegawai aktif
7. absensi hari ini

### Prinsip

1. Query agregasi dibuat di backend.
2. Frontend hanya menerima DTO atau array siap render.
3. Widget berat diberi filter tanggal yang jelas.

---

## 14. Authorization Strategy

Gunakan kombinasi:

1. `spatie/laravel-permission` untuk role dan permission
2. `Policies` untuk aturan per model
3. shared props Inertia untuk daftar permission user saat ini

### Permission Awal

Contoh permission awal:

1. `users.view`
2. `users.create`
3. `users.update`
4. `items.view`
5. `items.create`
6. `items.update`
7. `goods_receipts.view`
8. `goods_receipts.create`
9. `goods_receipts.approve`
10. `sales.view`
11. `sales.create`
12. `sales.cancel`
13. `finance.view`
14. `finance.validate`
15. `audit.view`
16. `reports.view`
17. `employees.view`
18. `attendances.manage`

---

## 15. Audit Strategy

Audit log minimal mencatat:

1. siapa melakukan aksi
2. modul yang disentuh
3. jenis aksi
4. referensi data
5. perubahan lama dan baru bila relevan
6. waktu dan identitas request dasar

### Event yang Wajib Dicatat di MVP

1. login
2. create user
3. update user role
4. create item
5. update item
6. create goods receipt
7. approve QC
8. stock adjustment
9. create sale
10. cancel sale
11. create cash entry

---

## 16. Validasi Bisnis Penting

### Inventory

1. barang tidak boleh dijual jika stok tidak cukup
2. barang masuk tidak boleh mengubah stok dua kali
3. approval QC hanya boleh sekali per line item final
4. koreksi stok wajib alasan

### Sales

1. sale yang `paid` tidak boleh dihapus langsung
2. pembatalan penjualan harus membuat rollback stok
3. total transaksi dihitung backend, bukan dipercaya dari frontend

### Finance

1. nominal harus positif
2. entry tervalidasi tidak bisa diubah sembarangan
3. hutang dan piutang harus punya referensi asal

### HR

1. satu absensi per karyawan per hari
2. cuti dan izin tidak boleh overlap tanpa aturan

---

## 17. Urutan Implementasi MVP

### Phase 1

1. scaffold Laravel + Inertia React
2. auth
3. role permission
4. app shell layout
5. dashboard placeholder

### Phase 2

1. user management
2. master barang
3. supplier

### Phase 3

1. goods receipts
2. stock movements
3. stock adjustment

### Phase 4

1. sales
2. cash entries
3. laporan dasar

### Phase 5

1. audit log
2. HR dasar
3. hardening permission
4. export data

---

## 18. Seed Data yang Perlu Disiapkan

Seeder awal:

1. roles
2. permissions
3. admin user
4. item categories
5. item units
6. sample suppliers

### Role Seed

1. `superadmin`
2. `owner`
3. `finance_manager`
4. `finance_staff`
5. `warehouse_manager`
6. `warehouse_admin`
7. `qc_staff`
8. `hr_manager`
9. `hr_staff`

---

## 19. Risiko Teknis yang Harus Dijaga

1. logika stok tersebar di banyak tempat akan membuat saldo tidak konsisten
2. approval dan cancel tanpa transaksi database akan menimbulkan data setengah jalan
3. permission hanya di frontend akan membuat sistem mudah bocor
4. tabel laporan tanpa indeks akan melambat saat data membesar
5. terlalu cepat membuat modul HR dan finance penuh akan memperlebar scope

### Mitigasi

1. semua perubahan stok lewat `InventoryService`
2. gunakan `DB::transaction()` untuk operasi kritis
3. pakai permission di backend
4. tambahkan index pada field pencarian dan relasi
5. fokus MVP lebih dulu

---

## 20. Keputusan Implementasi

Keputusan final untuk fase pembangunan awal:

1. gunakan `Laravel + Inertia.js + React + shadcn/ui`
2. bangun sebagai `modular monolith`
3. fokus MVP pada barang, stok, barang masuk, penjualan, keuangan dasar, laporan dasar, audit
4. tunda payroll penuh dan HR lanjutan ke fase setelah MVP stabil
