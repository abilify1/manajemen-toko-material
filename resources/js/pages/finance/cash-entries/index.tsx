import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useCallback, useState } from 'react';
import Heading from '@/components/heading';
import EmptyState from '@/components/empty-state';
import PaginationLinks from '@/components/pagination-links';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import FilterBar from '@/components/ui/filter-bar';
import { DataTable, DataTableCell, DataTableHeadCell, DataTableSkeletonRows } from '@/components/ui/data-table';
import StatusBadge from '@/components/ui/status-badge';
import type { PaginatedResponse } from '@/types';

type CashEntryRow = {
    id: number;
    entry_number: string;
    entry_date: string;
    entry_type: string;
    amount: string;
    description: string;
    validation_status: string;
    creator: { id: number; name: string };
    validator: { id: number; name: string } | null;
};

export default function CashEntriesIndex({
    cashEntries,
    filters,
}: {
    cashEntries: PaginatedResponse<CashEntryRow>;
    filters: { date: string; from: string; to: string; entry_type: string; validation_status: string };
}) {
    const [date, setDate] = useState(filters.date);
    const [from, setFrom] = useState(filters.from);
    const [to, setTo] = useState(filters.to);
    const [entryType, setEntryType] = useState(filters.entry_type);
    const [validationStatus, setValidationStatus] = useState(filters.validation_status);
    const [isLoading, setIsLoading] = useState(false);

    const validateEntry = useCallback((id: number) => {
        router.post(`/finance/${id}/validate`, { validation_status: 'validated' }, { preserveState: true, preserveScroll: true });
    }, []);

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setIsLoading(true);
        router.get(
            '/finance',
            { date, from, to, entry_type: entryType, validation_status: validationStatus },
            { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) },
        );
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Head title="Keuangan" />
            <Heading
                title="Entri kas"
                description="Pantau entri kas pemasukan dan pengeluaran beserta status validasinya."
                actions={
                    <Button asChild>
                        <Link href="/finance/create">Entri kas baru</Link>
                    </Button>
                }
            />

            <Card>
                <CardHeader>
                    <CardTitle>Buku kas</CardTitle>
                    <CardDescription>Saring entri berdasarkan tanggal, tipe, dan status validasi.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                    <FilterBar
                        value={date}
                        onChange={setDate}
                        onSubmit={onSearch}
                            placeholder="Tanggal tunggal (YYYY-MM-DD)"
                        loading={isLoading}
                        filtersClassName="md:grid-cols-2 xl:grid-cols-4"
                    >
                        <input
                            type="date"
                            className="border-input rounded-md border bg-transparent px-3 py-2 text-sm"
                            value={from}
                            onChange={(event) => setFrom(event.target.value)}
                            aria-label="Dari tanggal"
                            disabled={isLoading}
                        />
                        <input
                            type="date"
                            className="border-input rounded-md border bg-transparent px-3 py-2 text-sm"
                            value={to}
                            onChange={(event) => setTo(event.target.value)}
                            aria-label="Sampai tanggal"
                            disabled={isLoading}
                        />
                        <input
                            className="border-input rounded-md border bg-transparent px-3 py-2 text-sm"
                            placeholder="Tipe (pemasukan/pengeluaran)"
                            value={entryType}
                            onChange={(event) => setEntryType(event.target.value)}
                            aria-label="Tipe"
                            disabled={isLoading}
                        />
                        <input
                            className="border-input rounded-md border bg-transparent px-3 py-2 text-sm"
                            placeholder="Status validasi"
                            value={validationStatus}
                            onChange={(event) => setValidationStatus(event.target.value)}
                            aria-label="Status validasi"
                            disabled={isLoading}
                        />
                    </FilterBar>

                    {cashEntries.data.length === 0 ? (
                        <EmptyState
                            title="Belum ada entri kas"
                            description="Coba ubah filter atau buat entri baru."
                            action={
                                <Button asChild>
                                    <Link href="/finance/create">Entri kas baru</Link>
                                </Button>
                            }
                        />
                    ) : (
                        <DataTable>
                            <thead className="bg-muted/40 text-left">
                                <tr>
                                    <DataTableHeadCell>Entri</DataTableHeadCell>
                                    <DataTableHeadCell>Tanggal</DataTableHeadCell>
                                    <DataTableHeadCell>Tipe</DataTableHeadCell>
                                    <DataTableHeadCell>Jumlah</DataTableHeadCell>
                                    <DataTableHeadCell>Status</DataTableHeadCell>
                                    <DataTableHeadCell>Dibuat oleh</DataTableHeadCell>
                                    <DataTableHeadCell className="text-right">Aksi</DataTableHeadCell>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoading ? (
                                    <DataTableSkeletonRows columns={7} rows={4} />
                                ) : (
                                    cashEntries.data.map((entry) => (
                                        <tr key={entry.id} className="border-t transition-colors hover:bg-muted/20">
                                            <DataTableCell className="font-medium">{entry.entry_number}</DataTableCell>
                                            <DataTableCell>{entry.entry_date}</DataTableCell>
                                            <DataTableCell>
                                                <StatusBadge
                                                    status={entry.entry_type}
                                                    variant={entry.entry_type === 'income' ? 'default' : 'secondary'}
                                                />
                                            </DataTableCell>
                                            <DataTableCell>{entry.amount}</DataTableCell>
                                            <DataTableCell>
                                                <StatusBadge status={entry.validation_status} />
                                            </DataTableCell>
                                            <DataTableCell>{entry.creator.name}</DataTableCell>
                                            <DataTableCell className="text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button variant="outline" size="sm" asChild>
                                                        <Link href={`/finance/${entry.id}`}>Detail</Link>
                                                    </Button>
                                                    {entry.validation_status !== 'validated' && (
                                                        <Button variant="outline" size="sm" onClick={() => validateEntry(entry.id)}>
                                                            Validasi
                                                        </Button>
                                                    )}
                                                </div>
                                            </DataTableCell>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </DataTable>
                    )}

                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Menampilkan {cashEntries.from ?? 0} sampai {cashEntries.to ?? 0} dari {cashEntries.total} entri
                        </p>
                        <PaginationLinks links={cashEntries.links} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

CashEntriesIndex.layout = { breadcrumbs: [{ title: 'Finance', href: '/finance' }] };
