# Database Schema and Migration Plan

## 1. Target MVP

Schema ini fokus untuk MVP:

1. autentikasi dan role permission
2. user management
3. master barang
4. supplier
5. barang masuk
6. stok dan mutasi stok
7. penjualan
8. keuangan dasar
9. audit log
10. HR dasar

Database yang diasumsikan: `MySQL 8+`

---

## 2. Konvensi Umum

### 2.1 Naming

1. pakai nama tabel bentuk jamak: `users`, `items`, `sales`
2. primary key standar: `id`
3. foreign key: `{table_singular}_id`
4. timestamps standar: `created_at`, `updated_at`
5. soft delete dipakai hanya jika benar-benar diperlukan

### 2.2 Tipe Data

1. `id()` atau `bigIncrements()` untuk PK
2. `foreignId()` untuk FK
3. `string()` untuk kode dan nama pendek
4. `text()` untuk catatan panjang
5. `decimal(15,2)` untuk nominal uang
6. `integer()` untuk jumlah stok
7. `date()` untuk tanggal
8. `dateTime()` atau `timestamp()` untuk event time
9. `json()` untuk snapshot perubahan audit

### 2.3 Aturan Teknis

1. semua nominal dihitung backend
2. semua mutasi stok dicatat di tabel mutasi
3. data referensi penting diberi unique index
4. field status sebaiknya dipetakan ke PHP enum

---

## 3. Tabel Inti MVP

## 3.1 users

Fungsi: akun login sistem.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| name | string(150) | nama user |
| email | string(150) | unique |
| email_verified_at | timestamp nullable | opsional |
| password | string(255) | hash password |
| is_active | boolean | default true |
| last_login_at | timestamp nullable | login terakhir |
| remember_token | string nullable | default Laravel |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique `email`
2. index `is_active`

---

## 3.2 roles, permissions, role_has_permissions, model_has_roles, model_has_permissions

Fungsi: manajemen role dan permission via `spatie/laravel-permission`.

Catatan:

1. gunakan migration bawaan package
2. role awal:
   - `superadmin`
   - `owner`
   - `finance_manager`
   - `finance_staff`
   - `warehouse_manager`
   - `warehouse_admin`
   - `qc_staff`
   - `hr_manager`
   - `hr_staff`

---

## 3.3 item_categories

Fungsi: kategori barang.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| name | string(100) | unique |
| slug | string(120) | unique |
| description | text nullable |  |
| is_active | boolean | default true |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique `name`
2. unique `slug`
3. index `is_active`

---

## 3.4 item_units

Fungsi: satuan barang.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| name | string(50) | contoh: Sak, Kg, Batang |
| code | string(20) | unique |
| is_active | boolean | default true |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique `code`
2. unique `name`

---

## 3.5 suppliers

Fungsi: master supplier.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| code | string(30) | unique |
| name | string(150) |  |
| phone | string(30) nullable |  |
| email | string(150) nullable |  |
| address | text nullable |  |
| supplied_item_notes | text nullable | deskripsi barang supplier |
| is_active | boolean | default true |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique `code`
2. index `name`
3. index `is_active`

---

## 3.6 items

Fungsi: master barang.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| code | string(50) | unique |
| name | string(180) |  |
| item_category_id | foreignId | FK ke `item_categories` |
| item_unit_id | foreignId | FK ke `item_units` |
| primary_supplier_id | foreignId nullable | FK ke `suppliers` |
| default_purchase_price | decimal(15,2) | default 0 |
| default_sale_price | decimal(15,2) | default 0 |
| minimum_stock | integer | default 0 |
| current_stock | integer | default 0 |
| requires_qc | boolean | default true |
| is_active | boolean | default true |
| notes | text nullable |  |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique `code`
2. index `name`
3. index `is_active`
4. index `current_stock`
5. index `minimum_stock`
6. index `item_category_id`
7. index `primary_supplier_id`

---

## 3.7 goods_receipts

Fungsi: dokumen barang masuk dari supplier.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| receipt_number | string(50) | unique |
| receipt_date | date |  |
| supplier_id | foreignId | FK ke `suppliers` |
| status | string(30) | `draft`, `pending_qc`, `completed`, `cancelled` |
| notes | text nullable |  |
| created_by | foreignId | FK ke `users` |
| approved_by | foreignId nullable | FK ke `users` |
| approved_at | timestamp nullable |  |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique `receipt_number`
2. index `receipt_date`
3. index `supplier_id`
4. index `status`
5. index `created_by`

---

## 3.8 goods_receipt_items

Fungsi: detail barang per dokumen masuk.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| goods_receipt_id | foreignId | FK ke `goods_receipts` |
| item_id | foreignId | FK ke `items` |
| quantity | integer | harus > 0 |
| received_quantity | integer | default quantity, untuk future use |
| approved_quantity | integer nullable | qty layak masuk stok |
| purchase_price | decimal(15,2) |  |
| line_total | decimal(15,2) | hasil qty x price |
| qc_status | string(30) | `pending`, `approved`, `damaged`, `returned` |
| qc_notes | text nullable |  |
| qc_checked_by | foreignId nullable | FK ke `users` |
| qc_checked_at | timestamp nullable |  |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. index `goods_receipt_id`
2. index `item_id`
3. index `qc_status`
4. index `qc_checked_by`

---

## 3.9 stock_movements

Fungsi: kartu stok dan audit mutasi stok.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| item_id | foreignId | FK ke `items` |
| movement_type | string(30) | `inbound`, `outbound`, `adjustment`, `returned`, `damaged` |
| source_type | string(100) | contoh: `goods_receipt_item`, `sale_item`, `manual_adjustment` |
| source_id | unsignedBigInteger nullable | referensi asal |
| quantity | integer | nilai perubahan, bisa positif/negatif sesuai aturan implementasi |
| balance_before | integer | stok sebelum |
| balance_after | integer | stok sesudah |
| happened_at | timestamp | waktu mutasi |
| notes | text nullable | alasan / catatan |
| created_by | foreignId | FK ke `users` |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. index `item_id`
2. index `movement_type`
3. index `source_type`
4. index `source_id`
5. index `happened_at`
6. index `created_by`

**Catatan Implementasi**

1. semua perubahan stok wajib melewati service tunggal
2. `items.current_stock` harus sinkron dengan `balance_after` mutasi terakhir

---

## 3.10 sales

Fungsi: header transaksi penjualan.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| sale_number | string(50) | unique |
| sale_date | date |  |
| customer_name | string(180) nullable |  |
| subtotal_amount | decimal(15,2) |  |
| discount_amount | decimal(15,2) | default 0 |
| total_amount | decimal(15,2) |  |
| payment_method | string(30) | `cash`, `transfer`, dll |
| payment_status | string(30) | `draft`, `unpaid`, `paid`, `cancelled` |
| notes | text nullable |  |
| created_by | foreignId | FK ke `users` |
| approved_by | foreignId nullable | FK ke `users` |
| approved_at | timestamp nullable |  |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique `sale_number`
2. index `sale_date`
3. index `payment_status`
4. index `payment_method`
5. index `created_by`

---

## 3.11 sale_items

Fungsi: detail item penjualan.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| sale_id | foreignId | FK ke `sales` |
| item_id | foreignId | FK ke `items` |
| quantity | integer | harus > 0 |
| unit_price | decimal(15,2) |  |
| discount_amount | decimal(15,2) | default 0 |
| subtotal_amount | decimal(15,2) |  |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. index `sale_id`
2. index `item_id`

---

## 3.12 cash_entries

Fungsi: pencatatan kas masuk dan keluar.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| entry_number | string(50) | unique |
| entry_date | date |  |
| entry_type | string(20) | `income`, `expense` |
| reference_type | string(100) nullable | sumber transaksi |
| reference_id | unsignedBigInteger nullable | id sumber |
| amount | decimal(15,2) | harus > 0 |
| description | text |  |
| validation_status | string(20) | `draft`, `validated`, `rejected` |
| created_by | foreignId | FK ke `users` |
| validated_by | foreignId nullable | FK ke `users` |
| validated_at | timestamp nullable |  |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique `entry_number`
2. index `entry_date`
3. index `entry_type`
4. index `validation_status`
5. index `created_by`

---

## 3.13 supplier_payables

Fungsi: hutang supplier dasar.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| supplier_id | foreignId | FK ke `suppliers` |
| goods_receipt_id | foreignId nullable | FK ke `goods_receipts` |
| amount | decimal(15,2) | nominal hutang |
| paid_amount | decimal(15,2) | default 0 |
| due_date | date nullable |  |
| status | string(20) | `open`, `partial`, `paid`, `cancelled` |
| notes | text nullable |  |
| created_by | foreignId | FK ke `users` |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. index `supplier_id`
2. index `goods_receipt_id`
3. index `status`
4. index `due_date`

---

## 3.14 customer_receivables

Fungsi: piutang pelanggan dasar.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| sale_id | foreignId | FK ke `sales` |
| customer_name | string(180) |  |
| amount | decimal(15,2) | nominal piutang |
| paid_amount | decimal(15,2) | default 0 |
| due_date | date nullable |  |
| status | string(20) | `open`, `partial`, `paid`, `cancelled` |
| notes | text nullable |  |
| created_by | foreignId | FK ke `users` |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. index `sale_id`
2. index `customer_name`
3. index `status`
4. index `due_date`

---

## 3.15 employees

Fungsi: data karyawan.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| employee_code | string(30) | unique |
| name | string(150) |  |
| position | string(100) |  |
| phone | string(30) nullable |  |
| address | text nullable |  |
| hire_date | date nullable |  |
| employment_status | string(20) | `active`, `inactive` |
| notes | text nullable |  |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique `employee_code`
2. index `name`
3. index `employment_status`

---

## 3.16 shifts

Fungsi: master shift sederhana.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| name | string(100) |  |
| start_time | time |  |
| end_time | time |  |
| created_at | timestamp |  |
| updated_at | timestamp |  |

---

## 3.17 attendances

Fungsi: absensi harian.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| employee_id | foreignId | FK ke `employees` |
| shift_id | foreignId nullable | FK ke `shifts` |
| attendance_date | date |  |
| status | string(20) | `present`, `leave`, `sick`, `alpha` |
| check_in_time | time nullable |  |
| check_out_time | time nullable |  |
| notes | text nullable |  |
| created_by | foreignId | FK ke `users` |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. unique composite `employee_id`, `attendance_date`
2. index `attendance_date`
3. index `status`
4. index `shift_id`

---

## 3.18 leave_requests

Fungsi: izin dan cuti dasar.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| employee_id | foreignId | FK ke `employees` |
| request_type | string(20) | `leave`, `permit`, `sick` |
| start_date | date |  |
| end_date | date |  |
| reason | text |  |
| status | string(20) | `pending`, `approved`, `rejected` |
| reviewed_by | foreignId nullable | FK ke `users` |
| reviewed_at | timestamp nullable |  |
| created_by | foreignId | FK ke `users` |
| created_at | timestamp |  |
| updated_at | timestamp |  |

**Indexes**

1. index `employee_id`
2. index `request_type`
3. index `status`
4. index `start_date`
5. index `end_date`

---

## 3.19 audit_logs

Fungsi: jejak audit utama sistem.

| Column | Type | Notes |
| --- | --- | --- |
| id | bigint unsigned | PK |
| user_id | foreignId nullable | FK ke `users` |
| module | string(60) | contoh: `sales`, `inventory` |
| action | string(60) | contoh: `create`, `approve`, `cancel` |
| reference_type | string(120) nullable | model sumber |
| reference_id | unsignedBigInteger nullable | id referensi |
| description | text nullable | ringkasan aksi |
| old_values | json nullable | snapshot lama |
| new_values | json nullable | snapshot baru |
| ip_address | string(45) nullable | IPv4 / IPv6 |
| user_agent | text nullable | browser/device |
| created_at | timestamp |  |
| updated_at | timestamp nullable | opsional |

**Indexes**

1. index `user_id`
2. index `module`
3. index `action`
4. index `reference_type`
5. index `reference_id`
6. index `created_at`

---

## 4. Relasi Kritis dan Aturan Integritas

### 4.1 Barang dan Stok

1. `items.current_stock` tidak boleh diubah manual dari controller.
2. setiap perubahan stok wajib membuat baris di `stock_movements`.
3. `stock_movements.balance_before` dan `balance_after` wajib terisi.

### 4.2 Barang Masuk

1. satu `goods_receipts` memiliki banyak `goods_receipt_items`
2. item yang disetujui QC dapat menghasilkan mutasi stok `inbound`
3. item yang `damaged` atau `returned` tidak menambah stok jual

### 4.3 Penjualan

1. satu `sales` memiliki banyak `sale_items`
2. sale final menghasilkan mutasi stok `outbound`
3. pembatalan sale harus rollback stok lewat mutasi stok juga

### 4.4 Kas

1. `cash_entries` dapat berdiri sendiri atau mereferensikan `sales` atau `goods_receipts`
2. nominal kas tervalidasi tidak boleh diubah sembarangan

---

## 5. Urutan Migration

Urutan ini aman untuk dependency foreign key.

### Phase A: Fondasi Laravel

1. `create_users_table`
2. migration package `spatie/laravel-permission`

### Phase B: Master Data

3. `create_item_categories_table`
4. `create_item_units_table`
5. `create_suppliers_table`
6. `create_items_table`

### Phase C: Gudang

7. `create_goods_receipts_table`
8. `create_goods_receipt_items_table`
9. `create_stock_movements_table`

### Phase D: Penjualan dan Keuangan

10. `create_sales_table`
11. `create_sale_items_table`
12. `create_cash_entries_table`
13. `create_supplier_payables_table`
14. `create_customer_receivables_table`

### Phase E: HR

15. `create_employees_table`
16. `create_shifts_table`
17. `create_attendances_table`
18. `create_leave_requests_table`

### Phase F: Audit

19. `create_audit_logs_table`

---

## 6. Seeder Plan

### 6.1 Required Seeders

1. `RolePermissionSeeder`
2. `AdminUserSeeder`
3. `ItemCategorySeeder`
4. `ItemUnitSeeder`
5. `SupplierSeeder`

### 6.2 Permission Baseline

Permission awal yang sebaiknya disiapkan:

1. `dashboard.view`
2. `users.view`
3. `users.create`
4. `users.update`
5. `items.view`
6. `items.create`
7. `items.update`
8. `suppliers.view`
9. `suppliers.create`
10. `suppliers.update`
11. `goods_receipts.view`
12. `goods_receipts.create`
13. `goods_receipts.approve`
14. `inventory.view`
15. `inventory.adjust`
16. `sales.view`
17. `sales.create`
18. `sales.cancel`
19. `finance.view`
20. `finance.create`
21. `finance.validate`
22. `reports.view`
23. `audit.view`
24. `employees.view`
25. `employees.manage`
26. `attendances.manage`

---

## 7. Indexing Prioritas

Index yang paling penting sejak awal:

1. `items.code`
2. `items.name`
3. `goods_receipts.receipt_date`
4. `goods_receipts.status`
5. `stock_movements.item_id, happened_at`
6. `sales.sale_date`
7. `sales.payment_status`
8. `cash_entries.entry_date`
9. `attendances.employee_id, attendance_date`
10. `audit_logs.created_at`

### Composite Index yang Disarankan

1. `stock_movements (item_id, happened_at)`
2. `attendances (employee_id, attendance_date)`
3. `goods_receipt_items (goods_receipt_id, qc_status)`
4. `sale_items (sale_id, item_id)`

---

## 8. Aturan Transaksi Database

Operasi berikut wajib dibungkus `DB::transaction()`:

1. approve barang masuk dan update stok
2. create sale dan kurangi stok
3. cancel sale dan rollback stok
4. stock adjustment
5. validasi cash entry bila mengubah state keuangan lain

---

## 9. Soft Delete Strategy

Untuk MVP, saya sarankan:

1. `users`: tidak soft delete, cukup `is_active`
2. `items`: tidak soft delete, cukup `is_active`
3. `suppliers`: tidak soft delete, cukup `is_active`
4. transaksi operasional: hindari delete, gunakan `status`

Alasannya:

1. data audit lebih aman
2. laporan historis lebih stabil
3. risiko orphan data lebih kecil

---

## 10. Catatan Implementasi Laravel

### 10.1 Model Casts

Gunakan cast untuk:

1. nominal ke `decimal:2`
2. field boolean seperti `is_active`, `requires_qc`
3. field JSON audit
4. field status ke enum bila memungkinkan

### 10.2 Validation Rules Penting

1. `items.code` unique
2. `suppliers.code` unique
3. `goods_receipts.receipt_number` unique
4. `sales.sale_number` unique
5. `cash_entries.entry_number` unique
6. `attendances` unique per employee per date

### 10.3 Generated Numbers

Nomor dokumen sebaiknya otomatis:

1. `receipt_number`: contoh `GR-20260518-0001`
2. `sale_number`: contoh `SAL-20260518-0001`
3. `entry_number`: contoh `CASH-20260518-0001`

Gunakan service generator, jangan generate langsung di controller.

---

## 11. Fase Setelah MVP

Tabel atau perluasan yang bisa ditambah nanti:

1. `purchase_orders`
2. `supplier_returns`
3. `customer_master`
4. `payroll_runs`
5. `payroll_items`
6. `attachments`
7. `notifications`

---

## 12. Keputusan Final

Schema ini cukup aman untuk mulai implementasi Laravel MVP dengan Inertia React.

Prioritas coding berikutnya:

1. generate migration file sesuai urutan
2. buat model dan enum inti
3. buat seeder role-permission
4. implement modul `Catalog`, `Suppliers`, `GoodsReceipts`, `Inventory`, `Sales`
