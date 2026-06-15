import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    BarChart3,
    Boxes,
    CheckCircle2,
    ClipboardList,
    LayoutGrid,
    PackageCheck,
    Receipt,
    ShieldCheck,
    Sparkles,
    Truck,
    Warehouse,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { dashboard, login } from '@/routes';

const valueProps = [
    {
        icon: ShieldCheck,
        title: 'Stok lebih akurat',
        description:
            'Catat barang masuk, keluar, dan mutasi stok dalam satu alur yang mudah dipantau.',
    },
    {
        icon: BarChart3,
        title: 'Keputusan lebih cepat',
        description:
            'Ringkasan operasional membantu tim melihat performa penjualan dan persediaan secara cepat.',
    },
    {
        icon: ClipboardList,
        title: 'Siap untuk audit',
        description:
            'Riwayat transaksi, penerimaan, dan penyesuaian tersusun rapi untuk kebutuhan kontrol internal.',
    },
] as const;

const moduleHighlights = [
    {
        icon: Boxes,
        title: 'Inventori material',
        description: 'Kelola stok, kategori, dan ketersediaan barang dengan tampilan yang jelas.',
    },
    {
        icon: Truck,
        title: 'Pemasok & penerimaan',
        description: 'Pantau suplai barang dari pemasok sampai proses penerimaan gudang.',
    },
    {
        icon: PackageCheck,
        title: 'Penjualan cepat',
        description: 'Bantu proses transaksi keluar dengan data yang konsisten dan mudah dicari.',
    },
    {
        icon: Warehouse,
        title: 'Mutasi gudang',
        description: 'Lacak perpindahan material agar stok antar lokasi tetap sinkron.',
    },
    {
        icon: Receipt,
        title: 'Laporan operasional',
        description: 'Sajikan ringkasan harian hingga periodik untuk memantau pergerakan bisnis.',
    },
    {
        icon: LayoutGrid,
        title: 'Kontrol akses',
        description: 'Hak akses tetap terjaga agar tiap peran hanya melihat menu yang relevan.',
    },
] as const;

const operations = [
    {
        label: 'Barang masuk',
        value: 'Langsung tercatat',
        icon: PackageCheck,
    },
    {
        label: 'Stok minimum',
        value: 'Terpantau otomatis',
        icon: ShieldCheck,
    },
    {
        label: 'Laporan harian',
        value: 'Siap dibuka kapan saja',
        icon: BarChart3,
    },
] as const;

export default function Welcome() {
    const { auth } = usePage().props;
    const isAuthenticated = Boolean(auth.user);

    const primaryCta = isAuthenticated
        ? { href: dashboard(), label: 'Buka dasbor' }
        : { href: login(), label: 'Masuk ke sistem' };

    const secondaryCta = isAuthenticated
        ? { href: '#modules', label: 'Lihat modul' }
        : null;

    return (
        <>
            <Head title="TOKO MATERIAL DIMS" />
            <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#fff8ef_0%,#fffdf9_42%,#ffffff_100%)] text-zinc-950 dark:bg-[linear-gradient(180deg,#09090b_0%,#111015_45%,#09090b_100%)] dark:text-zinc-50">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.20),transparent_28%),radial-gradient(circle_at_top_right,rgba(14,165,233,0.12),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(244,63,94,0.10),transparent_24%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.20),transparent_28%),radial-gradient(circle_at_top_right,rgba(15,23,42,0.24),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(251,146,60,0.08),transparent_24%)]" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-300/70 to-transparent dark:via-orange-500/40" />

                <header className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-6 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <AppLogo />
                    </div>

                    <nav className="flex items-center gap-2 sm:gap-3">
                        <a
                            href="#modules"
                            className="hidden rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white md:inline-flex"
                        >
                            Modul
                        </a>
                        {isAuthenticated ? (
                            <Button asChild className="shadow-lg shadow-orange-500/15">
                                <Link href={dashboard()}>Dasbor</Link>
                            </Button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" asChild>
                                    <Link href={login()}>Masuk</Link>
                                </Button>
                            </div>
                        )}
                    </nav>
                </header>

                <main className="relative mx-auto flex w-full max-w-7xl flex-col gap-20 px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-20">
                    <section className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
                        <div className="max-w-2xl space-y-8">
                            <Badge className="w-fit rounded-full border-orange-500/20 bg-orange-500/10 px-3 py-1 text-orange-700 shadow-none dark:border-orange-400/20 dark:bg-orange-400/10 dark:text-orange-200">
                                <Sparkles className="mr-1.5 size-3.5" />
                                Sistem toko material yang lebih rapi
                            </Badge>

                            <div className="space-y-5">
                                <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                                    Kendalikan stok, penjualan, dan alur material
                                    <span className="block text-orange-600 dark:text-orange-400">
                                        dari satu dashboard.
                                    </span>
                                </h1>
                                <p className="max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:text-lg">
                                    TOKO MATERIAL DIMS membantu tim toko memantau
                                    persediaan, penerimaan, transaksi, dan laporan
                                    operasional tanpa tampilan starter-kit yang kaku.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <Button asChild size="lg" className="shadow-xl shadow-orange-500/20">
                                    <Link href={primaryCta.href}>
                                        {primaryCta.label}
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </Button>

                                {secondaryCta && (
                                    <Button variant="outline" size="lg" asChild>
                                        <Link href={secondaryCta.href}>
                                            {secondaryCta.label}
                                        </Link>
                                    </Button>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                                <div className="rounded-full border border-zinc-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                                    <span className="font-semibold text-zinc-950 dark:text-white">
                                        Persediaan
                                    </span>{' '}
                                    lebih mudah dibaca
                                </div>
                                <div className="rounded-full border border-zinc-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                                    <span className="font-semibold text-zinc-950 dark:text-white">
                                        Akses role-based
                                    </span>{' '}
                                    untuk tiap tim
                                </div>
                                <div className="rounded-full border border-zinc-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                                    <span className="font-semibold text-zinc-950 dark:text-white">
                                        Laporan cepat
                                    </span>{' '}
                                    saat dibutuhkan
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-6 rounded-[2rem] bg-orange-500/10 blur-3xl dark:bg-orange-500/15" />
                            <Card className="relative overflow-hidden border-zinc-200/80 bg-white/85 shadow-[0_30px_90px_rgba(15,23,42,0.14)] backdrop-blur dark:border-white/10 dark:bg-zinc-950/80 dark:shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
                                <CardHeader className="border-b border-zinc-200/70 pb-5 dark:border-white/10">
                                    <div className="flex items-center justify-between gap-4">
                                        <div>
                                            <CardDescription className="text-xs uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
                                                Operasional hari ini
                                            </CardDescription>
                                            <CardTitle className="mt-1 text-2xl">
                                                Dasbor alur material
                                            </CardTitle>
                                        </div>
                                        <Badge className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                                            Aktif
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6 p-6">
                                    <div className="grid gap-3 sm:grid-cols-3">
                                        {operations.map((item) => (
                                            <div
                                                key={item.label}
                                                className="rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-4 shadow-sm dark:border-white/10 dark:bg-white/5"
                                            >
                                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-300">
                                                    <item.icon className="size-5" />
                                                </div>
                                                <p className="text-sm font-medium text-zinc-950 dark:text-white">
                                                    {item.label}
                                                </p>
                                                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                                                    {item.value}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="rounded-3xl border border-zinc-200/80 bg-[linear-gradient(180deg,rgba(249,115,22,0.08)_0%,rgba(255,255,255,0.92)_100%)] p-5 dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(249,115,22,0.10)_0%,rgba(9,9,11,0.92)_100%)]">
                                        <div className="flex items-center justify-between gap-4">
                                            <div>
                                                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                                    Ringkasan modul
                                                </p>
                                                <p className="mt-1 text-lg font-semibold">
                                                    Satu tampilan untuk alur kerja inti.
                                                </p>
                                            </div>
                                            <div className="rounded-full border border-orange-500/20 bg-white px-3 py-1 text-sm font-medium text-orange-700 shadow-sm dark:bg-white/5 dark:text-orange-300">
                                                Terkini
                                            </div>
                                        </div>

                                        <div className="mt-4 space-y-3">
                                            {moduleHighlights.slice(0, 3).map((item) => (
                                                <div
                                                    key={item.title}
                                                    className="flex items-start gap-3 rounded-2xl border border-white/60 bg-white/80 p-3 shadow-sm transition-[transform,box-shadow,border-color] duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-orange-500/20 motion-safe:hover:shadow-md dark:border-white/5 dark:bg-black/20"
                                                >
                                                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                                                        <item.icon className="size-4" />
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-zinc-950 dark:text-white">
                                                            {item.title}
                                                        </p>
                                                        <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    <section className="grid gap-4 sm:grid-cols-3">
                        {valueProps.map((item) => (
                            <Card
                                key={item.title}
                                className="border-zinc-200/80 bg-white/80 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
                            >
                                <CardContent className="p-6">
                                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-300">
                                        <item.icon className="size-5" />
                                    </div>
                                    <h2 className="text-lg font-semibold">
                                        {item.title}
                                    </h2>
                                    <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                                        {item.description}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </section>

                    <section id="modules" className="space-y-6">
                        <div className="max-w-2xl space-y-3">
                            <Badge
                                variant="outline"
                                className="rounded-full border-orange-500/20 bg-orange-500/5 px-3 py-1 text-orange-700 dark:text-orange-300"
                            >
                                Sorotan modul
                            </Badge>
                            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                Dirancang untuk alur kerja toko material yang padat.
                            </h2>
                            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-300">
                                Dari penerimaan sampai laporan, setiap modul
                                mengurangi klik yang tidak perlu dan menjaga data
                                tetap konsisten antar tim.
                            </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {moduleHighlights.map((item) => (
                                <Card
                                    key={item.title}
                                    className="group border-zinc-200/80 bg-white/80 transition-[transform,box-shadow,border-color] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-orange-500/20 motion-safe:hover:shadow-lg motion-safe:hover:shadow-orange-500/10 dark:border-white/10 dark:bg-white/5"
                                >
                                    <CardContent className="p-6">
                                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-white transition-colors group-hover:bg-orange-500 dark:bg-white dark:text-zinc-950 dark:group-hover:bg-orange-400">
                                            <item.icon className="size-5" />
                                        </div>
                                        <h3 className="text-lg font-semibold">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                                            {item.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>

                    <section className="overflow-hidden rounded-[2rem] border border-orange-500/15 bg-gradient-to-r from-zinc-950 via-zinc-900 to-orange-900 p-8 text-white shadow-[0_30px_80px_rgba(15,23,42,0.25)] dark:from-black dark:via-zinc-950 dark:to-orange-950 sm:p-10">
                        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                            <div className="space-y-4">
                                <Badge className="rounded-full bg-white/10 px-3 py-1 text-white hover:bg-white/10">
                                    <CheckCircle2 className="mr-1.5 size-3.5" />
                                    Siap dipakai tim operasional
                                </Badge>
                                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                    Mulai kerja lebih cepat dengan dashboard yang
                                    fokus ke alur toko.
                                </h2>
                                <p className="max-w-2xl text-base leading-7 text-white/75">
                                    Masuk untuk melihat dashboard, atau daftar
                                    jika akun registrasi masih dibuka.
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 lg:items-end">
                                <Button asChild size="lg" className="bg-white text-zinc-950 hover:bg-white/90">
                                    <Link href={primaryCta.href}>
                                        {primaryCta.label}
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </Button>
                                {secondaryCta && (
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        asChild
                                        className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                                    >
                                        <Link href={secondaryCta.href}>
                                            {secondaryCta.label}
                                        </Link>
                                    </Button>
                                )}
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}
