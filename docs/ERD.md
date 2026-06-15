# ERD — TOKO MATERIAL DIMS

Dokumen ini menjelaskan struktur **Entity Relationship Diagram (ERD)** untuk sistem **TOKO MATERIAL DIMS** berdasarkan implementasi saat ini.

---

## 1. Tujuan ERD

ERD ini dirancang untuk mendukung alur utama operasional toko material:

1. Master data barang dan pemasok
2. Penerimaan barang (goods receipt) dan QC
3. Penjualan dan pengurangan stok
4. Pencatatan kas (finance)
5. Jejak audit aktivitas pengguna
6. Dasar modul SDM (karyawan, absensi, cuti)

---

## 2. Gambaran Relasi Besar

Secara konseptual:

- **Master**: `suppliers`, `item_categories`, `item_units`, `items`
- **Inbound**: `goods_receipts` -> `goods_receipt_items`
- **Outbound**: `sales` -> `sale_items`
- **Ledger stok**: `stock_movements` (pencatatan pergerakan stok)
- **Finance**: `cash_entries`
- **Audit**: `audit_logs`
- **SDM**: `employees`, `attendances`, `leave_requests`
- **Aktor sistem**: `users` (siapa membuat/approve/validasi)

---

## 3. Penjelasan Entitas per Tabel

## 3.1 `users`

Menyimpan akun pengguna aplikasi.

Kolom penting:

- `id` (PK)
- `name`, `email`, `password`
- `email_verified_at`
- `status`

Peran pada relasi:

- membuat dan/atau menyetujui goods receipt
- membuat dan/atau menyetujui sales
- membuat dan/atau validasi cash entry
- membuat stock movement
- menjadi actor pada audit log

---

## 3.2 `suppliers`

Master data pemasok.

Kolom penting:

- `id` (PK)
- `code` (unik)
- `name`
- `phone`, `email`, `address`
- `is_active`

Relasi:

- 1 supplier bisa menjadi pemasok utama banyak item
- 1 supplier bisa punya banyak goods receipt

---

## 3.3 `item_categories`

Master kategori barang.

Kolom penting:

- `id` (PK)
- `name`
- `slug` (unik)
- `is_active`

Relasi:

- 1 kategori memiliki banyak item

---

## 3.4 `item_units`

Master satuan barang (misalnya sak, batang, liter).

Kolom penting:

- `id` (PK)
- `name`
- `code` (unik)
- `is_active`

Relasi:

- 1 unit dipakai oleh banyak item

---

## 3.5 `items`

Master barang yang dikelola stoknya.

Kolom penting:

- `id` (PK)
- `code` (unik)
- `name`
- `item_category_id` (FK -> `item_categories.id`)
- `item_unit_id` (FK -> `item_units.id`)
- `primary_supplier_id` (FK -> `suppliers.id`)
- `default_purchase_price`, `default_sale_price`
- `minimum_stock`, `current_stock`
- `requires_qc`, `is_active`

Relasi:

- item muncul di goods receipt items
- item muncul di sale items
- item punya banyak stock movement

Catatan bisnis:

- `current_stock` adalah saldo stok saat ini
- seluruh perubahan stok idealnya melalui service + `stock_movements`

---

## 3.6 `goods_receipts`

Header transaksi penerimaan barang masuk.

Kolom penting:

- `id` (PK)
- `receipt_number` (unik)
- `receipt_date`
- `supplier_id` (FK -> `suppliers.id`)
- `status` (contoh: pending_qc/completed)
- `created_by` (FK -> `users.id`)
- `approved_by` (FK -> `users.id`)
- `approved_at`

Relasi:

- 1 goods receipt memiliki banyak baris detail (`goods_receipt_items`)

---

## 3.7 `goods_receipt_items`

Detail item pada satu dokumen goods receipt.

Kolom penting:

- `id` (PK)
- `goods_receipt_id` (FK -> `goods_receipts.id`)
- `item_id` (FK -> `items.id`)
- `quantity`, `received_quantity`, `approved_quantity`
- `purchase_price`, `line_total`
- `qc_status`, `qc_notes`
- `qc_checked_by` (FK -> `users.id`)
- `qc_checked_at`

Peran:

- menjadi dasar update stok masuk saat approve
- sumber referensi untuk jejak stock movement inbound

---

## 3.8 `sales`

Header transaksi penjualan.

Kolom penting:

- `id` (PK)
- `sale_number` (unik)
- `sale_date`
- `customer_name`
- `subtotal_amount`, `discount_amount`, `total_amount`
- `payment_method`, `payment_status`
- `created_by` (FK -> `users.id`)
- `approved_by` (FK -> `users.id`)
- `approved_at`

Relasi:

- 1 sale memiliki banyak baris detail (`sale_items`)

Catatan bisnis:

- saat create sale, stok item berkurang
- saat cancel sale, stok dikembalikan

---

## 3.9 `sale_items`

Detail item pada transaksi penjualan.

Kolom penting:

- `id` (PK)
- `sale_id` (FK -> `sales.id`)
- `item_id` (FK -> `items.id`)
- `quantity`
- `unit_price`, `discount_amount`, `subtotal_amount`

Peran:

- dasar perhitungan total sale
- sumber referensi untuk stock movement outbound

---

## 3.10 `stock_movements`

Ledger pergerakan stok (jurnal persediaan).

Kolom penting:

- `id` (PK)
- `item_id` (FK -> `items.id`)
- `movement_type` (inbound/outbound/adjustment)
- `source_type`, `source_id` (polymorphic reference)
- `quantity`
- `balance_before`, `balance_after`
- `happened_at`
- `created_by` (FK -> `users.id`)

Peran:

- histori formal seluruh perubahan stok
- audit trail inventori yang bisa ditelusuri

---

## 3.11 `cash_entries`

Pencatatan kas masuk/keluar.

Kolom penting:

- `id` (PK)
- `entry_number` (unik)
- `entry_date`
- `entry_type` (income/expense)
- `amount`
- `description`
- `validation_status` (draft/approved/rejected)
- `created_by` (FK -> `users.id`)
- `validated_by` (FK -> `users.id`)
- `validated_at`
- `reference_type`, `reference_id` (opsional referensi ke sumber)

Peran:

- ledger kas dasar
- titik awal modul finance

---

## 3.12 `audit_logs`

Jejak aktivitas penting di sistem.

Kolom penting:

- `id` (PK)
- `user_id` (FK -> `users.id`)
- `module` (contoh: catalog, sales, finance)
- `action` (contoh: item.create, sale.cancel)
- `reference_type`, `reference_id`
- `description`
- `old_values` (JSON)
- `new_values` (JSON)
- `ip_address`, `user_agent`

Peran:

- pelacakan perubahan data sensitif
- dukungan audit internal

---

## 3.13 `employees`

Master data karyawan (modul SDM dasar).

Kolom penting:

- `id` (PK)
- `employee_code` (unik)
- `name`, `position`
- `phone`, `address`
- `hire_date`
- `employment_status`

Relasi:

- 1 employee memiliki banyak attendance
- 1 employee memiliki banyak leave request

---

## 3.14 `attendances`

Data absensi karyawan.

Kolom penting:

- `id` (PK)
- `employee_id` (FK -> `employees.id`)
- `attendance_date`
- `status`
- `check_in_at`, `check_out_at`
- `notes`

---

## 3.15 `leave_requests`

Data pengajuan cuti.

Kolom penting:

- `id` (PK)
- `employee_id` (FK -> `employees.id`)
- `request_type`
- `start_date`, `end_date`
- `status`
- `reason`

---

## 4. Ringkasan Kardinalitas (One-to-Many)

1. `item_categories` 1 -> N `items`
2. `item_units` 1 -> N `items`
3. `suppliers` 1 -> N `items` (primary supplier)
4. `suppliers` 1 -> N `goods_receipts`
5. `goods_receipts` 1 -> N `goods_receipt_items`
6. `items` 1 -> N `goods_receipt_items`
7. `sales` 1 -> N `sale_items`
8. `items` 1 -> N `sale_items`
9. `items` 1 -> N `stock_movements`
10. `employees` 1 -> N `attendances`
11. `employees` 1 -> N `leave_requests`

Relasi actor (`users`) juga one-to-many ke banyak tabel transaksi:

- users -> goods_receipts (created_by / approved_by)
- users -> sales (created_by / approved_by)
- users -> cash_entries (created_by / validated_by)
- users -> stock_movements (created_by)
- users -> audit_logs (user_id)

---

## 5. Alur Data Utama

## 5.1 Alur stok masuk (Inbound)

1. User membuat `goods_receipts` + `goods_receipt_items`
2. QC/approve per line item
3. Service inventori menambah `items.current_stock`
4. Sistem mencatat ke `stock_movements` (inbound)
5. Event penting dicatat ke `audit_logs`

## 5.2 Alur stok keluar (Outbound / Sales)

1. User membuat `sales` + `sale_items`
2. Service sales validasi stok cukup
3. Stok item dikurangi
4. Sistem mencatat `stock_movements` (outbound)
5. Jika sale dibatalkan, stok dipulihkan + movement inbound kompensasi
6. Event dicatat ke `audit_logs`

## 5.3 Alur keuangan

1. User membuat `cash_entries` (income/expense)
2. User berizin `finance.validate` memvalidasi
3. Status berubah (draft -> approved/rejected)
4. Event dicatat ke audit log (create/validate)

---

## 6. Catatan Desain dan Integritas

1. **Nomor dokumen unik**
   - `receipt_number`, `sale_number`, `entry_number` harus unik.

2. **Konsistensi stok**
   - mutasi stok dilakukan via service + transaction.
   - `stock_movements` menjadi sumber audit pergerakan stok.

3. **Auditability**
   - perubahan penting disimpan pada `audit_logs` dengan metadata JSON.

4. **Kontrol akses**
   - Role/permission di layer aplikasi (Spatie permission).
   - ERD mendukung ini melalui keterkaitan actor `users` di transaksi.

---

## 7. Saran Pengembangan Selanjutnya

1. Tambah indeks pada kolom filter umum:
   - tanggal transaksi (`sale_date`, `receipt_date`, `entry_date`, `happened_at`)
   - status (`payment_status`, `validation_status`, `qc_status`)

2. Pertimbangkan enum database/application untuk kolom status agar konsisten.

3. Pertimbangkan kolom tenant/warehouse jika nanti multi cabang.

4. Tambah foreign key constraints eksplisit untuk menjaga integritas data lintas modul.

---

## 8. Lampiran Singkat: Modul Aktif vs Pendukung

- **Aktif dan digunakan**: Catalog, Suppliers, Goods Receipts, Stock Movements, Sales, Finance, Audit, Dashboard, HR basic pages.
- **Pendukung jangka lanjut**: receivables/payables/HR lanjutan/reporting lanjutan.

---

Dokumen ini bisa dipakai sebagai referensi tim dev, QA, dan analis bisnis saat menambah fitur baru supaya relasi data tetap konsisten.
