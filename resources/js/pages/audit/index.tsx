import { Head, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Heading from '@/components/heading';
import EmptyState from '@/components/empty-state';
import PaginationLinks from '@/components/pagination-links';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import FilterBar from '@/components/ui/filter-bar';
import { DataTable, DataTableCell, DataTableHeadCell, DataTableSkeletonRows } from '@/components/ui/data-table';
import type { PaginatedResponse } from '@/types';
import { formatDate } from '@/lib/utils';

type AuditRow = { id: number; module: string; action: string; reference_type: string | null; reference_id: number | null; description: string | null; created_at: string; actor: { id: number; name: string } | null };

export default function AuditIndex({ logs, filters }: { logs: PaginatedResponse<AuditRow>; filters: { action: string; event: string; date: string } }) {
    const [action, setAction] = useState(filters.action);
    const [module, setModule] = useState(filters.event);
    const [date, setDate] = useState(filters.date);
    const [isLoading, setIsLoading] = useState(false);

    const onSearch = (formEvent: FormEvent<HTMLFormElement>) => {
        formEvent.preventDefault();

        setIsLoading(true);
        router.get('/audit', { action, event: module, date }, { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) });
    };

    return (
        <>
            <Head title="Log audit" />
            <div className="flex flex-col gap-6 p-4">
                <Heading title="Log audit" description="Tinjau aktivitas sistem terbaru dan lacak siapa mengubah apa." />

                <Card>
                    <CardHeader>
                        <CardTitle>Jejak aktivitas</CardTitle>
                        <CardDescription>Saring berdasarkan aksi, modul, atau tanggal.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        <FilterBar
                            value={action}
                            onChange={setAction}
                            onSubmit={onSearch}
                            placeholder="Cari aksi..."
                            loading={isLoading}
                            filtersClassName="md:grid-cols-2"
                        >
                            <input
                                className="border-input rounded-md border bg-transparent px-3 py-2 text-sm"
                                placeholder="Modul / peristiwa"
                                aria-label="Modul / peristiwa"
                                value={module}
                                onChange={(e) => setModule(e.target.value)}
                                disabled={isLoading}
                            />
                            <input
                                type="date"
                                className="border-input rounded-md border bg-transparent px-3 py-2 text-sm"
                                aria-label="Tanggal"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                disabled={isLoading}
                            />
                        </FilterBar>

                        {logs.data.length === 0 ? (
                            <EmptyState title="Belum ada log audit" description="Coba ubah filter." />
                        ) : (
                            <DataTable>
                                <thead className="bg-muted/40 text-left">
                                    <tr>
                                        <DataTableHeadCell>Waktu</DataTableHeadCell>
                                        <DataTableHeadCell>Aksi</DataTableHeadCell>
                                        <DataTableHeadCell>Pelaku</DataTableHeadCell>
                                        <DataTableHeadCell>Target</DataTableHeadCell>
                                        <DataTableHeadCell>Catatan</DataTableHeadCell>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoading ? (
                                        <DataTableSkeletonRows columns={5} rows={4} />
                                    ) : (
                                        logs.data.map((log) => (
                                            <tr key={log.id} className="border-t transition-colors hover:bg-muted/20">
                                                <DataTableCell className="text-muted-foreground">{formatDate(log.created_at)}</DataTableCell>
                                                <DataTableCell className="font-medium">
                                                    {log.module}.{log.action}
                                                </DataTableCell>
                                                <DataTableCell>{log.actor?.name ?? 'System'}</DataTableCell>
                                                <DataTableCell>
                                                    {log.reference_type ? `${log.reference_type} #${log.reference_id ?? '-'}` : '-'}
                                                </DataTableCell>
                                                <DataTableCell className="text-muted-foreground">{log.description ?? '-'}</DataTableCell>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </DataTable>
                        )}

                        <div className="flex justify-end">
                            <PaginationLinks links={logs.links} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AuditIndex.layout = { breadcrumbs: [{ title: 'Log audit', href: '/audit' }] };
