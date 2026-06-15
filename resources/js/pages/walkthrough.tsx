import { Head } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    ChevronRight,
    Crown,
    Eye,
    FileText,
    Handshake,
    ShieldCheck,
    ShieldHalf,
    ShoppingCart,
    Star,
    Truck,
    UserCheck,
    Users,
    Wallet,
    Warehouse,
    ClipboardList,
    BarChart3,
    ClipboardCheck,
    DollarSign,
    LucideIcon,
} from 'lucide-react';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

type Step = {
    step: number;
    title: string;
    role: string;
    roleIcon: LucideIcon;
    roleColor: string;
    icon: LucideIcon;
    description: string;
    details: string[];
    email: string;
};

const roleMeta: Record<string, { label: string; icon: LucideIcon; color: string; email: string }> = {
    superadmin: { label: 'Super Admin', icon: ShieldCheck, color: 'text-red-600 dark:text-red-400 bg-red-500/10', email: 'admin@material-store.test' },
    warehouse_admin: { label: 'Warehouse Admin', icon: Warehouse, color: 'text-blue-600 dark:text-blue-400 bg-blue-500/10', email: 'warehouse.admin@material-store.test' },
    finance_manager: { label: 'Finance Manager', icon: Wallet, color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10', email: 'finance.manager@material-store.test' },
    qc_staff: { label: 'QC Staff', icon: ClipboardCheck, color: 'text-purple-600 dark:text-purple-400 bg-purple-500/10', email: 'qc.staff@material-store.test' },
    warehouse_manager: { label: 'Warehouse Manager', icon: Star, color: 'text-orange-600 dark:text-orange-400 bg-orange-500/10', email: 'warehouse.manager@material-store.test' },
    finance_staff: { label: 'Finance Staff', icon: DollarSign, color: 'text-teal-600 dark:text-teal-400 bg-teal-500/10', email: 'finance.staff@material-store.test' },
    hr_staff: { label: 'HR Staff', icon: Users, color: 'text-pink-600 dark:text-pink-400 bg-pink-500/10', email: 'hr.staff@material-store.test' },
    hr_manager: { label: 'HR Manager', icon: UserCheck, color: 'text-rose-600 dark:text-rose-400 bg-rose-500/10', email: 'hr.manager@material-store.test' },
    owner: { label: 'Owner', icon: Crown, color: 'text-amber-600 dark:text-amber-400 bg-amber-500/10', email: 'owner@material-store.test' },
};

const steps: Step[] = [
    {
        step: 1,
        title: 'Setup awal sistem',
        role: 'superadmin',
        roleIcon: ShieldCheck,
        roleColor: 'red',
        icon: ShieldCheck,
        description: 'Login sebagai Super Admin untuk mengakses dashboard KPI toko.',
        details: [
            'Lihat dashboard dengan ringkasan: total barang aktif, jumlah pemasok, stok menipis, penerimaan tertunda, penjualan & entri kas hari ini.',
            'Super Admin bisa kelola user dan role (via seeder/database).',
        ],
        email: 'admin@material-store.test',
    },
    {
        step: 2,
        title: 'Persiapan master data',
        role: 'warehouse_admin',
        roleIcon: Warehouse,
        roleColor: 'blue',
        icon: FileText,
        description: 'Warehouse Admin menyiapkan data barang, kategori, satuan, dan pemasok.',
        details: [
            'Tambah barang baru dengan kode, nama, kategori, satuan, harga, stok minimum, dan opsi butuh QC.',
            'Edit harga barang yang sudah ada.',
            'Tambah pemasok baru dengan kode, nama, telepon, email, alamat.',
            'Cari & filter barang di daftar menggunakan kotak pencarian.',
        ],
        email: 'warehouse.admin@material-store.test',
    },
    {
        step: 3,
        title: 'Buat Purchase Order',
        role: 'warehouse_admin',
        roleIcon: Warehouse,
        roleColor: 'blue',
        icon: ShoppingCart,
        description: 'Warehouse Admin membuat permintaan pembelian ke pemasok.',
        details: [
            'Pilih pemasok dan tanggal PO.',
            'Tambah item: pilih barang, kuantitas, harga satuan (otomatis terisi).',
            'Status PO: Menunggu (Pending) — menunggu persetujuan Finance Manager.',
        ],
        email: 'warehouse.admin@material-store.test',
    },
    {
        step: 4,
        title: 'Setujui / Tolak PO',
        role: 'finance_manager',
        roleIcon: Wallet,
        roleColor: 'emerald',
        icon: CheckCircle2,
        description: 'Finance Manager mereview dan memutuskan approval PO.',
        details: [
            'Lihat daftar PO dengan status Menunggu.',
            'Review item & total biaya, lalu Setujui (status → Approved).',
            'Alternatif: Tolak dengan alasan (status → Rejected).',
            'Semua tercatat di Audit Log.',
        ],
        email: 'finance.manager@material-store.test',
    },
    {
        step: 5,
        title: 'Buat Penerimaan Barang',
        role: 'warehouse_admin',
        roleIcon: Warehouse,
        roleColor: 'blue',
        icon: Truck,
        description: 'Warehouse Admin mencatat barang yang diterima dari pemasok.',
        details: [
            'Pilih pemasok dan tanggal penerimaan.',
            'Tambah item dengan qty & harga.',
            'Status GR: Menunggu QC — siap diinspeksi QC Staff.',
        ],
        email: 'warehouse.admin@material-store.test',
    },
    {
        step: 6,
        title: 'Inspeksi & Hasil QC',
        role: 'qc_staff',
        roleIcon: ClipboardCheck,
        roleColor: 'purple',
        icon: ClipboardList,
        description: 'QC Staff memeriksa kondisi barang dan mencatat hasil inspeksi.',
        details: [
            'Lihat GR dengan status Menunggu QC.',
            'Tentukan status per item: Layak (approved), Rusak (damaged), atau Dikembalikan (returned).',
            'Isi kuantitas disetujui dan catatan QC.',
            'Simpan hasil QC untuk ditindaklanjuti Warehouse Manager.',
        ],
        email: 'qc.staff@material-store.test',
    },
    {
        step: 7,
        title: 'Approve Penerimaan → Stok Bertambah',
        role: 'warehouse_manager',
        roleIcon: Star,
        roleColor: 'orange',
        icon: CheckCircle2,
        description: 'Warehouse Manager menyetujui penerimaan sehingga stok otomatis bertambah.',
        details: [
            'Review hasil QC: status, qty disetujui, catatan.',
            'Klik Setujui Penerimaan.',
            'Sistem otomatis: stok bertambah, tercatat di Mutasi Stok (inbound), status GR → Completed, tercatat di Audit Log.',
            'Cek stok barang dan mutasi stok untuk verifikasi.',
        ],
        email: 'warehouse.manager@material-store.test',
    },
    {
        step: 8,
        title: 'Catat Penjualan → Stok Berkurang',
        role: 'finance_staff',
        roleIcon: DollarSign,
        roleColor: 'teal',
        icon: ShoppingCart,
        description: 'Finance Staff mencatat transaksi penjualan ke pelanggan.',
        details: [
            'Buat penjualan: pilih tanggal, nama pelanggan, tambah item dengan qty & harga.',
            'Sistem otomatis: stok berkurang, tercatat di Mutasi Stok (outbound).',
            'Status pembayaran: Belum Lunas.',
            'Lihat detail penjualan dan opsi batalkan (rollback stok).',
        ],
        email: 'finance.staff@material-store.test',
    },
    {
        step: 9,
        title: 'Catat Entri Kas',
        role: 'finance_staff',
        roleIcon: DollarSign,
        roleColor: 'teal',
        icon: Wallet,
        description: 'Finance Staff mencatat pemasukan dan pengeluaran kas.',
        details: [
            'Buat entri kas masuk (Pemasukan) — misal pembayaran dari pelanggan.',
            'Buat entri kas keluar (Pengeluaran) — misal biaya angkut.',
            'Filter entri berdasarkan tanggal, tipe, status validasi.',
        ],
        email: 'finance.staff@material-store.test',
    },
    {
        step: 10,
        title: 'Validasi Keuangan',
        role: 'finance_manager',
        roleIcon: Wallet,
        roleColor: 'emerald',
        icon: CheckCircle2,
        description: 'Finance Manager memvalidasi entri kas untuk pengesahan.',
        details: [
            'Filter entri kas status Draft.',
            'Tinjau detail, lalu Validasi → Approved.',
            'Status berubah menjadi Validated, tercatat di Audit Log.',
            'Lihat laporan keuangan ringkasan pemasukan & pengeluaran.',
        ],
        email: 'finance.manager@material-store.test',
    },
    {
        step: 11,
        title: 'Data Karyawan, Absensi & Cuti',
        role: 'hr_staff',
        roleIcon: Users,
        roleColor: 'pink',
        icon: Users,
        description: 'HR Staff mengelola data karyawan, absensi harian, dan pengajuan cuti.',
        details: [
            'Tambah karyawan baru (kode, nama, jabatan, telepon, alamat).',
            'Input absensi harian per karyawan (Hadir/Sakit/Izin) dengan jam masuk & pulang.',
            'Buat pengajuan cuti untuk karyawan (tipe, tanggal, alasan).',
        ],
        email: 'hr.staff@material-store.test',
    },
    {
        step: 12,
        title: 'Approval Cuti & Pantau Kehadiran',
        role: 'hr_manager',
        roleIcon: UserCheck,
        roleColor: 'rose',
        icon: UserCheck,
        description: 'HR Manager menyetujui cuti dan memantau kehadiran.',
        details: [
            'Lihat pengajuan cuti status Menunggu.',
            'Setujui → status cuti berubah jadi Disetujui.',
            'Pantau data kehadiran lewat menu SDM & Absensi.',
        ],
        email: 'hr.manager@material-store.test',
    },
    {
        step: 13,
        title: 'Pantau Laporan & Audit',
        role: 'owner',
        roleIcon: Crown,
        roleColor: 'amber',
        icon: Eye,
        description: 'Owner memantau seluruh aktivitas toko via laporan dan audit log.',
        details: [
            'Dashboard menampilkan ringkasan KPI toko (view only).',
            'Lihat Laporan Inventaris, Penerimaan, Penjualan, Keuangan — lengkap dengan export.',
            'Lihat Audit Log untuk seluruh aktivitas sistem: siapa melakukan apa.',
        ],
        email: 'owner@material-store.test',
    },
];

const roles = Object.entries(roleMeta);

export default function Walkthrough() {
    const [expandedStep, setExpandedStep] = useState<number | null>(null);
    const [showAllRoles, setShowAllRoles] = useState(false);

    return (
        <>
            <Head title="Alur Aplikasi" />
            <div className="flex flex-col gap-8 p-4">
                <Heading
                    title="Alur End-to-End"
                    description="Panduan berurutan untuk setiap role menjalankan tugasnya dari awal hingga akhir."
                />

                {/* All Roles */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle>Semua Role</CardTitle>
                                <CardDescription>9 role dengan akses berbeda — semua password: <code className="rounded bg-muted px-1.5 py-0.5 text-sm font-mono">password</code></CardDescription>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => setShowAllRoles(!showAllRoles)}>
                                {showAllRoles ? 'Ringkas' : 'Lihat semua'}
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-3">
                            {roles.slice(0, showAllRoles ? undefined : 5).map(([key, meta]) => (
                                <div
                                    key={key}
                                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm shadow-sm ${meta.color} border-transparent`}
                                >
                                    <meta.icon className="size-4 shrink-0" />
                                    <div>
                                        <p className="font-medium">{meta.label}</p>
                                        <p className="text-xs opacity-70">{meta.email}</p>
                                    </div>
                                </div>
                            ))}
                            {!showAllRoles && roles.length > 5 && (
                                <button
                                    onClick={() => setShowAllRoles(true)}
                                    className="flex items-center gap-1.5 rounded-xl border border-dashed px-3.5 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    +{roles.length - 5} lainnya
                                    <ChevronDown className="size-3.5" />
                                </button>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Steps Timeline */}
                <div className="relative">
                    <div className="absolute left-[23px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 hidden md:block" />
                    <div className="flex flex-col gap-6">
                        {steps.map((step, idx) => {
                            const meta = roleMeta[step.role];
                            const isExpanded = expandedStep === step.step;

                            return (
                                <div key={step.step} className="relative md:pl-14">
                                    {/* Step number circle */}
                                    <div className="absolute left-0 top-0 z-10 hidden md:flex size-[46px] shrink-0 items-center justify-center rounded-full border-[3px] border-orange-500 bg-white text-sm font-bold text-orange-600 dark:bg-zinc-950 dark:text-orange-400">
                                        {String(step.step).padStart(2, '0')}
                                    </div>

                                    <Card
                                        className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                                            isExpanded ? 'shadow-md border-orange-500/30' : ''
                                        }`}
                                        onClick={() => setExpandedStep(isExpanded ? null : step.step)}
                                    >
                                        <CardHeader className="pb-3">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex items-start gap-3">
                                                    {/* Mobile step badge */}
                                                    <div className="flex md:hidden size-8 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-sm font-bold text-orange-600 dark:text-orange-400">
                                                        {step.step}
                                                    </div>
                                                    <div className="space-y-1">
                                                        <div className="flex items-center gap-2 flex-wrap">
                                                            <CardTitle className="text-lg">{step.title}</CardTitle>
                                                        </div>
                                                        <div className="flex items-center gap-2 flex-wrap">
                                                            <Badge
                                                                variant="secondary"
                                                                className={`gap-1.5 ${meta.color}`}
                                                            >
                                                                <meta.icon className="size-3" />
                                                                {meta.label}
                                                            </Badge>
                                                            <span className="text-xs text-muted-foreground">{meta.email}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 shrink-0">
                                                    <span className="hidden sm:inline text-xs text-muted-foreground">
                                                        {step.step === 13 ? 'Selesai' : `Langkah ${step.step}`}
                                                    </span>
                                                    {isExpanded ? (
                                                        <ChevronDown className="size-4 text-muted-foreground" />
                                                    ) : (
                                                        <ChevronRight className="size-4 text-muted-foreground" />
                                                    )}
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className={isExpanded ? 'pb-6' : 'pb-3'}>
                                            <p className="text-sm text-muted-foreground">{step.description}</p>

                                            {isExpanded && (
                                                <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {step.details.map((detail, i) => (
                                                            <div
                                                                key={i}
                                                                className="flex w-full items-start gap-2 rounded-lg bg-muted/50 p-3 text-sm"
                                                            >
                                                                <ArrowRight className="mt-0.5 size-3.5 shrink-0 text-orange-500" />
                                                                <span>{detail}</span>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    {/* Flow arrow to next step */}
                                                    {idx < steps.length - 1 && (
                                                        <div className="flex items-center gap-2 pt-1">
                                                            <div className="h-px flex-1 bg-gradient-to-r from-orange-300 to-transparent" />
                                                            <span className="text-xs text-muted-foreground">
                                                                Lanjut ke langkah {step.step + 1}
                                                            </span>
                                                            <ChevronRight className="size-3.5 text-orange-400" />
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Flow Summary */}
                <Card>
                    <CardHeader>
                        <CardTitle>Ringkasan Alur</CardTitle>
                        <CardDescription>Visualisasi alur kerja dari hulu ke hilir</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <div className="flex items-start gap-0 min-w-[900px]">
                                {[
                                    { label: 'Superadmin', icon: ShieldCheck, color: 'red' },
                                    { label: 'Warehouse Admin', icon: Warehouse, color: 'blue' },
                                    { label: 'Finance Manager', icon: Wallet, color: 'emerald' },
                                    { label: 'QC Staff', icon: ClipboardCheck, color: 'purple' },
                                    { label: 'Warehouse Mgr', icon: Star, color: 'orange' },
                                    { label: 'Finance Staff', icon: DollarSign, color: 'teal' },
                                    { label: 'HR', icon: Users, color: 'pink' },
                                    { label: 'Owner', icon: Crown, color: 'amber' },
                                ].map((r, i) => (
                                    <div key={i} className="flex flex-col items-center min-w-[110px]">
                                        <div className={`flex items-center justify-center size-10 rounded-full border-2 ${
                                            r.color === 'red' ? 'border-red-400 text-red-600' :
                                            r.color === 'blue' ? 'border-blue-400 text-blue-600' :
                                            r.color === 'emerald' ? 'border-emerald-400 text-emerald-600' :
                                            r.color === 'purple' ? 'border-purple-400 text-purple-600' :
                                            r.color === 'orange' ? 'border-orange-400 text-orange-600' :
                                            r.color === 'teal' ? 'border-teal-400 text-teal-600' :
                                            r.color === 'pink' ? 'border-pink-400 text-pink-600' :
                                            'border-amber-400 text-amber-600'
                                        }`}>
                                            <r.icon className="size-5" />
                                        </div>
                                        <span className="mt-1 text-[11px] font-medium text-center leading-tight">{r.label}</span>
                                        {i < 7 && <ArrowRight className="size-4 text-muted-foreground/40 mt-1" />}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                { icon: FileText, label: 'Master Data', desc: 'Barang, kategori, satuan, pemasok', color: 'blue' },
                                { icon: ShoppingCart, label: 'Pembelian', desc: 'PO → Approved → GR', color: 'emerald' },
                                { icon: ClipboardCheck, label: 'QC & Stok', desc: 'Inspeksi → Approve → Stok masuk', color: 'purple' },
                                { icon: DollarSign, label: 'Keuangan', desc: 'Penjualan → Kas → Validasi', color: 'teal' },
                            ].map((item, i) => (
                                <div key={i} className="rounded-xl border p-4 space-y-2">
                                    <item.icon className={`size-5 ${
                                        item.color === 'blue' ? 'text-blue-600' :
                                        item.color === 'emerald' ? 'text-emerald-600' :
                                        item.color === 'purple' ? 'text-purple-600' :
                                        'text-teal-600'
                                    }`} />
                                    <p className="text-sm font-medium">{item.label}</p>
                                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Complete E2E Flow Diagram */}
                <Card>
                    <CardHeader>
                        <CardTitle>Diagram Alur End-to-End</CardTitle>
                        <CardDescription>Urutan lengkap dari setup hingga laporan</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <div className="flex flex-col gap-1 min-w-[600px] font-mono text-sm">
                                {[
                                    'Superadmin Setup',
                                    '    ↓',
                                    'Warehouse Admin → Master Barang & Pemasok',
                                    '    ↓',
                                    'Warehouse Admin → Buat Purchase Order (Pending)',
                                    '    ↓',
                                    'Finance Manager → Setujui PO (Approved)',
                                    '    ↓',
                                    'Warehouse Admin → Buat Penerimaan Barang (Menunggu QC)',
                                    '    ↓',
                                    'QC Staff → Inspeksi & Input Hasil QC',
                                    '    ↓',
                                    'Warehouse Manager → Approve Penerimaan → STOK BERTAMBAH',
                                    '    ↓',
                                    'Finance Staff → Catat Penjualan → STOK BERKURANG',
                                    '    ↓',
                                    'Finance Staff → Catat Entri Kas',
                                    '    ↓',
                                    'Finance Manager → Validasi Keuangan',
                                    '    ↓',
                                    'HR Staff → Input Karyawan, Absensi, Cuti',
                                    '    ↓',
                                    'HR Manager → Setujui Cuti',
                                    '    ↓',
                                    'Owner / Siapapun → Lihat Laporan & Audit',
                                ].map((line, i) => (
                                    <div
                                        key={i}
                                        className={`${
                                            line.includes('↓')
                                                ? 'text-muted-foreground/40 pl-4'
                                                : line.startsWith('Superadmin')
                                                  ? 'text-red-600 dark:text-red-400 font-bold'
                                                  : line.startsWith('Warehouse')
                                                    ? 'text-blue-600 dark:text-blue-400'
                                                    : line.startsWith('Finance Manager')
                                                      ? 'text-emerald-600 dark:text-emerald-400'
                                                      : line.startsWith('QC')
                                                        ? 'text-purple-600 dark:text-purple-400'
                                                        : line.startsWith('HR')
                                                          ? 'text-pink-600 dark:text-pink-400'
                                                          : line.startsWith('Owner')
                                                            ? 'text-amber-600 dark:text-amber-400'
                                                            : 'text-foreground'
                                        }`}
                                    >
                                        {line}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Credentials quick reference */}
                <Card>
                    <CardHeader>
                        <CardTitle>Referensi Cepat</CardTitle>
                        <CardDescription>Semua akun dan password untuk testing</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left">
                                        <th className="pb-2 font-medium">Role</th>
                                        <th className="pb-2 font-medium">Email</th>
                                        <th className="pb-2 font-medium">Password</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {roles.map(([key, meta]) => (
                                        <tr key={key} className="border-b last:border-0">
                                            <td className="py-2">
                                                <div className="flex items-center gap-2">
                                                    <meta.icon className="size-4 shrink-0" />
                                                    <span>{meta.label}</span>
                                                </div>
                                            </td>
                                            <td className="py-2 text-muted-foreground">{meta.email}</td>
                                            <td className="py-2"><code className="rounded bg-muted px-2 py-0.5 text-xs">password</code></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Walkthrough.layout = {
    breadcrumbs: [
        { title: 'Alur Aplikasi', href: '/walkthrough' },
    ],
};
