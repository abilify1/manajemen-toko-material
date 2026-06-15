# TODO

## Current Status

Done:
1. PRD + technical blueprint tersedia.
2. Stack Laravel + Inertia + React + shadcn/ui sudah jalan di `material-store/`.
3. SQLite aktif, migration MVP berhasil.
4. Seeder role/permission + master kategori/satuan tersedia.
5. Modul yang sudah hidup:
   - Catalog / Items
   - Suppliers
   - Goods Receipts
   - Stock Movements

---

## Phase 1 — Authorization Hardening (CURRENT SPRINT)

### Objective
Role/permission tidak hanya tersimpan, tapi benar-benar membatasi akses backend + UI.

### Scope
- `ItemController`
- `SupplierController`
- `GoodsReceiptController`
- `StockMovementController`
- Sidebar visibility by permission

### Permission Mapping (Minimum)
- `items.view`, `items.create`, `items.update`
- `suppliers.view`, `suppliers.create`, `suppliers.update`
- `goods_receipts.view`, `goods_receipts.create`, `goods_receipts.approve`
- `inventory.view`

### Checklist
- [x] Protect route/actions with permission checks (`can:*`).
- [x] Keep existing `auth` + `verified` middleware.
- [x] Share user permissions to Inertia props.
- [x] Hide sidebar menu items based on permission.
- [x] Add feature tests for authorization guards.

### Acceptance Criteria
- Unauthorized user gets `403` for protected endpoints.
- Authorized user can access endpoint (or continues to validation layer when payload invalid).
- Sidebar only shows permitted menu entries.
- Authorization tests pass.

---

## Phase 2 — Sales Module (HIGH PRIORITY)

### Objective
Penjualan end-to-end dengan pengurangan stok otomatis via service.

### Deliverables
1. Model: `Sale`, `SaleItem`
2. Request: `StoreSaleRequest`, `CancelSaleRequest` (opsional)
3. Service: `SalesService`
4. Logic:
   - validasi stok cukup
   - simpan sale + sale items
   - kurangi stok
   - catat `stock_movements`
   - status `draft`, `unpaid`, `paid`, `cancelled`
5. Controller: `SaleController`
6. Pages:
   - `sales/index`
   - `sales/create`
   - `sales/show`
7. Sidebar menu

### Acceptance Criteria
- Semua perubahan stok akibat sale hanya lewat service + transaction.
- Sale create/cancel menjaga konsistensi stok.
- Minimal feature test create sale + stock movement creation tersedia.

---

## Phase 3 — Finance Module (HIGH PRIORITY)

### Objective
Pencatatan kas masuk/keluar dasar.

### Deliverables
1. Model: `CashEntry`
2. Request: `StoreCashEntryRequest`, `ValidateCashEntryRequest`
3. Controller: `CashEntryController`
4. Pages:
   - `finance/cash-entries/index`
   - `finance/cash-entries/create`
5. Filters: tanggal, tipe, status validasi

### Acceptance Criteria
- Kas masuk/keluar tercatat dengan validasi input kuat.
- Filtering berfungsi di halaman index.

---

## Phase 4 — Dashboard Real Data (MEDIUM)

### Deliverables
1. `DashboardController`
2. `DashboardService`
3. Metrics:
   - total item aktif
   - total supplier aktif
   - stok minimum
   - goods receipt pending
   - total stock movement terbaru
   - total sales hari ini
   - total cash entries hari ini

### Acceptance Criteria
- Dashboard tidak lagi placeholder.
- Angka konsisten dengan data DB.

---

## Phase 5 — Audit Logging (MEDIUM)

### Deliverables
1. Pilih pendekatan: manual service logging atau observer/package.
2. Catat event minimum:
   - create/update item
   - create/update supplier
   - create/approve goods receipt
   - create/cancel sale
   - create cash entry
3. Halaman `audit/index`

### Acceptance Criteria
- Semua event minimum tercatat dengan actor + timestamp + context.

---

## Phase 6 — Seed Data Improvement (MEDIUM)

### Deliverables
1. `SupplierSeeder`
2. sample `ItemSeeder`
3. optional `GoodsReceiptSeeder`
4. optional `SaleSeeder`

### Acceptance Criteria
- Environment fresh install bisa didemokan tanpa input manual panjang.

---

## Phase 7 — UI Refinement (LOWER)

### Deliverables
1. Reusable table component
2. Reusable filter bar
3. Reusable empty state
4. Consistent status badges (payment/qc/active)
5. Loading states + skeleton

---

## Phase 8 — Reports (LOWER)

### Deliverables
1. Inventory report
2. Goods receipts report
3. Sales report
4. Finance report
5. Export PDF/Excel

---

## Phase 9 — HR Basic UI (LOWER)

### Deliverables
1. `hr/employees/index`
2. `hr/employees/create`
3. `hr/attendances/index`
4. `hr/leave-requests/index`

---

## Technical Cleanup (Parallel Track)

### Deliverables
1. PHP enums:
   - `GoodsReceiptStatus`
   - `QcStatus`
   - `StockMovementType`
   - `SalePaymentStatus`
   - `CashEntryType`
2. Enum casts in models
3. Move document-number generator to dedicated service
4. Feature tests:
   - create item
   - create supplier
   - create goods receipt
   - approve goods receipt
   - create sale
5. Stock consistency tests

---

## Recommended Execution Order

1. Authorization hardening (Phase 1)
2. Sales module (Phase 2)
3. Finance module (Phase 3)
4. Dashboard real data (Phase 4)
5. Audit logging (Phase 5)
6. Reports (Phase 8)
7. HR UI (Phase 9)
8. Cleanup + test hardening (Parallel Track)

---

## Engineering Notes

1. Ikuti pola `Goods Receipts`/`Stock Movements`: semua mutasi stok lewat service.
2. Jangan ubah `current_stock` langsung dari controller.
3. Untuk aksi kritis gunakan `DB::transaction()`.
4. Setelah `Sales` siap, nilai dashboard/report meningkat signifikan.
