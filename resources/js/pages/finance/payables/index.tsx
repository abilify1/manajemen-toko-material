import { Head, router } from '@inertiajs/react';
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

type PayableRow = {
    id: number;
    amount: string;
    paid_amount: string;
    due_date: string;
    status: string;
    notes: string | null;
    supplier: { id: number; name: string };
    goodsReceipt: { id: number; receipt_number: string };
};

export default function PayablesIndex({
    payables,
    filters,
}: {
    payables: PaginatedResponse<PayableRow>;
    filters: { status: string };
}) {
    const [status, setStatus] = useState(filters.status);
    const [isLoading, setIsLoading] = useState(false);

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setIsLoading(true);
        router.get('/finance/payables', { status }, { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) });
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Head title="Hutang" />
            <Heading
                title="Hutang pemasok"
                description="Pantau tagihan pemasok beserta jatuh tempo dan status pembayarannya."
            />

            <Card>
                <CardHeader>
                    <CardTitle>Daftar hutang</CardTitle>
                    <CardDescription>Saring hutang berdasarkan status pembayaran.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                    <FilterBar
                        value={status}
                        onChange={setStatus}
                        onSubmit={onSearch}
                        placeholder="Status hutang"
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

                    {payables.data.length === 0 ? (
                        <EmptyState
                            title="Belum ada hutang"
                            description="Coba ubah filter atau tambahkan transaksi hutang."
                            action={<Button>Refresh</Button>}
                        />
                    ) : (
                        <DataTable>
                            <thead className="bg-muted/40 text-left">
                                <tr>
                                    <DataTableHeadCell>No. Receipt</DataTableHeadCell>
                                    <DataTableHeadCell>Supplier</DataTableHeadCell>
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
                                    payables.data.map((payable) => (
                                        <tr key={payable.id} className="border-t transition-colors hover:bg-muted/20">
                                            <DataTableCell className="font-medium">{payable.goodsReceipt.receipt_number}</DataTableCell>
                                            <DataTableCell>{payable.supplier.name}</DataTableCell>
                                            <DataTableCell>{payable.amount}</DataTableCell>
                                            <DataTableCell>{payable.paid_amount}</DataTableCell>
                                            <DataTableCell>
                                                {(Number(payable.amount) - Number(payable.paid_amount)).toLocaleString('id-ID')}
                                            </DataTableCell>
                                            <DataTableCell>{payable.due_date}</DataTableCell>
                                            <DataTableCell>
                                                <StatusBadge status={payable.status} />
                                            </DataTableCell>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </DataTable>
                    )}

                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Menampilkan {payables.from ?? 0} sampai {payables.to ?? 0} dari {payables.total} hutang
                        </p>
                        <PaginationLinks links={payables.links} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

PayablesIndex.layout = { breadcrumbs: [{ title: 'Hutang', href: '/finance/payables' }] };
