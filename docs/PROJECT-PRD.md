# PRD Aplikasi Manajemen Toko Material

## 1. Ringkasan Produk

**Nama Produk**  
Aplikasi Manajemen Toko Material Bangunan

**Jenis Produk**  
Aplikasi web internal untuk operasional toko material bangunan.

**Tujuan Utama**  
Membantu toko mengelola barang, stok, pembelian masuk, penjualan, keuangan, quality control, data karyawan, dan audit aktivitas secara terpusat.

**Target Pengguna**  
Pemilik toko dan karyawan internal berdasarkan role.

---

## 2. Latar Belakang

Pencatatan manual pada toko material biasanya menimbulkan masalah berikut:

1. Stok tidak akurat dan sulit diaudit.
2. Barang masuk dan keluar tidak mudah dilacak.
3. Penjualan dan arus kas tidak terhubung langsung ke stok.
4. Tidak ada pembagian hak akses yang jelas.
5. Barang rusak atau retur supplier tidak tercatat rapi.
6. Data karyawan dan absensi tersebar dan sulit direkap.
7. Aktivitas penting pengguna tidak terlacak.

Karena itu dibutuhkan sistem terintegrasi yang mendukung operasional gudang, penjualan, keuangan, HRD, dan pengawasan manajemen.

---

## 3. Tujuan Bisnis

Sistem ini dibuat untuk:

1. Menyediakan data barang dan stok yang akurat.
2. Mencatat seluruh pergerakan stok secara historis.
3. Menghubungkan transaksi operasional dengan laporan keuangan.
4. Mengatur akses sistem berdasarkan role.
5. Memastikan barang masuk melewati proses QC bila diperlukan.
6. Mendukung pengelolaan data karyawan dan absensi.
7. Menyediakan laporan dan jejak audit untuk pengawasan.

---

## 4. Keputusan Teknologi

Dokumen ini **cocok diimplementasikan** menggunakan:

- **Backend:** Laravel
- **Frontend:** Next.js
- **Database:** MySQL atau PostgreSQL

### Alasan Pemilihan Stack

**Laravel** cocok untuk:

- REST API bisnis
- autentikasi dan otorisasi
- validasi data
- ORM dan relasi data kompleks
- export laporan
- audit log
- upload file bukti QC

**Next.js** cocok untuk:

- dashboard multi-role
- halaman admin dan form operasional
- tabel data, filter, dan pencarian
- pengalaman UI yang cepat dan terstruktur

### Pola Arsitektur yang Disarankan

- `Laravel` sebagai backend API terpisah
- `Next.js` sebagai frontend client/admin panel
- autentikasi memakai `Laravel Sanctum`
- otorisasi role-permission memakai `spatie/laravel-permission`

---

## 5. Scope Produk

### 5.1 In Scope

1. Login dan logout
2. Role-based access control
3. Dashboard sesuai role
4. Manajemen user
5. Master barang
6. Supplier
7. Barang masuk
8. Quality control barang masuk
9. Pergerakan stok
10. Penjualan
11. Keuangan dasar
12. Laporan operasional
13. Audit log
14. Data karyawan dan absensi dasar

### 5.2 Out of Scope untuk Fase Awal

1. Integrasi POS hardware
2. Integrasi WhatsApp atau notifikasi eksternal
3. Multi-cabang
4. Payroll lengkap
5. Akuntansi full ERP
6. Mobile app native

---

## 6. Role Pengguna

Nama orang tidak perlu dijadikan bagian sistem. Di sistem, role sebaiknya disimpan generik sebagai berikut:

| Role | Deskripsi |
| --- | --- |
| `superadmin` | Mengelola seluruh sistem, user, role, dan konfigurasi utama |
| `finance_manager` | Memantau, memvalidasi, dan mengaudit transaksi keuangan |
| `finance_staff` | Mencatat penjualan, pemasukan, pengeluaran, hutang, dan piutang |
| `warehouse_manager` | Mengawasi stok, barang masuk, dan supplier |
| `warehouse_admin` | Menginput master barang, barang masuk, dan koreksi operasional gudang |
| `qc_staff` | Melakukan pengecekan kualitas barang masuk |
| `hr_manager` | Mengawasi data karyawan, absensi, izin, dan cuti |
| `hr_staff` | Menginput data karyawan, absensi, izin, dan cuti |
| `owner` | Melihat laporan strategis dan audit tanpa mengubah data operasional utama |

---

## 7. Modul Utama

### 7.1 Autentikasi dan Hak Akses

**Fungsi**

1. Login
2. Logout
3. Reset password
4. Aktivasi dan nonaktifkan akun
5. Role dan permission per fitur

**Kriteria**

1. User hanya dapat mengakses menu sesuai permission.
2. Endpoint API juga harus dibatasi, bukan hanya menu frontend.
3. User nonaktif tidak dapat login.

### 7.2 Dashboard

**Fungsi**

1. Menampilkan ringkasan sesuai role
2. Menampilkan indikator operasional utama

**Contoh widget**

1. Total barang aktif
2. Stok minimum
3. Barang masuk hari ini
4. Penjualan hari ini
5. Pemasukan dan pengeluaran
6. Barang rusak / retur
7. Jumlah karyawan aktif
8. Absensi hari ini

### 7.3 Manajemen User

**Fungsi**

1. Tambah user
2. Edit user
3. Nonaktifkan user
4. Reset password
5. Atur role

### 7.4 Master Barang

**Fungsi**

1. Tambah barang
2. Edit barang
3. Arsipkan barang
4. Kelola kategori dan satuan
5. Atur stok minimum

**Data barang**

1. Kode barang
2. Nama barang
3. Kategori
4. Satuan
5. Harga beli standar
6. Harga jual standar
7. Stok minimum
8. Supplier utama
9. Status aktif

### 7.5 Supplier

**Fungsi**

1. Tambah supplier
2. Edit supplier
3. Nonaktifkan supplier
4. Lihat riwayat transaksi supplier

### 7.6 Barang Masuk

**Fungsi**

1. Catat penerimaan barang
2. Hubungkan dengan supplier
3. Hubungkan dengan item barang
4. Tandai status QC
5. Proses retur jika barang tidak layak

**Aturan penting**

1. Barang masuk membuat dokumen penerimaan.
2. Stok **belum otomatis bertambah** sebelum status akhir diputuskan.
3. Jika QC tidak diwajibkan untuk item tertentu, barang bisa langsung masuk stok setelah approval.

### 7.7 Quality Control

**Fungsi**

1. Meninjau barang masuk
2. Menentukan status `menunggu`, `layak`, `rusak`, atau `retur`
3. Menyimpan catatan kerusakan
4. Upload foto bukti bila diperlukan

**Aturan penting**

1. Barang dengan status `layak` dapat menambah stok.
2. Barang dengan status `rusak` tidak masuk stok jual.
3. Barang dengan status `retur` tercatat sebagai retur supplier.

### 7.8 Stok dan Pergerakan Stok

**Fungsi**

1. Menampilkan stok berjalan per barang
2. Menyimpan riwayat pergerakan stok
3. Mendukung koreksi stok dengan alasan
4. Menampilkan peringatan stok minimum

**Catatan desain**

Stok tidak cukup disimpan hanya sebagai angka. Sistem perlu:

1. `current_stock` di tabel barang untuk pembacaan cepat
2. tabel `stock_movements` untuk audit penuh

**Sumber pergerakan stok**

1. Barang masuk layak
2. Penjualan
3. Koreksi stok
4. Barang rusak internal
5. Retur supplier

### 7.9 Penjualan

**Fungsi**

1. Membuat transaksi penjualan
2. Menyimpan item transaksi
3. Menghitung subtotal, diskon, dan total
4. Menyimpan status pembayaran
5. Mengurangi stok otomatis setelah transaksi dikonfirmasi
6. Membuat invoice atau struk

**Aturan penting**

1. Penjualan tidak boleh melebihi stok tersedia.
2. Status pembayaran minimal mendukung `draft`, `belum_lunas`, `lunas`, `batal`.
3. Pembatalan transaksi harus punya aturan rollback stok.

### 7.10 Keuangan Dasar

**Fungsi**

1. Catat pemasukan
2. Catat pengeluaran
3. Catat hutang supplier
4. Catat piutang pelanggan
5. Validasi transaksi oleh manager
6. Rekap kas harian

**Batasan fase awal**

Modul ini fokus ke pencatatan operasional, belum full general ledger atau akuntansi ERP.

### 7.11 HRD dan Absensi

**Fungsi**

1. Data karyawan
2. Absensi harian
3. Jadwal shift sederhana
4. Izin
5. Cuti

### 7.12 Audit Log

**Fungsi**

1. Mencatat login
2. Mencatat perubahan data penting
3. Mencatat approval dan pembatalan transaksi
4. Menyimpan siapa, kapan, apa yang diubah

**Event minimum yang harus dicatat**

1. Login dan logout
2. Tambah, edit, hapus, arsip user
3. Tambah dan edit barang
4. Barang masuk dan hasil QC
5. Koreksi stok
6. Penjualan dan pembatalan
7. Pemasukan dan pengeluaran
8. Perubahan role user

---

## 8. Matriks Hak Akses

| Modul | superadmin | owner | finance_manager | finance_staff | warehouse_manager | warehouse_admin | qc_staff | hr_manager | hr_staff |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dashboard | Full | View | View | Limited | View | Limited | Limited | View | Limited |
| User & Role | Full | View | No | No | No | No | No | No | No |
| Master Barang | Full | View | View | No | Full | Full | View | No | No |
| Supplier | Full | View | View | No | Full | Full | No | No | No |
| Barang Masuk | Full | View | View | No | Full | Full | Full | No | No |
| Quality Control | Full | View | No | No | View | View | Full | No | No |
| Stok & Riwayat | Full | View | View | No | Full | Full | View | No | No |
| Penjualan | Full | View | Full | Full | View | No | No | No | No |
| Keuangan | Full | View | Full | Full | No | No | No | No | No |
| HRD | Full | View | No | No | No | No | No | Full | Full |
| Audit Log | Full | View | View | No | No | No | No | View | No |
| Laporan | Full | View | Full | Limited | Full | Limited | Limited | Full | Limited |

---

## 9. Alur Bisnis Inti

### 9.1 Alur Barang Masuk

1. `warehouse_admin` membuat dokumen barang masuk.
2. Sistem menyimpan daftar item dan kuantitas.
3. Jika item perlu QC, status awal `menunggu_qc`.
4. `qc_staff` memeriksa item.
5. `warehouse_manager` atau aturan sistem menetapkan hasil akhir.
6. Jika status akhir `layak`, stok bertambah dan `stock_movement` dibuat.
7. Jika status akhir `rusak` atau `retur`, stok jual tidak bertambah.
8. Dokumen masuk tercermin pada laporan gudang dan, bila relevan, hutang supplier.

### 9.2 Alur Penjualan

1. `finance_staff` membuat transaksi.
2. Sistem memvalidasi ketersediaan stok.
3. User menambahkan item penjualan.
4. Sistem menghitung subtotal, diskon, dan total.
5. Pembayaran dicatat.
6. Saat transaksi dikonfirmasi, stok berkurang dan `stock_movement` dibuat.
7. Sistem menghasilkan invoice atau struk.
8. Transaksi masuk ke laporan penjualan dan kas.

### 9.3 Alur Absensi

1. `hr_staff` menginput absensi harian.
2. Izin atau cuti diajukan dan disimpan.
3. `hr_manager` menyetujui atau menolak izin/cuti.
4. Data absensi direkap untuk laporan kehadiran.

---

## 10. Kebutuhan Data Inti

Bagian ini adalah model data awal. Implementasi akhir dapat disesuaikan saat desain database detail.

### 10.1 users

| Field | Keterangan |
| --- | --- |
| id | ID user |
| name | Nama user |
| email | Email login |
| password | Password hash |
| is_active | Status aktif |
| last_login_at | Waktu login terakhir |
| created_at | Timestamp |
| updated_at | Timestamp |

### 10.2 roles dan permissions

Gunakan pendekatan package permission, bukan field `role` tunggal, agar fleksibel.

### 10.3 items

| Field | Keterangan |
| --- | --- |
| id | ID barang |
| code | Kode barang |
| name | Nama barang |
| category_id | Kategori |
| unit_id | Satuan |
| default_purchase_price | Harga beli standar |
| default_sale_price | Harga jual standar |
| minimum_stock | Batas minimum |
| current_stock | Stok berjalan |
| primary_supplier_id | Supplier utama |
| is_active | Status aktif |
| created_at | Timestamp |
| updated_at | Timestamp |

### 10.4 suppliers

| Field | Keterangan |
| --- | --- |
| id | ID supplier |
| name | Nama supplier |
| phone | Nomor telepon |
| email | Email |
| address | Alamat |
| is_active | Status aktif |
| created_at | Timestamp |
| updated_at | Timestamp |

### 10.5 goods_receipts

| Field | Keterangan |
| --- | --- |
| id | ID dokumen barang masuk |
| receipt_number | Nomor dokumen |
| receipt_date | Tanggal masuk |
| supplier_id | Supplier |
| status | Draft / menunggu_qc / selesai / batal |
| created_by | User pembuat |
| approved_by | User approver |
| notes | Catatan |
| created_at | Timestamp |
| updated_at | Timestamp |

### 10.6 goods_receipt_items

| Field | Keterangan |
| --- | --- |
| id | ID detail |
| goods_receipt_id | Dokumen barang masuk |
| item_id | Barang |
| quantity | Jumlah |
| purchase_price | Harga beli |
| qc_status | Menunggu / layak / rusak / retur |
| qc_notes | Catatan QC |
| qc_checked_by | Petugas QC |
| qc_checked_at | Waktu QC |
| line_total | Total |

### 10.7 stock_movements

| Field | Keterangan |
| --- | --- |
| id | ID mutasi stok |
| item_id | Barang |
| movement_type | inbound / outbound / adjustment / retur / damaged |
| source_type | Sumber referensi |
| source_id | ID referensi |
| quantity | Nilai perubahan |
| balance_after | Stok setelah perubahan |
| notes | Catatan |
| created_by | User |
| created_at | Timestamp |

### 10.8 sales

| Field | Keterangan |
| --- | --- |
| id | ID penjualan |
| sale_number | Nomor transaksi |
| sale_date | Tanggal transaksi |
| customer_name | Nama pelanggan |
| subtotal | Total sebelum diskon |
| discount_amount | Diskon |
| total_amount | Total akhir |
| payment_method | Cash / transfer / lainnya |
| payment_status | Draft / belum_lunas / lunas / batal |
| created_by | Staff |
| approved_by | Manager bila diperlukan |
| created_at | Timestamp |
| updated_at | Timestamp |

### 10.9 sale_items

| Field | Keterangan |
| --- | --- |
| id | ID detail |
| sale_id | Penjualan |
| item_id | Barang |
| quantity | Jumlah |
| unit_price | Harga satuan |
| subtotal | Total baris |

### 10.10 cash_entries

| Field | Keterangan |
| --- | --- |
| id | ID kas |
| entry_date | Tanggal |
| entry_type | income / expense |
| reference_type | Referensi modul |
| reference_id | ID referensi |
| amount | Nilai |
| description | Keterangan |
| created_by | User |
| validated_by | Manager |
| validation_status | draft / validated / rejected |

### 10.11 employees

| Field | Keterangan |
| --- | --- |
| id | ID karyawan |
| employee_code | Kode karyawan |
| name | Nama |
| position | Jabatan |
| phone | Nomor HP |
| address | Alamat |
| hire_date | Tanggal masuk |
| employment_status | Aktif / nonaktif |
| created_at | Timestamp |
| updated_at | Timestamp |

### 10.12 attendances

| Field | Keterangan |
| --- | --- |
| id | ID absensi |
| employee_id | Karyawan |
| attendance_date | Tanggal |
| status | Hadir / izin / cuti / sakit / alfa |
| check_in_time | Jam masuk |
| check_out_time | Jam pulang |
| notes | Catatan |
| created_by | User |

### 10.13 audit_logs

| Field | Keterangan |
| --- | --- |
| id | ID log |
| user_id | Pelaku |
| action | Nama aksi |
| module | Modul |
| reference_type | Jenis data |
| reference_id | ID data |
| old_values | Data lama |
| new_values | Data baru |
| ip_address | IP |
| user_agent | Device / browser |
| created_at | Timestamp |

---

## 11. Kebutuhan Non-Fungsional

### 11.1 Keamanan

1. Password disimpan dengan hash aman.
2. Seluruh endpoint dibatasi autentikasi dan permission.
3. Aksi penting dicatat di audit log.
4. Hapus data sensitif sebaiknya memakai soft delete atau arsip.

### 11.2 Performa

1. Daftar barang harus mendukung pencarian dan pagination.
2. Dashboard tidak boleh mengambil query berat tanpa agregasi.
3. Laporan harus bisa difilter per tanggal.

### 11.3 Usability

1. Menu mengikuti role.
2. Form sederhana dan konsisten.
3. Validasi error jelas.
4. Tabel mendukung sort, filter, dan pencarian.

### 11.4 Backup dan Export

1. Data penting dapat diexport ke Excel atau PDF.
2. Backup database dilakukan berkala di level server.

---

## 12. Prioritas Fitur

### Must Have

1. Login dan logout
2. Manajemen user dan role
3. Dashboard dasar
4. Master barang
5. Supplier
6. Barang masuk
7. Stok dan riwayat stok
8. Penjualan
9. Keuangan dasar
10. Laporan dasar
11. Audit log dasar

### Should Have

1. Quality control barang
2. Notifikasi stok minimum
3. Invoice atau struk otomatis
4. Absensi dan data karyawan dasar

### Could Have

1. Upload foto barang atau bukti QC
2. Grafik dashboard
3. Riwayat perubahan stok lebih detail
4. Approval berlapis

---

## 13. MVP yang Disarankan

MVP sebaiknya dibangun dalam urutan berikut:

1. Autentikasi dan role permission
2. Manajemen user
3. Master barang dan supplier
4. Barang masuk
5. Stok dan stock movement
6. Penjualan
7. Keuangan dasar
8. Dashboard dan laporan dasar
9. Audit log dasar

**Catatan**

QC dan HRD dapat menyusul setelah modul inti stabil.

---

## 14. Acceptance Criteria MVP

MVP dianggap berhasil jika:

1. User dapat login dan hanya mengakses fitur sesuai role.
2. Superadmin dapat mengelola user dan role.
3. Gudang dapat mengelola barang dan supplier.
4. Barang masuk dapat dicatat dengan benar.
5. Sistem menyimpan riwayat pergerakan stok.
6. Stok bertambah hanya dari proses yang valid.
7. Penjualan mengurangi stok secara otomatis.
8. Staff keuangan dapat mencatat transaksi penjualan dan kas dasar.
9. Manager atau owner dapat melihat laporan dasar.
10. Aktivitas penting tercatat di audit log.

---

## 15. Saran Implementasi Teknis

### Backend Laravel

Disarankan membangun modul:

1. `Auth`
2. `UserManagement`
3. `Catalog`
4. `Supplier`
5. `GoodsReceipt`
6. `Inventory`
7. `Sales`
8. `Finance`
9. `Reporting`
10. `Audit`
11. `HR`

### Frontend Next.js

Disarankan membagi aplikasi menjadi area:

1. Login
2. Dashboard
3. Master Data
4. Gudang
5. Penjualan
6. Keuangan
7. HRD
8. Laporan
9. Audit Log

### API Style

Gunakan pola:

1. REST API
2. Pagination untuk list
3. Filter query pada laporan
4. Form validation terpusat di backend
5. Frontend hanya menangani presentasi dan state UI

---

## 16. Kesimpulan

Dokumen ini **layak dijadikan dasar proyek** dan **cocok dibangun dengan Laravel sebagai backend dan Next.js sebagai frontend**.

Namun, agar implementasi aman dan tidak banyak revisi di tengah jalan, sistem harus dibangun berdasarkan:

1. role generik, bukan nama orang
2. riwayat mutasi stok, bukan hanya angka stok akhir
3. alur approval yang jelas
4. audit log yang konsisten
5. MVP yang fokus pada modul operasional inti lebih dulu

Dengan pendekatan ini, proyek dapat dimulai secara realistis dan bertahap tanpa membuat scope terlalu melebar di fase awal.
