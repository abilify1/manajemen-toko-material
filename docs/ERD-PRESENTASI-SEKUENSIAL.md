# Presentasi ERD Sekuensial — TOKO MATERIAL DIMS (ID)

Dokumen ini menjelaskan ERD secara **urut/alur (sekuensial)** agar mudah dipresentasikan ke tim non-teknis dan teknis.

---

## 0) Cara Membaca Dokumen Ini

Urutan penjelasan mengikuti alur bisnis harian toko material:

1. Siapa yang menjalankan sistem
2. Data master yang jadi fondasi
3. Barang masuk
4. Barang keluar (penjualan)
5. Kas/keuangan
6. Mutasi stok (ledger)
7. Audit aktivitas
8. SDM (karyawan, absensi, cuti)

Dengan urutan ini, audiens bisa paham **“data mengalir dari mana ke mana”**.

---

## 1) Aktor Sistem: `pengguna`

Tabel `pengguna` adalah pusat identitas user aplikasi.

Kolom penting:

- `id`
- `nama`
- `email`
- `status`

Peran `pengguna` dalam sistem:

- membuat dokumen operasional
- menyetujui dokumen
- melakukan validasi kas
- menjadi jejak pelaku pada log audit

Relasi utama:

- `penerimaan_barang.dibuat_oleh -> pengguna.id`
- `penerimaan_barang.disetujui_oleh -> pengguna.id`
- `detail_penerimaan_barang.dicek_qc_oleh -> pengguna.id`
- `penjualan.dibuat_oleh -> pengguna.id`
- `penjualan.disetujui_oleh -> pengguna.id`
- `entri_kas.dibuat_oleh -> pengguna.id`
- `entri_kas.divalidasi_oleh -> pengguna.id`
- `mutasi_stok.dibuat_oleh -> pengguna.id`
- `log_audit.pengguna_id -> pengguna.id`

---

## 2) Fondasi Data Master

## 2.1 `pemasok`

Menyimpan data vendor/supplier.

- Kunci unik: `kode`
- Digunakan oleh:
  - `barang.pemasok_utama_id`
  - `penerimaan_barang.pemasok_id`

## 2.2 `kategori_barang`

Pengelompokan barang agar laporan dan pengelolaan lebih terstruktur.

- Kunci unik: `slug`
- Relasi: `barang.kategori_barang_id`

## 2.3 `satuan_barang`

Satuan ukur barang (sak, batang, liter, dll).

- Kunci unik: `kode`
- Relasi: `barang.satuan_barang_id`

## 2.4 `barang`

Inti master inventori.

Kolom bisnis penting:

- `harga_beli_default`, `harga_jual_default`
- `stok_minimum`, `stok_saat_ini`
- `butuh_qc`

Relasi:

- ke kategori, satuan, pemasok utama
- dipakai di detail penerimaan dan detail penjualan
- punya histori `mutasi_stok`

---

## 3) Alur Barang Masuk (Inbound)

## 3.1 Header dokumen: `penerimaan_barang`

Mewakili 1 dokumen penerimaan dari supplier.

Kolom penting:

- `nomor_penerimaan` (unik)
- `tanggal_penerimaan`
- `pemasok_id`
- `status`
- `dibuat_oleh`, `disetujui_oleh`

## 3.2 Detail item: `detail_penerimaan_barang`

Setiap baris item yang diterima ada di tabel ini.

Kolom penting:

- `jumlah`, `jumlah_diterima`, `jumlah_disetujui`
- `harga_beli`, `total_baris`
- `status_qc`, `catatan_qc`

Relasi inti inbound:

- `detail_penerimaan_barang.penerimaan_barang_id -> penerimaan_barang.id`
- `detail_penerimaan_barang.barang_id -> barang.id`

Makna bisnis:

- saat dokumen disetujui, stok akan bertambah (dan dicatat di mutasi)

---

## 4) Alur Barang Keluar (Outbound / Penjualan)

## 4.1 Header dokumen: `penjualan`

Mewakili transaksi penjualan.

Kolom penting:

- `nomor_penjualan` (unik)
- `tanggal_penjualan`
- `subtotal`, `diskon`, `total`
- `metode_pembayaran`, `status_pembayaran`
- `dibuat_oleh`, `disetujui_oleh`

## 4.2 Detail item: `detail_penjualan`

Baris item yang dijual.

Kolom penting:

- `barang_id`
- `jumlah`
- `harga_satuan`, `diskon`, `subtotal`

Relasi inti outbound:

- `detail_penjualan.penjualan_id -> penjualan.id`
- `detail_penjualan.barang_id -> barang.id`

Makna bisnis:

- saat penjualan diproses, stok berkurang
- perubahan stok tetap terekam di `mutasi_stok`

---

## 5) Alur Keuangan: `entri_kas`

Mencatat kas masuk/keluar.

Kolom penting:

- `nomor_entri` (unik)
- `tanggal_entri`
- `jenis_entri` (income/expense)
- `amount`
- `status_validasi`
- `dibuat_oleh`, `divalidasi_oleh`

Kolom referensi:

- `tipe_referensi`
- `id_referensi`

Makna bisnis:

- entri kas bisa ditautkan ke transaksi sumber jika diperlukan
- ada alur validasi agar kontrol keuangan lebih kuat

---

## 6) Ledger Stok: `mutasi_stok`

Ini adalah buku besar perubahan stok.

Kolom penting:

- `barang_id`
- `jenis_mutasi` (inbound/outbound/adjustment)
- `tipe_sumber`, `id_sumber`
- `jumlah`
- `saldo_sebelum`, `saldo_sesudah`
- `terjadi_pada`

Relasi:

- `mutasi_stok.barang_id -> barang.id`
- `mutasi_stok.dibuat_oleh -> pengguna.id`

Makna bisnis:

- semua perubahan stok harus bisa ditelusuri dari sini

---

## 7) Audit Trail: `log_audit`

Mencatat jejak aktivitas penting aplikasi.

Kolom penting:

- `pengguna_id`
- `module`, `action`
- `tipe_referensi`, `id_referensi`
- `nilai_lama`, `nilai_baru`
- `alamat_ip`, `agen_pengguna`

Relasi:

- `log_audit.pengguna_id -> pengguna.id`

Makna bisnis:

- memudahkan investigasi ketika ada perubahan data
- mendukung kebutuhan audit internal

---

## 8) SDM Dasar

## 8.1 `karyawan`

Master data pegawai.

- `kode_karyawan` (unik)
- `nama`, `jabatan`
- `tanggal_masuk`, `status_kepegawaian`

## 8.2 `absensi`

Catatan hadir harian.

- relasi: `absensi.karyawan_id -> karyawan.id`
- kolom: `tanggal_absensi`, `status`, `check_in_pada`, `check_out_pada`

## 8.3 `pengajuan_cuti`

Catatan pengajuan cuti karyawan.

- relasi: `pengajuan_cuti.karyawan_id -> karyawan.id`
- kolom: `jenis_pengajuan`, `tanggal_mulai`, `tanggal_selesai`, `status`

---

## 9) Peta Relasi Singkat (Cheat Sheet Presentasi)

1. `barang` terhubung ke `kategori_barang`, `satuan_barang`, `pemasok`
2. `penerimaan_barang` -> `detail_penerimaan_barang` -> `barang`
3. `penjualan` -> `detail_penjualan` -> `barang`
4. Semua perubahan stok dipusatkan di `mutasi_stok`
5. Semua aksi penting user dicatat di `log_audit`
6. SDM dipusatkan di `karyawan` lalu turun ke `absensi` dan `pengajuan_cuti`

---

## 10) Narasi Presentasi 3 Menit (Siap Pakai)

> “Struktur data TOKO MATERIAL DIMS dimulai dari data master: barang, pemasok, kategori, dan satuan. Dari sana, alur operasional terbagi jadi dua: inbound lewat penerimaan barang dan outbound lewat penjualan. Semua pergerakan stok dicatat di mutasi stok sebagai buku besar persediaan. Untuk sisi keuangan, entri kas menyimpan kas masuk/keluar beserta status validasi. Setiap aksi penting pengguna direkam pada log audit agar dapat ditelusuri. Di sisi SDM, data karyawan menjadi induk untuk absensi dan pengajuan cuti. Dengan struktur ini, sistem siap mendukung operasional harian yang rapi, terukur, dan audit-ready.”

---

## 11) Catatan Penting

- Dokumen ini untuk **penjelasan/presentasi**.
- Nama tabel dan kolom sudah dibuat versi Bahasa Indonesia sesuai permintaan.
- Jika dipakai untuk implementasi nyata, pastikan sinkron dengan skema database runtime.
