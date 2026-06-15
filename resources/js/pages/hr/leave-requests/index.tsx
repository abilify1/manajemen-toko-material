import { Head, Link, router, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { FormEvent, useState } from 'react';
import Heading from '@/components/heading';
import EmptyState from '@/components/empty-state';
import PaginationLinks from '@/components/pagination-links';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable, DataTableCell, DataTableHeadCell } from '@/components/ui/data-table';
import FilterBar from '@/components/ui/filter-bar';
import StatusBadge from '@/components/ui/status-badge';
import type { PaginatedResponse } from '@/types';
import { formatDate } from '@/lib/utils';

export default function HrLeaveRequestsIndex({ leaveRequests, search: initialSearch }: { leaveRequests: PaginatedResponse<{ id: number; request_type: string; start_date: string; end_date: string; status: string }>; search?: string }) {
    const [search, setSearch] = useState(initialSearch ?? '');
    const [isLoading, setIsLoading] = useState(false);
    const permissions = new Set<string>(usePage().props.auth.permissions ?? []);
    const canManage = permissions.has('employees.manage');

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        router.get('/hr/leave-requests', { search }, { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) });
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Head title="Cuti" />
            <Heading
                title="Cuti"
                description="Pantau permintaan cuti karyawan."
                actions={canManage && (
                    <Button asChild>
                        <Link href="/hr/leave-requests/create">
                            <Plus data-icon="inline-start" />
                            Tambah cuti
                        </Link>
                    </Button>
                )}
            />
            <Card>
                <CardHeader>
                    <CardTitle>Permintaan cuti</CardTitle>
                    <CardDescription>Permintaan yang menunggu dan sudah diproses.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                    <FilterBar value={search} onChange={setSearch} onSubmit={onSearch} placeholder="Cari karyawan..." loading={isLoading} />

                    {leaveRequests.data.length === 0 ? (
                        <EmptyState title="Belum ada permintaan cuti" description="Coba ubah filter atau ajukan cuti baru." />
                    ) : (
                        <DataTable>
                            <thead className="bg-muted/40 text-left">
                                <tr>
                                    <DataTableHeadCell>Tipe</DataTableHeadCell>
                                    <DataTableHeadCell>Periode</DataTableHeadCell>
                                    <DataTableHeadCell>Status</DataTableHeadCell>
                                </tr>
                            </thead>
                            <tbody>
                                {leaveRequests.data.map((row: any) => (
                                    <tr key={row.id} className="border-t transition-colors hover:bg-muted/20">
                                        <DataTableCell>{row.request_type}</DataTableCell>
                                        <DataTableCell>{formatDate(row.start_date)} — {formatDate(row.end_date)}</DataTableCell>
                                        <DataTableCell><StatusBadge status={row.status} /></DataTableCell>
                                    </tr>
                                ))}
                            </tbody>
                        </DataTable>
                    )}

                    <div className="flex justify-end">
                        <PaginationLinks links={leaveRequests.links} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

HrLeaveRequestsIndex.layout = { breadcrumbs: [{ title: 'Cuti', href: '/hr/leave-requests' }] };
