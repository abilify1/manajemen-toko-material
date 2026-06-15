# ERD DB Diagram (Bahasa Indonesia) — TOKO MATERIAL DIMS

Dokumen ini berisi:

1. Penjelasan singkat ERD dalam Bahasa Indonesia
2. Kode **DBML** siap tempel ke [dbdiagram.io](https://dbdiagram.io)

> Catatan: nama tabel/kolom tetap teknis (Inggris) agar konsisten dengan kode dan database yang sudah berjalan.

---

## Ringkasan Struktur Data

### 1) Data Master

- `users`: akun pengguna sistem
- `suppliers`: data pemasok
- `item_categories`: kategori barang
- `item_units`: satuan barang
- `items`: master barang + stok + harga default

### 2) Transaksi Operasional

- `goods_receipts` + `goods_receipt_items`: barang masuk dan detailnya
- `sales` + `sale_items`: barang keluar/penjualan dan detailnya
- `stock_movements`: jurnal mutasi stok
- `cash_entries`: catatan kas masuk/keluar

### 3) Kontrol & Pendukung

- `audit_logs`: jejak aktivitas penting pengguna
- `employees`, `attendances`, `leave_requests`: modul SDM dasar

---

## DBML (Nama Tabel & Kolom Bahasa Indonesia)

> Ini khusus dokumentasi/presentasi. **Bukan** skema database runtime saat ini.

```dbml
Project "TOKO MATERIAL DIMS (ID)" {
  database_type: "MySQL"
}

Table pengguna {
  id bigint [pk, increment]
  nama varchar
  email varchar [unique]
  email_terverifikasi_pada datetime
  kata_sandi varchar
  status varchar
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table pemasok {
  id bigint [pk, increment]
  kode varchar [unique]
  nama varchar
  telepon varchar
  email varchar
  alamat text
  catatan_barang_disuplai text
  aktif boolean
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table kategori_barang {
  id bigint [pk, increment]
  nama varchar
  slug varchar [unique]
  aktif boolean
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table satuan_barang {
  id bigint [pk, increment]
  nama varchar
  kode varchar [unique]
  aktif boolean
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table barang {
  id bigint [pk, increment]
  kode varchar [unique]
  nama varchar
  kategori_barang_id bigint
  satuan_barang_id bigint
  pemasok_utama_id bigint
  harga_beli_default decimal
  harga_jual_default decimal
  stok_minimum int
  stok_saat_ini int
  butuh_qc boolean
  aktif boolean
  catatan text
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table penerimaan_barang {
  id bigint [pk, increment]
  nomor_penerimaan varchar [unique]
  tanggal_penerimaan date
  pemasok_id bigint
  status varchar
  catatan text
  dibuat_oleh bigint
  disetujui_oleh bigint
  disetujui_pada datetime
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table detail_penerimaan_barang {
  id bigint [pk, increment]
  penerimaan_barang_id bigint
  barang_id bigint
  jumlah int
  jumlah_diterima int
  jumlah_disetujui int
  harga_beli decimal
  total_baris decimal
  status_qc varchar
  catatan_qc text
  dicek_qc_oleh bigint
  dicek_qc_pada datetime
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table penjualan {
  id bigint [pk, increment]
  nomor_penjualan varchar [unique]
  tanggal_penjualan date
  nama_pelanggan varchar
  subtotal decimal
  diskon decimal
  total decimal
  metode_pembayaran varchar
  status_pembayaran varchar
  catatan text
  dibuat_oleh bigint
  disetujui_oleh bigint
  disetujui_pada datetime
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table detail_penjualan {
  id bigint [pk, increment]
  penjualan_id bigint
  barang_id bigint
  jumlah int
  harga_satuan decimal
  diskon decimal
  subtotal decimal
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table entri_kas {
  id bigint [pk, increment]
  nomor_entri varchar [unique]
  tanggal_entri date
  jenis_entri varchar
  tipe_referensi varchar
  id_referensi bigint
  amount decimal
  deskripsi text
  status_validasi varchar
  dibuat_oleh bigint
  divalidasi_oleh bigint
  divalidasi_pada datetime
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table mutasi_stok {
  id bigint [pk, increment]
  barang_id bigint
  jenis_mutasi varchar
  tipe_sumber varchar
  id_sumber bigint
  jumlah int
  saldo_sebelum int
  saldo_sesudah int
  terjadi_pada datetime
  catatan text
  dibuat_oleh bigint
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table log_audit {
  id bigint [pk, increment]
  pengguna_id bigint
  module varchar
  action varchar
  tipe_referensi varchar
  id_referensi bigint
  deskripsi text
  nilai_lama json
  nilai_baru json
  alamat_ip varchar
  agen_pengguna text
  dibuat_pada datetime
  diperbarui_pada datetime
} 

Table karyawan {
  id bigint [pk, increment]
  kode_karyawan varchar [unique]
  nama varchar
  jabatan varchar
  telepon varchar
  alamat text
  tanggal_masuk date
  status_kepegawaian varchar
  catatan text
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table absensi {
  id bigint [pk, increment]
  karyawan_id bigint
  tanggal_absensi date
  status varchar
  check_in_pada datetime
  check_out_pada datetime
  catatan text
  dibuat_pada datetime
  diperbarui_pada datetime
}

Table pengajuan_cuti {
  id bigint [pk, increment]
  karyawan_id bigint
  jenis_pengajuan varchar
  tanggal_mulai date
  tanggal_selesai date
  status varchar
  alasan text
  dibuat_pada datetime
  diperbarui_pada datetime
}

/* Relasi */
Ref: barang.kategori_barang_id > kategori_barang.id
Ref: barang.satuan_barang_id > satuan_barang.id
Ref: barang.pemasok_utama_id > pemasok.id

Ref: penerimaan_barang.pemasok_id > pemasok.id
Ref: penerimaan_barang.dibuat_oleh > pengguna.id
Ref: penerimaan_barang.disetujui_oleh > pengguna.id

Ref: detail_penerimaan_barang.penerimaan_barang_id > penerimaan_barang.id
Ref: detail_penerimaan_barang.barang_id > barang.id
Ref: detail_penerimaan_barang.dicek_qc_oleh > pengguna.id

Ref: penjualan.dibuat_oleh > pengguna.id
Ref: penjualan.disetujui_oleh > pengguna.id
Ref: detail_penjualan.penjualan_id > penjualan.id
Ref: detail_penjualan.barang_id > barang.id

Ref: entri_kas.dibuat_oleh > pengguna.id
Ref: entri_kas.divalidasi_oleh > pengguna.id

Ref: mutasi_stok.barang_id > barang.id
Ref: mutasi_stok.dibuat_oleh > pengguna.id

Ref: log_audit.pengguna_id > pengguna.id

Ref: absensi.karyawan_id > karyawan.id
Ref: pengajuan_cuti.karyawan_id > karyawan.id
```
