import { Head, Link, router } from '@inertiajs/react';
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
import type { PaginatedResponse } from '@/types';
import { formatDate } from '@/lib/utils';

type PurchaseOrderRow = {
    id: number;
    po_number: string;
    po_date: string;
    status: string;
    total_amount: string;
    supplier: { id: number; name: string };
    creator: { id: number; name: string };
};

export default function PurchaseOrdersIndex({
    purchaseOrders,
    filters,
}: {
    purchaseOrders: PaginatedResponse<PurchaseOrderRow>;
    filters: { search: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [isLoading, setIsLoading] = useState(false);

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        router.get('/purchase-orders', { search }, { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) });
    };

    return (
        <>
            <Head title="Pembelian" />
            <div className="flex flex-col gap-6 p-4">
                <Heading
                    title="Pembelian"
                    description="Kelola permintaan pembelian barang ke pemasok untuk disetujui keuangan."
                    actions={
                        <Button asChild>
                            <Link href="/purchase-orders/create">
                                <ClipboardPlus data-icon="inline-start" />
                                Pembelian baru
                            </Link>
                        </Button>
                    }
                />

                <Card>
                    <CardHeader>
                        <CardTitle>Daftar pembelian</CardTitle>
                        <CardDescription>Pantau status permintaan pembelian dan tindak lanjut dari keuangan.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        <FilterBar
                            value={search}
                            onChange={setSearch}
                            onSubmit={onSearch}
                            placeholder="Cari nomor PO atau pemasok..."
                            loading={isLoading}
                        />

                        {purchaseOrders.data.length === 0 ? (
                            <EmptyState
                                title="Pembelian tidak ditemukan"
                                description="Coba pencarian lain atau buat permintaan pembelian baru."
                                action={
                                    <Button asChild>
                                        <Link href="/purchase-orders/create">
                                            <ClipboardPlus data-icon="inline-start" />
                                            Pembelian baru
                                        </Link>
                                    </Button>
                                }
                            />
                        ) : (
                            <DataTable>
                                <thead className="bg-muted/40 text-left">
                                    <tr>
                                        <DataTableHeadCell>Nomor PO</DataTableHeadCell>
                                        <DataTableHeadCell>Pemasok</DataTableHeadCell>
                                        <DataTableHeadCell>Tanggal</DataTableHeadCell>
                                        <DataTableHeadCell>Total</DataTableHeadCell>
                                        <DataTableHeadCell>Status</DataTableHeadCell>
                                        <DataTableHeadCell>Dibuat oleh</DataTableHeadCell>
                                        <DataTableHeadCell className="text-right">Aksi</DataTableHeadCell>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoading ? (
                                        <DataTableSkeletonRows columns={7} rows={4} />
                                    ) : (
                                        purchaseOrders.data.map((po) => (
                                            <tr key={po.id} className="border-t transition-colors hover:bg-muted/20">
                                                <DataTableCell className="font-medium">{po.po_number}</DataTableCell>
                                                <DataTableCell>{po.supplier.name}</DataTableCell>
                                                <DataTableCell>{formatDate(po.po_date)}</DataTableCell>
                                                <DataTableCell>{Number(po.total_amount).toLocaleString()}</DataTableCell>
                                                <DataTableCell>
                                                    <StatusBadge status={po.status} />
                                                </DataTableCell>
                                                <DataTableCell>{po.creator.name}</DataTableCell>
                                                <DataTableCell className="text-right">
                                                    <Button variant="outline" size="sm" asChild>
                                                        <Link href={`/purchase-orders/${po.id}`}>Tinjau</Link>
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
                                Menampilkan {purchaseOrders.from ?? 0} sampai {purchaseOrders.to ?? 0} dari {purchaseOrders.total} pembelian
                            </p>
                            <PaginationLinks links={purchaseOrders.links} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

PurchaseOrdersIndex.layout = {
    breadcrumbs: [
        { title: 'Pembelian', href: '/purchase-orders' },
    ],
};
