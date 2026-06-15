# Alur End-to-End Aplikasi Manajemen Toko Material

## 1. Alur Awal — Setup Sistem oleh Superadmin

```
Superadmin Login
    │
    ├─► Membuat akun untuk setiap staf
    │     - Nama, Email, Password
    │     - Status: Aktif
    │
    └─► Menetapkan Role untuk setiap akun
          - superadmin
          - owner
          - warehouse_manager
          - warehouse_admin
          - qc_staff
          - finance_manager
          - finance_staff
          - hr_manager
          - hr_staff
```

**Aturan Penting:**
- User nonaktif tidak bisa login.
- Role menentukan menu sidebar yang muncul.
- Role menentukan endpoint API yang bisa diakses.
- Superadmin bisa mengubah role kapan saja.

---

## 2. Alur Gudang (Warehouse Flow)

### 2.1 Pengelolaan Master Data

```
Warehouse_Admin Login
    │
    ├─► Master Barang
    │     ├─► Tambah Barang
    │     │     - Kode barang (otomatis/manual)
    │     │     - Nama barang
    │     │     - Kategori (dropdown dari sistem)
    │     │     - Satuan (dropdown dari sistem)
    │     │     - Harga beli standar
    │     │     - Harga jual standar
    │     │     - Stok minimum
    │     │     - Butuh QC? (Ya/Tidak)
    │     │     - Supplier utama (opsional)
    │     │     - Simpan → barang aktif
    │     │     - Tercatat di Audit Log
    │     │
    │     ├─► Edit Barang
    │     ├─► Cari Barang (kode/nama)
    │     └──► Lihat daftar + ringkasan
    │
    └─► Master Pemasok
          ├─► Tambah Pemasok
          │     - Kode, Nama, No. Telp, Email, Alamat
          │     - Simpan → pemasok aktif
          │     - Tercatat di Audit Log
          │
          ├─► Edit Pemasok
          └─► Cari Pemasok
```

**Aturan Penting:**
- `warehouse_admin` tidak bisa memanipulasi stok secara langsung tanpa transaksi sah (PO → GR → QC → Approval).
- `warehouse_manager` memiliki hak yang sama + bisa approve QC.
- Perubahan data master (barang & supplier) selalu tercatat di Audit Log.

---

### 2.2 Purchase Order (Permintaan Pembelian)

```
Warehouse_Admin / Warehouse_Manager Login
    │
    ├─► Buka menu "Pembelian"
    │
    └─► Buat Purchase Order (PO)
          ├─► Pilih Pemasok
          ├─► Masukkan Tanggal PO
          ├─► Tambah Item PO:
          │     ├─► Pilih Barang
          │     ├─► Masukkan Kuantitas
          │     ├─► Harga Satuan (otomatis dari harga beli default, bisa diedit)
          │     └─► Subtotal otomatis
          ├─► Tambah Catatan (opsional)
          │
          └─► Simpan → Status: Pending
                │
                ▼
          [Menunggu Approval Finance]
```

**Visual Status PO:**
| Status | Warna Badge |
|--------|------------|
| Menunggu (pending) | **Abu-abu** |
| Disetujui (approved) | **Hijau** |
| Ditolak (rejected) | **Merah** |
| Selesai (completed) | **Biru** |

---

### 2.3 Approval Purchase Order oleh Finance

```
Finance_Manager Login
    │
    ├─► Buka menu "Pembelian"
    │     - Lihat daftar PO dengan status "Menunggu"
    │
    └─► Klik "Tinjau" pada PO tertentu
          │
          ├─► Lihat detail PO:
          │     - Nomor PO, Tanggal, Pemasok
          │     - Daftar item + kuantitas + harga
          │     - Total biaya
          │     - Catatan
          │
          ├─► [SETUJUI]
          │     - Konfirmasi persetujuan
          │     - Status PO → Approved
          │     - Tercatat di Audit Log
          │     - Gudang bisa lanjut ke pembelian
          │
          └─► [TOLAK]
                - Wajib isi alasan penolakan
                - Status PO → Rejected
                - Tercatat di Audit Log
```

---

### 2.4 Penerimaan Barang + Quality Control

Setelah PO **disetujui** Finance, Gudang membeli barang ke Pemasok.
Saat barang tiba:

```
Barang tiba dari Pemasok
    │
    ▼
QC_Staff
    │
    └─► Buka menu "Penerimaan Barang"
          │
          ├─► [Buat Penerimaan Baru]
          │     ├─► Pilih Pemasok
          │     ├─► Tanggal penerimaan
          │     ├─► Tambah Item:
          │     │     ├─► Pilih Barang
          │     │     ├─► Kuantitas diterima
          │     │     ├─► Harga beli
          │     │     └─► Simpan
          │     │
          │     └─► Simpan → Status: Menunggu QC
          │
          └─► [Tinjau Penerimaan]
                │
                ▼
          QC_Staff melakukan inspeksi fisik
                │
                ├─► Untuk setiap item, input hasil QC:
                │     ├─► Status QC: Layak / Rusak / Retur
                │     ├─► Catatan QC
                │     ├─► Kuantitas disetujui (qty yang layak)
                │     └─► Simpan hasil QC
                │
                ▼
          [Menunggu Approval Manager Gudang]
```

**Aturan QC:**
| Status QC | Dampak |
|-----------|--------|
| **Layak** (approved) | Bisa masuk stok setelah approval Manager Gudang |
| **Rusak** (damaged) | Tidak masuk stok jual |
| **Retur** (returned) | Tercatat sebagai retur supplier |

---

### 2.5 Approval Penerimaan Barang + Update Stok

```
Warehouse_Manager Login
    │
    └─► Buka menu "Penerimaan Barang"
          │
          └─► Pilih penerimaan yang sudah di-QC
                │
                ├─► Review hasil QC per item
                ├─► Lihat status: Layak / Rusak / Retur
                │
                └─► [SETUJUI]
                      │
                      ▼
                ┌─────────────────────────────────┐
                │  SISTEM OTOMATIS:               │
                │  • Item "Layak" → Stok bertambah │
                │  • Tercatat di Mutasi Stok       │
                │  • Status GR → Selesai          │
                │  • Tercatat di Audit Log         │
                └─────────────────────────────────┘
```

**Update stok yang terjadi:**
```
Item.current_stock = Item.current_stock + approved_quantity
StockMovements (+ inbound) → tercatat
GoodsReceipt.status = completed
```

**Catatan:** Approval Manager Gudang langsung mengeksekusi penambahan stok.

---

### 2.6 Riwayat Stok & Mutasi Stok

```
Warehouse_Admin / Manager Login
    │
    └─► Buka menu "Mutasi Stok"
          │
          ├─► Lihat seluruh riwayat pergerakan stok
          │     - Tanggal & Waktu
          │     - Barang
          │     - Tipe: Masuk / Keluar / Penyesuaian
          │     - Kuantitas perubahan (+/-)
          │     - Sumber transaksi (GR, Sale, Adjustment)
          │     - Pelaku
          │     - Saldo sebelum & sesudah
          │
          └─► Filter & Cari
```

**Sumber pergerakan stok:**
| Tipe Mutasi | Sumber | Dampak Stok |
|-------------|--------|-------------|
| **inbound** | Penerimaan Barang (GR) | + Stok |
| **inbound** | Pembatalan Penjualan | + Stok (rollback) |
| **outbound** | Penjualan | - Stok |
| **adjustment** | Koreksi Manual | +/- Stok |
| **returned** | Retur Supplier | - Stok |
| **damaged** | Rusak Internal | - Stok |

---

## 3. Alur Keuangan (Finance Flow)

### 3.1 Purchase Order Approval (dari sisi Finance)

*(Detail sudah dijelaskan di bagian 2.3)*

Ringkasan:
1. `Finance_Manager` menerima permintaan PO dari Gudang.
2. Mengevaluasi berdasarkan kondisi anggaran kas.
3. **ACC** → PO approved → Gudang bisa proses pembelian ke Pemasok.
4. **Tolak** → PO rejected → Gudang dapat alasan penolakan.

---

### 3.2 Penjualan

```
Finance_Staff Login
    │
    └─► Buka menu "Penjualan"
          │
          ├─► [Buat Penjualan]
          │     ├─► Tanggal penjualan
          │     ├─► Nama Pelanggan (opsional)
          │     ├─► Tambah Item:
          │     │     ├─► Pilih Barang
          │     │     ├─► Kuantitas
          │     │     ├─► Harga satuan (otomatis dari harga jual default)
          │     │     ├─► Diskon per item (opsional)
          │     │     └─► Subtotal otomatis
          │     ├─► Metode Pembayaran (Cash/Transfer/dll)
          │     └─► Simpan → Status Pembayaran: Belum Lunas
          │
          │     ┌─────────────────────────────────────┐
          │     │  SISTEM OTOMATIS:                   │
          │     │  • Stok berkurang                   │
          │     │  • Tercatat di Mutasi Stok (outbound)│
          │     │  • Tercatat di Audit Log             │
          │     │  • Total dihitung backend            │
          │     └─────────────────────────────────────┘
          │
          ├─► [Detail Penjualan]
          │     - Lihat item, subtotal, diskon, total
          │     - Status pembayaran
          │
          └─► [Batalkan Penjualan]
                │
                ┌─────────────────────────────────────┐
                │  SISTEM OTOMATIS:                   │
                │  • Stok dikembalikan (rollback)      │
                │  • Tercatat di Mutasi Stok (inbound) │
                │  • Status → Dibatalkan               │
                │  • Tercatat di Audit Log             │
                └─────────────────────────────────────┘
```

**Aturan Penjualan:**
- Penjualan tidak boleh melebihi stok tersedia.
- Total transaksi dihitung backend, bukan dari input frontend.
- Penjualan `paid` tidak bisa dihapus langsung.

---

### 3.3 Entri Kas

```
Finance_Staff Login
    │
    └─► Buka menu "Keuangan"
          │
          ├─► [Buat Entri Kas]
          │     ├─► Tanggal
          │     ├─► Tipe: Pemasukan / Pengeluaran
          │     ├─► Jumlah nominal (> 0)
          │     ├─► Deskripsi
          │     └─► Simpan → Status: Draft
          │
          └─► Filter entri (tanggal, tipe, status validasi)
```

### 3.4 Validasi Keuangan

```
Finance_Manager Login
    │
    └─► Buka menu "Keuangan"
          │
          └─► Lihat entri kas dengan status "Draft"
                │
                └─► [Validasi / Tolak]
                      ├─► Disetujui → Status: Validated
                      └─► Ditolak → Status: Rejected
```

---

## 4. Alur SDM (HR Flow)

### 4.1 Manajemen Karyawan

```
HR_Staff Login
    │
    └─► Buka menu "SDM"
          │
          ├─► [Tambah Karyawan]
          │     ├─► Kode karyawan
          │     ├─► Nama lengkap
          │     ├─► Jabatan
          │     ├─► No. Telepon
          │     ├─► Alamat
          │     ├─► Tanggal masuk
          │     └─► Simpan → Status: Aktif
          │
          ├─► Edit Karyawan
          └─► Lihat daftar karyawan
```

### 4.2 Absensi Harian

```
HR_Staff Login
    │
    └─► Buka menu "Absensi"
          │
          ├─► [Input Absensi]
          │     ├─► Pilih Karyawan
          │     ├─► Tanggal
          │     ├─► Status: Hadir / Izin / Cuti / Sakit / Alfa
          │     ├─► Jam Masuk (opsional)
          │     ├─► Jam Pulang (opsional)
          │     ├─► Catatan (opsional)
          │     └─► Simpan
          │
          └─► Lihat rekap absensi
```

**Aturan:** Satu absensi per karyawan per hari (unique constraint).

### 4.3 Pengajuan Cuti & Izin

```
HR_Staff Login
    │
    └─► Buka menu "Cuti/Izin"
          │
          ├─► [Buat Pengajuan]
          │     ├─► Pilih Karyawan
          │     ├─► Tipe: Cuti / Izin / Sakit
          │     ├─► Tanggal Mulai - Tanggal Selesai
          │     ├─► Alasan
          │     └─► Simpan → Status: Menunggu
          │
          └─► [Lihat daftar pengajuan]
```

### 4.4 Approval Cuti oleh Manager SDM

```
HR_Manager Login
    │
    └─► Buka menu "Cuti/Izin"
          │
          └─► Pilih pengajuan dengan status "Menunggu"
                │
                └─► [Setujui / Tolak]
```

---

## 5. Alur Laporan & Audit

### 5.1 Laporan

```
User dengan permission "reports.view" Login
    │
    └─► Buka menu "Laporan"
          │
          ├─► Laporan Inventaris
          │     - Stok barang
          │     - Barang stok minimum
          │     - Export PDF/Excel
          │
          ├─► Laporan Penerimaan Barang
          │     - Riwayat penerimaan + QC
          │     - Filter per tanggal
          │     - Export PDF/Excel
          │
          ├─► Laporan Penjualan
          │     - Transaksi penjualan
          │     - Total per periode
          │     - Filter per tanggal
          │     - Export PDF/Excel
          │
          └─► Laporan Keuangan
                - Pemasukan & pengeluaran
                - Filter per tipe, status validasi
                - Export PDF/Excel
```

### 5.2 Audit Log

```
User dengan permission "audit.view" Login
    │
    └─► Buka menu "Audit"
          │
          └─► Lihat seluruh log aktivitas:
                - Login
                - Create/edit user
                - Create/edit barang
                - Create/edit supplier
                - Create & approve penerimaan barang
                - Create & cancel penjualan
                - Create entri kas
                - Create & approve PO
```

---

## 6. Diagram Peran & Akses

```
┌─────────────────────────────────────────────────────────────┐
│                    SUPERADMIN                               │
│  Akses penuh seluruh sistem, kelola user & role             │
└─────────────────────────────────────────────────────────────┘

┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│  OWNER         │  │ FINANCE_MGR    │  │ WAREHOUSE_MGR  │
│  Lihat laporan │  │ Validasi kas   │  │ Approve QC     │
│  & audit only  │  │ Approve PO     │  │ Buat PO        │
│                │  │ Lihat laporan  │  │ Kelola stok    │
└────────────────┘  └────────────────┘  └────────────────┘

┌────────────────┐  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│ WAREHOUSE_ADMIN│  │ FINANCE_STAFF  │  │ QC_STAFF       │  │ HR_STAFF       │
│ Master barang  │  │ Catat penjualan│  │ QC barang      │  │ Data karyawan  │
│ Master supplier│  │ Catat entri kas│  │ masuk          │  │ Absensi        │
│ Buat PO        │  │                │  │                │  │ Cuti/izin      │
└────────────────┘  └────────────────┘  └────────────────┘  └────────────────┘

┌────────────────┐
│ HR_MANAGER     │
│ Approve cuti   │
│ Pantau absensi │
└────────────────┘
```

---

## 7. Ringkasan Alur Kritis

### 7.1 Alur Pembelian Barang (End-to-End)

```
Warehouse_Admin buat PO ──► PO Pending
        │
        ▼
Finance_Manager review PO
        │
        ├─► TOLAK → PO Rejected (selesai)
        │
        └─► SETUJUI → PO Approved
                │
                ▼
        Gudang beli ke Pemasok
                │
                ▼
        Barang tiba → QC_Staff
                │
                ▼
        QC_Staff input hasil inspeksi
                │
                ▼
        Warehouse_Manager review & Approve
                │
                ▼
        ┌────────────────────────┐
        │  STOK BERTAMBAH        │
        │  Mutasi Stok Tercatat  │
        └────────────────────────┘
```

### 7.2 Alur Penjualan (End-to-End)

```
Finance_Staff buat Penjualan
        │
        ├─► Validasi stok cukup
        │
        ▼
        ┌────────────────────────┐
        │  STOK BERKURANG        │
        │  Mutasi Stok Tercatat  │
        └────────────────────────┘
        │
        ▼
        [Pembayaran: Belum Lunas / Lunas]
        │
        ▼
        [Jika dibatalkan]
        │
        ▼
        ┌────────────────────────┐
        │  STOK DIKEMBALIKAN     │
        │  (rollback)            │
        └────────────────────────┘
```

---

## 8. Catatan Implementasi

### 8.1 Yang sudah berfungsi penuh ✅

| Modul | Status |
|-------|--------|
| Auth (login/logout) | ✅ |
| Dashboard (real KPI) | ✅ |
| Master Barang (CRUD + search) | ✅ |
| Master Pemasok (CRUD + search) | ✅ |
| Purchase Order (CRUD + approve) | ✅ **BARU** |
| Penerimaan Barang (create + QC + approve) | ✅ |
| Mutasi Stok (riwayat) | ✅ |
| Penjualan (create + cancel + rollback) | ✅ |
| Keuangan / Entri Kas | ✅ |
| HR: Karyawan, Absensi, Cuti | ✅ |
| Laporan (Inventory, GR, Sales, Finance + export) | ✅ |
| Audit Log | ✅ |
| Authorization (Role + Permission) | ✅ |

### 8.2 Prinsip Sistem

1. Semua perubahan stok hanya lewat **service** (InventoryService, SalesService), bukan langsung dari controller.
2. Operasi kritis dibungkus `DB::transaction()`.
3. Stok bisa dibaca cepat dari `items.current_stock`, tapi riwayat penuh ada di `stock_movements`.
4. Permission dicek di **backend** (middleware `can:*`), bukan hanya di UI.
5. Audit log mencatat: siapa, kapan, aksi apa, data lama & baru.
6. Nomor dokumen otomatis: `PO-YYYYMMDD-NNNN`, `GR-YYYYMMDD-NNNN`, `SL-YYYYMMDD-NNNN`, `CE-YYYYMMDD-NNNN`.
