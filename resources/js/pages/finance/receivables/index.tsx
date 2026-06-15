import { Head, Link, router } from '@inertiajs/react';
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

type ReceivableRow = {
    id: number;
    customer_name: string;
    amount: string;
    paid_amount: string;
    due_date: string;
    status: string;
    notes: string | null;
    sale: { id: number; sale_number: string };
    creator: { id: number; name: string };
};

export default function ReceivablesIndex({
    receivables,
    filters,
}: {
    receivables: PaginatedResponse<ReceivableRow>;
    filters: { status: string };
}) {
    const [status, setStatus] = useState(filters.status);
    const [isLoading, setIsLoading] = useState(false);

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setIsLoading(true);
        router.get('/finance/receivables', { status }, { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) });
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Head title="Piutang" />
            <Heading
                title="Piutang pelanggan"
                description="Pantau tagihan pelanggan beserta jatuh tempo dan status pembayarannya."
            />

            <Card>
                <CardHeader>
                    <CardTitle>Daftar piutang</CardTitle>
                    <CardDescription>Saring piutang berdasarkan status pembayaran.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                    <FilterBar
                        value={status}
                        onChange={setStatus}
                        onSubmit={onSearch}
                        placeholder="Status piutang"
                        loading={isLoading}
                        filtersClassName="md:grid-cols-1 xl:grid-cols-1"
                    >
                        <input
                            className="border-input rounded-md border bg-transparent px-3 py-2 text-sm"
                            placeholder="Status"
                            aria-label="Status"
                            value={status}
                            onChange={(event) => setStatus(event.target.value)}
                            disabled={isLoading}
                        />
                    </FilterBar>

                    {receivables.data.length === 0 ? (
                        <EmptyState
                            title="Belum ada piutang"
                            description="Coba ubah filter atau tambahkan transaksi piutang."
                            action={<Button>Refresh</Button>}
                        />
                    ) : (
                        <DataTable>
                            <thead className="bg-muted/40 text-left">
                                <tr>
                                    <DataTableHeadCell>No. Sale</DataTableHeadCell>
                                    <DataTableHeadCell>Pelanggan</DataTableHeadCell>
                                    <DataTableHeadCell>Jumlah</DataTableHeadCell>
                                    <DataTableHeadCell>Terbayar</DataTableHeadCell>
                                    <DataTableHeadCell>Sisa</DataTableHeadCell>
                                    <DataTableHeadCell>Jatuh Tempo</DataTableHeadCell>
                                    <DataTableHeadCell>Status</DataTableHeadCell>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoading ? (
                                    <DataTableSkeletonRows columns={6} rows={4} />
                                ) : (
                                    receivables.data.map((receivable) => (
                                        <tr key={receivable.id} className="border-t transition-colors hover:bg-muted/20">
                                            <DataTableCell className="font-medium">{receivable.sale.sale_number}</DataTableCell>
                                            <DataTableCell>{receivable.customer_name}</DataTableCell>
                                            <DataTableCell>{receivable.amount}</DataTableCell>
                                            <DataTableCell>{receivable.paid_amount}</DataTableCell>
                                            <DataTableCell>
                                                {(Number(receivable.amount) - Number(receivable.paid_amount)).toLocaleString('id-ID')}
                                            </DataTableCell>
                                            <DataTableCell>{receivable.due_date}</DataTableCell>
                                            <DataTableCell>
                                                <StatusBadge status={receivable.status} />
                                            </DataTableCell>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </DataTable>
                    )}

                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Menampilkan {receivables.from ?? 0} sampai {receivables.to ?? 0} dari {receivables.total} piutang
                        </p>
                        <PaginationLinks links={receivables.links} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

ReceivablesIndex.layout = { breadcrumbs: [{ title: 'Piutang', href: '/finance/receivables' }] };
