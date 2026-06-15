# ERD TOKO MATERIAL DIMS (Versi Non-Teknis Lengkap)

Dokumen ini menjelaskan struktur data sistem **TOKO MATERIAL DIMS** dengan bahasa sederhana untuk owner, admin operasional, gudang, finance, dan tim non-teknis.

---

## 1. Gambaran Besar (Kenapa ERD ini penting)

Sistem toko material ini dibangun supaya:

1. **Stok akurat** (barang masuk/keluar jelas)
2. **Penjualan tertata** (tidak asal kurang stok)
3. **Keuangan tercatat** (kas masuk/keluar rapi)
4. **Aman dan bisa diaudit** (siapa melakukan apa tercatat)

Singkatnya: ERD adalah peta hubungan antar data supaya sistem tidak kacau saat dipakai harian.

---

## 2. Struktur Data Utama (Bahasa Mudah)

## A. Data Dasar (Master Data)

Ini adalah data pondasi, seperti “kamus utama” toko:

- **Barang**
  - Daftar semua material yang dijual/disimpan
  - Punya stok saat ini, stok minimum, harga beli, harga jual

- **Kategori Barang**
  - Pengelompokan barang (contoh: semen, besi, cat)

- **Satuan**
  - Cara hitung barang (sak, batang, liter, lembar)

- **Pemasok (Supplier)**
  - Data vendor pengirim barang

- **User (Akun Pengguna)**
  - Orang yang mengoperasikan sistem (admin/gudang/finance/dll)

- **Karyawan (HR)**
  - Data pegawai untuk modul SDM

> Kenapa penting? Kalau data dasar berantakan, modul transaksi pasti ikut berantakan.

---

## B. Proses Barang Masuk (Penerimaan)

Saat barang datang dari supplier:

1. Dibuat dokumen **Penerimaan Barang**
2. Di dalamnya ada detail item-item yang diterima
3. Jika perlu, ada proses QC/pengecekan
4. Setelah disetujui, stok barang bertambah
5. Sistem simpan jejak ke **Mutasi Stok**

> Hasilnya: toko tahu barang masuk kapan, dari supplier mana, berapa jumlahnya, dan siapa yang approve.

---

## C. Proses Barang Keluar (Penjualan)

Saat terjadi transaksi penjualan:

1. Dibuat dokumen **Penjualan**
2. Ada detail item yang dijual
3. Sistem cek stok cukup atau tidak
4. Jika cukup, stok otomatis berkurang
5. Sistem catat ke **Mutasi Stok**

Kalau transaksi dibatalkan:

- stok bisa dikembalikan
- jejak pembatalan tetap tersimpan

> Hasilnya: tidak ada pengurangan stok “diam-diam”, semua ada rekam jejak.

---

## D. Catatan Keuangan (Kas)

Modul keuangan menyimpan:

- **Kas Masuk**
- **Kas Keluar**

Setiap entri bisa lewat status:

- Draft
- Disetujui
- Ditolak

> Hasilnya: arus kas bisa dipantau dan divalidasi, bukan sekadar catatan manual.

---

## E. Jejak Audit (Audit Log)

Setiap aksi penting dicatat, misalnya:

- buat/ubah barang
- buat/approve penerimaan barang
- buat/batal penjualan
- buat entri kas

Data yang tercatat:

- siapa yang melakukan
- aksi apa
- data mana yang berubah
- kapan dilakukan

> Hasilnya: kalau ada masalah data, bisa ditelusuri dengan cepat dan objektif.

---

## F. SDM Dasar (HR Basic)

Sudah ada pondasi data:

- Data karyawan
- Absensi
- Pengajuan cuti

> Hasilnya: siap dipakai sebagai dasar pengembangan HR lanjutan.

---

## 3. Hubungan Antar Data (Tanpa Istilah Rumit)

Contoh hubungan penting:

1. **Satu supplier** bisa memasok **banyak barang**
2. **Satu barang** punya **satu kategori** dan **satu satuan**
3. **Satu dokumen penerimaan** berisi **banyak baris item**
4. **Satu dokumen penjualan** berisi **banyak baris item**
5. **Satu barang** bisa punya **banyak riwayat mutasi stok**
6. **Satu user** bisa membuat banyak transaksi
7. **Satu karyawan** bisa punya banyak absensi dan pengajuan cuti

---

## 4. Alur Operasional Nyata di Lapangan

## Skenario 1: Barang Datang

- Gudang input penerimaan
- QC cek barang (jika perlu)
- Approve
- Stok naik
- Riwayat mutasi tercatat

## Skenario 2: Barang Terjual

- Kasir/admin buat transaksi penjualan
- Sistem cek stok
- Jika cukup, stok turun
- Riwayat mutasi tercatat

## Skenario 3: Catat Uang Kas

- Finance input kas masuk/keluar
- Supervisor validasi
- Status berubah sesuai hasil validasi

---

## 5. Manfaat Bisnis Langsung

Dengan struktur data ini, toko dapat:

1. Mengurangi selisih stok
2. Mengetahui barang cepat habis (stok minimum)
3. Mempercepat pembuatan laporan operasional
4. Mempermudah audit internal
5. Mengurangi ketergantungan pada catatan manual

---

## 6. Batasan Saat Ini (Supaya ekspektasi realistis)

Yang sudah kuat:

- inventory dasar
- penerimaan barang
- penjualan
- finance dasar
- audit log
- SDM basic UI

Yang masih bisa ditingkatkan:

- HR lanjutan
- laporan export tingkat lanjut
- otomasi notifikasi
- dashboard KPI yang lebih kaya

---

## 7. Ringkasan Super Singkat

ERD TOKO MATERIAL DIMS sudah menata:

- **siapa** yang bekerja (`users`)
- **apa** yang dikelola (`items`, `suppliers`)
- **barang masuk/keluar** (`goods_receipts`, `sales`)
- **pergerakan stok** (`stock_movements`)
- **arus kas** (`cash_entries`)
- **jejak aksi** (`audit_logs`)
- **dasar SDM** (`employees`, `attendances`, `leave_requests`)

Sehingga operasional toko lebih rapi, terukur, dan mudah diaudit.
