import { Head, Link, router, usePage } from '@inertiajs/react';
import { ClipboardPlus } from 'lucide-react';
import { FormEvent, useState } from 'react';
import Heading from '@/components/heading';
import EmptyState from '@/components/empty-state';
import PaginationLinks from '@/components/pagination-links';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import FilterBar from '@/components/ui/filter-bar';
import { DataTable, DataTableCell, DataTableHeadCell, DataTableSkeletonRows } from '@/components/ui/data-table';
import StatusBadge from '@/components/ui/status-badge';
import { formatDate } from '@/lib/utils';
import type { PaginatedResponse } from '@/types';

type GoodsReceiptRow = {
    id: number;
    receipt_number: string;
    receipt_date: string;
    status: string;
    supplier: { id: number; name: string };
    creator: { id: number; name: string };
};

export default function GoodsReceiptsIndex({
    goodsReceipts,
    filters,
}: {
    goodsReceipts: PaginatedResponse<GoodsReceiptRow>;
    filters: { search: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [isLoading, setIsLoading] = useState(false);
    const permissions = new Set<string>(usePage().props.auth.permissions ?? []);
    const canCreate = permissions.has('goods_receipts.create');

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setIsLoading(true);
        router.get('/goods-receipts', { search }, { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) });
    };

    return (
        <>
            <Head title="Penerimaan Barang" />
            <div className="flex flex-col gap-6 p-4">
                <Heading
                    title="Penerimaan Barang"
                    description="Lacak barang masuk dari pemasok sebelum menambah stok jual."
                    actions={
                        canCreate && (
                            <Button asChild>
                                <Link href="/goods-receipts/create">
                                    <ClipboardPlus data-icon="inline-start" />
                                    Penerimaan baru
                                </Link>
                            </Button>
                        )
                    }
                />

                <Card>
                    <CardHeader>
                            <CardTitle>Penerimaan masuk</CardTitle>
                            <CardDescription>Tinjau status penerimaan dan lanjutkan persetujuan QC dari daftar ini.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        <FilterBar
                            value={search}
                            onChange={setSearch}
                            onSubmit={onSearch}
                            placeholder="Cari nomor penerimaan atau pemasok..."
                            loading={isLoading}
                        />

                        {goodsReceipts.data.length === 0 ? (
                            <EmptyState
                                title="Penerimaan tidak ditemukan"
                                description="Coba pencarian lain atau buat penerimaan baru untuk mulai melacak barang masuk."
                                action={
                                    canCreate && (
                                        <Button asChild>
                                            <Link href="/goods-receipts/create">
                                                <ClipboardPlus data-icon="inline-start" />
                                                Penerimaan baru
                                            </Link>
                                        </Button>
                                    )
                                }
                            />
                        ) : (
                            <DataTable>
                                <thead className="bg-muted/40 text-left">
                                    <tr>
                                        <DataTableHeadCell>Penerimaan</DataTableHeadCell>
                                        <DataTableHeadCell>Pemasok</DataTableHeadCell>
                                        <DataTableHeadCell>Tanggal</DataTableHeadCell>
                                        <DataTableHeadCell>Status</DataTableHeadCell>
                                        <DataTableHeadCell>Dibuat oleh</DataTableHeadCell>
                                        <DataTableHeadCell className="text-right">Aksi</DataTableHeadCell>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoading ? (
                                        <DataTableSkeletonRows columns={6} rows={4} />
                                    ) : (
                                        goodsReceipts.data.map((receipt) => (
                                            <tr key={receipt.id} className="border-t transition-colors hover:bg-muted/20">
                                                <DataTableCell className="font-medium">{receipt.receipt_number}</DataTableCell>
                                                <DataTableCell>{receipt.supplier.name}</DataTableCell>
                                                <DataTableCell>{formatDate(receipt.receipt_date)}</DataTableCell>
                                                <DataTableCell>
                                                    <StatusBadge status={receipt.status} />
                                                </DataTableCell>
                                                <DataTableCell>{receipt.creator.name}</DataTableCell>
                                                <DataTableCell className="text-right">
                                                    <Button variant="outline" size="sm" asChild>
                                                        <Link href={`/goods-receipts/${receipt.id}`}>Tinjau</Link>
                                                    </Button>
                                                </DataTableCell>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </DataTable>
                        )}

                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <p className="text-muted-foreground text-sm">
                                Menampilkan {goodsReceipts.from ?? 0} sampai {goodsReceipts.to ?? 0} dari {goodsReceipts.total} penerimaan
                            </p>
                            <PaginationLinks links={goodsReceipts.links} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

GoodsReceiptsIndex.layout = {
    breadcrumbs: [
        { title: 'Penerimaan Barang', href: '/goods-receipts' },
    ],
};
