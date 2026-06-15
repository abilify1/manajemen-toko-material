import { Head, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Heading from '@/components/heading';
import EmptyState from '@/components/empty-state';
import PaginationLinks from '@/components/pagination-links';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable, DataTableCell, DataTableHeadCell } from '@/components/ui/data-table';
import FilterBar from '@/components/ui/filter-bar';
import StatusBadge from '@/components/ui/status-badge';
import type { PaginatedResponse } from '@/types';

export default function HrAttendancesIndex({ attendances, search: initialSearch }: { attendances: PaginatedResponse<{ id: number; attendance_date: string; status: string; employee?: { id: number; name: string; employee_code: string } }>; search?: string }) {
    const [search, setSearch] = useState(initialSearch ?? '');
    const [isLoading, setIsLoading] = useState(false);

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        router.get('/hr/attendances', { search }, { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) });
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Head title="Kehadiran" />
            <Heading title="Kehadiran" description="Tinjau catatan kehadiran karyawan." />
            <Card>
                <CardHeader>
                    <CardTitle>Log kehadiran</CardTitle>
                    <CardDescription>Entri kehadiran terbaru.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                    <FilterBar value={search} onChange={setSearch} onSubmit={onSearch} placeholder="Cari karyawan..." loading={isLoading} />

                    {attendances.data.length === 0 ? (
                        <EmptyState title="Belum ada catatan kehadiran" description="Coba ubah filter atau catat kehadiran baru." />
                    ) : (
                        <DataTable>
                            <thead className="bg-muted/40 text-left">
                                <tr>
                                    <DataTableHeadCell>Tanggal</DataTableHeadCell>
                                    <DataTableHeadCell>Status</DataTableHeadCell>
                                    <DataTableHeadCell>Karyawan</DataTableHeadCell>
                                </tr>
                            </thead>
                            <tbody>
                                {attendances.data.map((row: any) => (
                                    <tr key={row.id} className="border-t transition-colors hover:bg-muted/20">
                                        <DataTableCell>{row.attendance_date}</DataTableCell>
                                        <DataTableCell><StatusBadge status={row.status} /></DataTableCell>
                                        <DataTableCell>{row.employee?.name ?? row.employee_id}</DataTableCell>
                                    </tr>
                                ))}
                            </tbody>
                        </DataTable>
                    )}

                    <div className="flex justify-end">
                        <PaginationLinks links={attendances.links} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

HrAttendancesIndex.layout = { breadcrumbs: [{ title: 'Kehadiran', href: '/hr/attendances' }] };
