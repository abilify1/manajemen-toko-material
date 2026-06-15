import { Head, Link, router } from '@inertiajs/react';
import { AlertTriangle, Boxes, PackagePlus, ShieldCheck, SquarePen } from 'lucide-react';
import { FormEvent, useState } from 'react';
import Heading from '@/components/heading';
import EmptyState from '@/components/empty-state';
import PaginationLinks from '@/components/pagination-links';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import FilterBar from '@/components/ui/filter-bar';
import { DataTable, DataTableCell, DataTableHeadCell, DataTableSkeletonRows } from '@/components/ui/data-table';
import StatusBadge from '@/components/ui/status-badge';
import type { PaginatedResponse } from '@/types';

type ItemRow = {
    id: number;
    code: string;
    name: string;
    minimum_stock: number;
    current_stock: number;
    requires_qc: boolean;
    is_active: boolean;
    category: { id: number; name: string };
    unit: { id: number; name: string; code: string };
    supplier: { id: number; name: string } | null;
};

export default function ItemsIndex({
    items,
    filters,
    summary,
}: {
    items: PaginatedResponse<ItemRow>;
    filters: { search: string };
    summary: { totalCount: number; lowStockCount: number; activeCount: number; qcCount: number };
}) {
    const [search, setSearch] = useState(filters.search);
    const [isLoading, setIsLoading] = useState(false);

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setIsLoading(true);
        router.get('/items', { search }, { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) });
    };

    const { totalCount, lowStockCount, activeCount, qcCount } = summary ?? { totalCount: 0, lowStockCount: 0, activeCount: 0, qcCount: 0 };

    const summaryCards = [
        {
            label: 'Total barang',
            value: totalCount,
            note: 'Akumulasi seluruh katalog',
            icon: Boxes,
        },
        {
            label: 'Stok menipis',
            value: lowStockCount,
            note: 'Pada data yang sedang tampil',
            icon: AlertTriangle,
        },
        {
            label: 'Aktif',
            value: activeCount,
            note: `${qcCount} item butuh QC di halaman ini`,
            icon: ShieldCheck,
        },
    ];

    return (
        <>
            <Head title="Barang" />
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4">
                <Heading
                    title="Barang"
                    description="Kelola data master barang, stok minimum, dan penanda status dalam satu tampilan yang mudah dipindai."
                    actions={
                        <Button asChild>
                            <Link href="/items/create">
                                <PackagePlus data-icon="inline-start" />
                                Barang baru
                            </Link>
                        </Button>
                    }
                />

                <div className="grid gap-4 md:grid-cols-3">
                    {summaryCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <Card key={card.label} className="border-zinc-200/80 bg-white/80 shadow-sm dark:border-white/10 dark:bg-white/5">
                                <CardContent className="flex items-center justify-between gap-4 p-5">
                                    <div className="space-y-1">
                                        <p className="text-sm text-muted-foreground">{card.label}</p>
                                        <p className="text-2xl font-semibold tracking-tight">{card.value}</p>
                                        <p className="text-xs text-muted-foreground">{card.note}</p>
                                    </div>
                                    <div className="flex size-11 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-300">
                                        <Icon className="size-5" />
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {lowStockCount > 0 && (
                    <Alert className="border-amber-500/20 bg-amber-500/10 text-amber-950 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-50">
                        <AlertTriangle className="text-amber-600 dark:text-amber-300" />
                        <AlertTitle>Stok menipis terdeteksi</AlertTitle>
                        <AlertDescription>
                            {lowStockCount} barang sudah berada pada atau di bawah stok minimum.
                        </AlertDescription>
                    </Alert>
                )}

                <Card className="overflow-hidden border-zinc-200/80 bg-white/85 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
                    <CardHeader className="border-b border-border/60 bg-muted/20">
                        <CardTitle>Katalog barang</CardTitle>
                        <CardDescription>Tinjau stok minimum, harga bawaan, dan penugasan barang.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6 p-6">
                        <FilterBar
                            value={search}
                            onChange={setSearch}
                            onSubmit={onSearch}
                            placeholder="Cari nama, kode, atau pemasok..."
                            loading={isLoading}
                        />

                        {items.data.length === 0 ? (
                            <EmptyState
                                title="Barang tidak ditemukan"
                                description="Coba kata kunci lain atau buat barang baru untuk mengisi katalog dengan data yang lebih rapi."
                                icon={<Boxes className="size-5" />}
                                action={
                                    <Button asChild>
                                        <Link href="/items/create">
                                            <PackagePlus data-icon="inline-start" />
                                            Barang baru
                                        </Link>
                                    </Button>
                                }
                            />
                        ) : (
                            <DataTable>
                                <thead className="bg-muted/40 text-left">
                                    <tr>
                                        <DataTableHeadCell className="whitespace-nowrap text-xs uppercase tracking-[0.18em] text-muted-foreground">Kode</DataTableHeadCell>
                                        <DataTableHeadCell className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Nama</DataTableHeadCell>
                                        <DataTableHeadCell className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Kategori</DataTableHeadCell>
                                        <DataTableHeadCell className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Stok</DataTableHeadCell>
                                        <DataTableHeadCell className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Penanda</DataTableHeadCell>
                                        <DataTableHeadCell className="text-right text-xs uppercase tracking-[0.18em] text-muted-foreground">Aksi</DataTableHeadCell>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoading ? (
                                        <DataTableSkeletonRows columns={6} rows={4} />
                                    ) : (
                                        items.data.map((item) => {
                                            const lowStock = item.current_stock <= item.minimum_stock;

                                            return (
                                                <tr key={item.id} className="border-t border-border/70 transition-colors hover:bg-muted/30">
                                                    <DataTableCell className="font-medium">{item.code}</DataTableCell>
                                                    <DataTableCell>
                                                        <div className="flex flex-col gap-1">
                                                            <span>{item.name}</span>
                                                            <span className="text-xs text-muted-foreground">
                                                                 {item.supplier?.name ?? 'Tidak ada pemasok utama'}
                                                            </span>
                                                        </div>
                                                    </DataTableCell>
                                                    <DataTableCell>
                                                        <div className="flex flex-col gap-1">
                                                            <span>{item.category.name}</span>
                                                            <span className="text-xs text-muted-foreground">{item.unit.name}</span>
                                                        </div>
                                                    </DataTableCell>
                                                    <DataTableCell>
                                                        <div className="flex flex-col gap-1">
                                                            <span>
                                                                {item.current_stock} {item.unit.code}
                                                            </span>
                                                            <span className="text-xs text-muted-foreground">Min {item.minimum_stock}</span>
                                                        </div>
                                                    </DataTableCell>
                                                    <DataTableCell>
                                                        <div className="flex flex-wrap gap-2">
                                                            <StatusBadge status={item.is_active} />
                                                            {item.requires_qc && <StatusBadge status="qc" label="QC" variant="outline" />}
                                                            {lowStock && <StatusBadge status="low stock" label="Low stock" variant="secondary" />}
                                                        </div>
                                                    </DataTableCell>
                                                    <DataTableCell className="text-right">
                                                        <Button variant="outline" size="sm" asChild>
                                                            <Link href={`/items/${item.id}/edit`}>
                                                                <SquarePen data-icon="inline-start" />
                                                                Ubah
                                                            </Link>
                                                        </Button>
                                                    </DataTableCell>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </DataTable>
                        )}

                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <p className="text-muted-foreground text-sm">
                                Menampilkan {items.from ?? 0} sampai {items.to ?? 0} dari {items.total} barang
                            </p>
                            <PaginationLinks links={items.links} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

ItemsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Barang',
            href: '/items',
        },
    ],
};
