# Walkthrough End-to-End Aplikasi Toko Material

> Dokumen ini memandu setiap role untuk menjalankan tugasnya secara berurutan.
> Semua user memiliki password: **`password`**

---

## Daftar Akun & Role

| Role | Email | Password |
|------|-------|----------|
| 🛡️ Super Admin | `admin@material-store.test` | `password` |
| 👑 Owner | `owner@material-store.test` | `password` |
| 🏗️ Warehouse Manager | `warehouse.manager@material-store.test` | `password` |
| 📦 Warehouse Admin | `warehouse.admin@material-store.test` | `password` |
| 🔬 QC Staff | `qc.staff@material-store.test` | `password` |
| 💰 Finance Manager | `finance.manager@material-store.test` | `password` |
| 💵 Finance Staff | `finance.staff@material-store.test` | `password` |
| 👥 HR Manager | `hr.manager@material-store.test` | `password` |
| 👤 HR Staff | `hr.staff@material-store.test` | `password` |

---

## Langkah 1: Super Admin — Setup Awal Sistem

**Login sebagai:** `admin@material-store.test`

### 1.1 Login
1. Buka aplikasi
2. Masukkan email: `admin@material-store.test`
3. Masukkan password: `password`
4. Klik **Masuk**

### 1.2 Lihat Dashboard
Setelah login, Anda akan melihat dashboard dengan KPI:
- Total barang aktif
- Jumlah pemasok aktif
- Barang dengan stok menipis
- Penerimaan barang tertunda
- Penjualan & entri kas hari ini

### 1.3 (Opsional) Lihat Manajemen User
Hanya Super Admin yang bisa mengelola user dan role.
> *Catatan: Halaman user management bisa diakses dari menu samping.*
> *Fitur ini belum memiliki halaman frontend khusus, namun bisa dikelola via seeder/database.*

✅ **Selesai langkah 1.** Logout (klik nama user di kanan atas → Logout).

---

## Langkah 2: Warehouse Admin — Persiapan Master Data

**Login sebagai:** `warehouse.admin@material-store.test`

### 2.1 Cek Dashboard
Setelah login, dashboard akan menampilkan ringkasan data yang sudah ada.

### 2.2 Tambah Barang Baru
1. Klik menu **Barang** di sidebar kiri
2. Klik tombol **Buat barang**
3. Isi form:
   - **Kode barang:** `BJ-009`
   - **Nama barang:** `Papan Kayu Jati`
   - **Kategori:** Pilih `Kayu`
   - **Satuan:** Pilih `Lembar`
   - **Harga beli standar:** `80000`
   - **Harga jual standar:** `110000`
   - **Stok minimum:** `10`
   - **Butuh QC:** Centang (Ya)
   - **Supplier utama:** Pilih `UD Baja Karya`
4. Klik **Simpan**
5. ✅ Barang baru muncul di daftar. Perubahan tercatat di Audit Log.

### 2.3 Edit Barang (Opsional)
1. Klik tombol **Edit** pada barang `Semen 50kg`
2. Ubah **Harga jual standar** menjadi `65000`
3. Klik **Simpan**
4. ✅ Perubahan harga tercatat.

### 2.4 Tambah Pemasok Baru
1. Klik menu **Pemasok**
2. Klik **Buat pemasok**
3. Isi:
   - **Kode:** `SUP-005`
   - **Nama:** `CV Kayu Sejahtera`
   - **Telepon:** `021-555-0105`
   - **Email:** `info@kayusejahtera.example`
   - **Alamat:** `Jl. Raya Mangga Dua No. 45, Jakarta Utara`
4. Klik **Simpan**
5. ✅ Pemasok baru muncul di daftar.

### 2.5 Cari & Filter Barang
1. Di halaman daftar barang, gunakan kotak pencarian
2. Ketik `Semen` → tekan Enter
3. ✅ Tabel terfilter menampilkan hanya barang yang mengandung kata "Semen"

✅ **Selesai langkah 2.** Logout.

---

## Langkah 3: Warehouse Admin — Buat Purchase Order

**Login sebagai:** `warehouse.admin@material-store.test`

### 3.1 Buat Permintaan Pembelian (PO)
1. Klik menu **Pembelian** di sidebar
2. Klik **Pembelian baru**
3. Isi form:
   - **Pemasok:** Pilih `PT Sumber Maju Material`
   - **Tanggal:** Hari ini
4. Tambah item:
   - Klik **Tambah baris**
   - **Barang:** Cari & pilih `Semen 50kg`
   - **Kuantitas:** `15`
   - **Harga satuan:** `55000` (otomatis terisi)
   - Klik **Tambah baris** lagi
   - **Barang:** Cari & pilih `Paku 5cm`
   - **Kuantitas:** `50`
   - **Harga satuan:** `15000` (otomatis terisi)
5. **Catatan:** `Pengadaan stok gudang`
6. Klik **Simpan pembelian**
7. ✅ PO berhasil dibuat dengan status **Menunggu (Pending)**

### 3.2 Lihat Detail PO
1. Di daftar PO, klik **Tinjau** pada PO yang baru dibuat
2. Lihat detail: nomor PO, pemasok, daftar item, total biaya
3. Status masih **Menunggu** — menunggu persetujuan Finance

✅ **Selesai langkah 3.** Logout.

---

## Langkah 4: Finance Manager — Setujui / Tolak PO

**Login sebagai:** `finance.manager@material-store.test`

### 4.1 Lihat Daftar PO
1. Klik menu **Pembelian**
2. Lihat PO dengan status **Menunggu**
3. Klik **Tinjau** pada PO yang perlu di-ACC

### 4.2 Setujui PO
1. Di halaman detail PO, review daftar item & total biaya
2. Klik **Setujui**
3. Konfirmasi di dialog
4. ✅ Status PO berubah menjadi **Disetujui (Approved)**
5. ✅ Tercatat di Audit Log

**Alternatif — Tolak PO:**
1. Klik **Tolak**
2. Isi alasan penolakan, misal: `Anggaran bulan ini sudah habis`
3. Klik **Konfirmasi tolak**
4. ✅ Status PO → **Ditolak (Rejected)** dengan alasan tercatat

✅ **Selesai langkah 4.** Logout.

---

## Langkah 5: QC Staff — Inspeksi Barang Masuk

**Login sebagai:** `qc.staff@material-store.test`

> *Asumsikan barang dari PO yang sudah disetujui sudah tiba dari pemasok.*
> *Admin Gudang akan membuat Penerimaan Barang terlebih dahulu.*

### 5.1 Buat Penerimaan Barang (dilakukan Warehouse Admin) 
> *Untuk walkthrough ini, kita asumsikan Warehouse Admin sudah membuat GR.*

1. Login sebagai `warehouse.admin@material-store.test`
2. Klik menu **Penerimaan Barang**
3. Klik **Penerimaan baru**
4. Isi:
   - **Pemasok:** `PT Sumber Maju Material`
   - **Tanggal:** Hari ini
   - **Item:** Pilih `Semen 50kg`, qty `15`, harga `55000`
   - Klik **Simpan penerimaan**
5. ✅ GR dibuat dengan status **Menunggu QC**
6. Logout

### 5.2 QC Inspeksi
1. Login sebagai `qc.staff@material-store.test`
2. Klik menu **Penerimaan Barang**
3. Klik **Tinjau** pada GR yang statusnya **Menunggu QC**
4. Untuk item Semen 50kg:
   - Lihat kuantitas yang diterima: 15
   - **Status QC:** Pilih `Layak`
   - **Kuantitas disetujui:** `15`
   - **Catatan QC:** `Barang dalam kondisi baik, kemasan tersegel`
   - Klik **Simpan**
5. ✅ Hasil QC tersimpan

✅ **Selesai langkah 5.** Logout.

---

## Langkah 6: Warehouse Manager — Approval Penerimaan Barang

**Login sebagai:** `warehouse.manager@material-store.test`

### 6.1 Review & Approve Penerimaan Barang
1. Klik menu **Penerimaan Barang**
2. Cari GR yang sudah di-QC (status masih **Menunggu QC**)
3. Klik **Tinjau**
4. Review hasil QC:
   - Status: Layak
   - Kuantitas disetujui: 15
   - Catatan QC: sudah dicek
5. Klik **Setujui Penerimaan**
6. ✅ **Sistem otomatis:**
   - Stok Semen 50kg **bertambah 15**
   - Tercatat di **Mutasi Stok** (inbound)
   - Status GR → **Selesai (Completed)**
   - Tercatat di **Audit Log**

### 6.2 Cek Stok
1. Klik menu **Barang**
2. Cari `Semen 50kg`
3. ✅ Stok saat ini sudah bertambah

### 6.3 Cek Mutasi Stok
1. Klik menu **Mutasi Stok**
2. ✅ Terlihat mutasi **inbound** untuk Semen 50kg
   - Jumlah: +15
   - Saldo sebelum & sesudah tercatat
   - Sumber: Goods Receipt

✅ **Selesai langkah 6.** Logout.

---

## Langkah 7: Finance Staff — Catat Penjualan

**Login sebagai:** `finance.staff@material-store.test`

### 7.1 Buat Transaksi Penjualan
1. Klik menu **Penjualan**
2. Klik **Buat penjualan**
3. Isi:
   - **Tanggal penjualan:** Hari ini
   - **Nama pelanggan:** `Toko Bangunan Sejahtera`
4. Tambah item:
   - **Barang:** Pilih `Semen 50kg`
   - **Kuantitas:** `5`
   - **Harga satuan:** `62000` (otomatis terisi)
   - **Diskon:** `0`
   - Klik **Tambah baris**
   - **Barang:** Pilih `Cat Tembok Putih 5kg`
   - **Kuantitas:** `3`
   - **Harga satuan:** `105000` (otomatis)
   - **Diskon:** `5000`
5. **Metode pembayaran:** `Cash`
6. Klik **Simpan**
7. ✅ **Sistem otomatis:**
   - Stok Semen berkurang 5
   - Stok Cat Tembok berkurang 3
   - Tercatat di **Mutasi Stok** (outbound)
   - Tercatat di **Audit Log**
   - Status pembayaran: **Belum Lunas**

### 7.2 Lihat Detail Penjualan
1. Di daftar penjualan, klik **Tinjau** pada transaksi baru
2. Lihat rincian: item, subtotal, diskon, total
3. Status pembayaran

### 7.3 Batalkan Penjualan (Jika perlu)
1. Di halaman detail, klik **Batalkan**
2. ✅ **Sistem otomatis rollback stok**
   - Stok Semen kembali +5
   - Stok Cat Tembok kembali +3
   - Tercatat di Mutasi Stok (inbound)
   - Status → **Dibatalkan**

✅ **Selesai langkah 7.** Logout.

---

## Langkah 8: Finance Staff — Catat Entri Kas

**Login sebagai:** `finance.staff@material-store.test`

### 8.1 Buat Entri Kas Masuk
1. Klik menu **Keuangan**
2. Klik **Buat entri kas**
3. Isi:
   - **Tanggal:** Hari ini
   - **Tipe:** `Pemasukan`
   - **Jumlah:** `500000`
   - **Deskripsi:** `Pembayaran dari Toko Bangunan Sejahtera`
4. Klik **Simpan**
5. ✅ Entri kas dibuat dengan status **Draft**

### 8.2 Buat Entri Kas Keluar
1. Klik **Buat entri kas**
2. Isi:
   - **Tanggal:** Hari ini
   - **Tipe:** `Pengeluaran`
   - **Jumlah:** `200000`
   - **Deskripsi:** `Biaya angkut barang dari supplier`
3. Klik **Simpan**

### 8.3 Filter Entri Kas
1. Di halaman daftar keuangan, gunakan filter:
   - Filter tanggal
   - Filter tipe (Pemasukan / Pengeluaran)
   - Filter status validasi
2. ✅ Tabel terfilter sesuai kriteria

✅ **Selesai langkah 8.** Logout.

---

## Langkah 9: Finance Manager — Validasi Keuangan

**Login sebagai:** `finance.manager@material-store.test`

### 9.1 Validasi Entri Kas
1. Klik menu **Keuangan**
2. Filter status: **Draft**
3. Klik **Tinjau** pada entri kas yang perlu divalidasi
4. Klik **Validasi** → pilih `Approved`
5. ✅ Status berubah menjadi **Validated**
6. ✅ Tercatat di Audit Log

### 9.2 Lihat Laporan
1. Klik menu **Laporan**
2. Pilih **Laporan Keuangan**
3. ✅ Lihat ringkasan pemasukan & pengeluaran

✅ **Selesai langkah 9.** Logout.

---

## Langkah 10: HR Staff — Data Karyawan & Absensi

**Login sebagai:** `hr.staff@material-store.test`

### 10.1 Tambah Karyawan Baru
1. Klik menu **SDM**
2. Klik **Tambah karyawan**
3. Isi:
   - **Kode:** `KRY-001`
   - **Nama:** `Ahmad Rizki`
   - **Jabatan:** `Staff Gudang`
   - **No. Telepon:** `0812-3456-7890`
   - **Alamat:** `Jl. Merdeka No. 10, Jakarta`
   - **Tanggal masuk:** Hari ini
4. Klik **Simpan**
5. ✅ Karyawan aktif

Tambah 1 karyawan lagi:
- **Kode:** `KRY-002`
- **Nama:** `Siti Nurhaliza`
- **Jabatan:** `Staff Keuangan`
- **No. Telepon:** `0813-3456-7890`
- **Simpan**

### 10.2 Input Absensi Harian
1. Klik menu **Absensi**
2. Klik **Buat absensi**
3. Pilih **Karyawan:** `Ahmad Rizki`
4. **Tanggal:** Hari ini
5. **Status:** `Hadir`
6. **Jam Masuk:** `08:00`
7. **Jam Pulang:** `17:00`
8. **Simpan**

9. Klik **Buat absensi** lagi
10. Pilih **Karyawan:** `Siti Nurhaliza`
11. **Status:** `Sakit`
12. **Catatan:** `Demam`
13. **Simpan**

### 10.3 Buat Pengajuan Cuti
1. Klik menu **Cuti/Izin**
2. Klik **Buat pengajuan**
3. **Karyawan:** `Ahmad Rizki`
4. **Tipe:** `Cuti`
5. **Tanggal Mulai:** Besok
6. **Tanggal Selesai:** 3 hari setelahnya
7. **Alasan:** `Cuti tahunan`
8. **Simpan** → Status: **Menunggu**

✅ **Selesai langkah 10.** Logout.

---

## Langkah 11: HR Manager — Approval Cuti

**Login sebagai:** `hr.manager@material-store.test`

### 11.1 Review & Setujui Cuti
1. Klik menu **Cuti/Izin**
2. Lihat pengajuan dengan status **Menunggu**
3. Klik **Tinjau**
4. Klik **Setujui**
5. ✅ Status cuti → **Disetujui**

### 11.2 Pantau Kehadiran
1. Klik menu **SDM**
2. Lihat daftar karyawan & statusnya
3. Klik menu **Absensi** untuk lihat rekap kehadiran

✅ **Selesai langkah 11.** Logout.

---

## Langkah 12: Owner — Pantau Laporan & Audit

**Login sebagai:** `owner@material-store.test`

### 12.1 Lihat Dashboard
1. Dashboard menampilkan ringkasan KPI toko
2. Owner hanya bisa melihat (view only), tidak bisa mengubah data

### 12.2 Lihat Laporan
1. Klik menu **Laporan**
2. Lihat **Laporan Inventaris:**
   - Stok barang terkini
   - Barang dengan stok minimum
   - Klik **Export** untuk download PDF/Excel
3. Lihat **Laporan Penerimaan Barang**
4. Lihat **Laporan Penjualan**
5. Lihat **Laporan Keuangan**

### 12.3 Lihat Audit Log
1. Klik menu **Audit**
2. ✅ Lihat seluruh aktivitas sistem:
   - Siapa membuat barang
   - Siapa approve PO
   - Siapa validasi keuangan
   - Dll.

✅ **Selesai seluruh walkthrough!**

---

## Ringkasan Alur End-to-End

```
Superadmin Setup
    ↓
Warehouse Admin → Master Barang & Pemasok
    ↓
Warehouse Admin → Buat Purchase Order (Pending)
    ↓
Finance Manager → Setujui PO (Approved)
    ↓
Warehouse Admin → Buat Penerimaan Barang (Menunggu QC)
    ↓
QC Staff → Inspeksi & Input Hasil QC
    ↓
Warehouse Manager → Approve Penerimaan → STOK BERTAMBAH
    ↓
Finance Staff → Catat Penjualan → STOK BERKURANG
    ↓
Finance Staff → Catat Entri Kas
    ↓
Finance Manager → Validasi Keuangan
    ↓
HR Staff → Input Karyawan, Absensi, Cuti
    ↓
HR Manager → Setujui Cuti
    ↓
Owner / Siapapun → Lihat Laporan & Audit
```
