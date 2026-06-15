import { Head, Link, router } from '@inertiajs/react';
import { SquarePen } from 'lucide-react';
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

type SupplierRow = {
    id: number;
    code: string;
    name: string;
    phone: string | null;
    email: string | null;
    is_active: boolean;
};

export default function SuppliersIndex({
    suppliers,
    filters,
}: {
    suppliers: PaginatedResponse<SupplierRow>;
    filters: { search: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [isLoading, setIsLoading] = useState(false);

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setIsLoading(true);
        router.get('/suppliers', { search }, { preserveState: true, preserveScroll: true, onFinish: () => setIsLoading(false) });
    };

    return (
        <>
            <Head title="Pemasok" />
            <div className="flex flex-col gap-6 p-4">
                <Heading
                    title="Pemasok"
                    description="Kelola data master pemasok untuk pengadaan dan persediaan."
                    actions={
                        <Button asChild>
                            <Link href="/suppliers/create">Pemasok baru</Link>
                        </Button>
                    }
                />

                <Card>
                    <CardHeader>
                        <CardTitle>Direktori pemasok</CardTitle>
                        <CardDescription>Cari berdasarkan kode, nama, atau email pemasok.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        <FilterBar value={search} onChange={setSearch} onSubmit={onSearch} placeholder="Cari pemasok..." loading={isLoading} />

                        {suppliers.data.length === 0 ? (
                            <EmptyState
                                title="Pemasok tidak ditemukan"
                                description="Coba kata kunci lain atau tambahkan pemasok ke direktori."
                                action={
                                    <Button asChild>
                                        <Link href="/suppliers/create">Pemasok baru</Link>
                                    </Button>
                                }
                            />
                        ) : (
                            <DataTable>
                                <thead className="bg-muted/40 text-left">
                                    <tr>
                                        <DataTableHeadCell>Kode</DataTableHeadCell>
                                        <DataTableHeadCell>Nama</DataTableHeadCell>
                                        <DataTableHeadCell>Kontak</DataTableHeadCell>
                                        <DataTableHeadCell>Status</DataTableHeadCell>
                                        <DataTableHeadCell className="text-right">Aksi</DataTableHeadCell>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoading ? (
                                        <DataTableSkeletonRows columns={5} rows={4} />
                                    ) : (
                                        suppliers.data.map((supplier) => (
                                            <tr key={supplier.id} className="border-t transition-colors hover:bg-muted/20">
                                                <DataTableCell className="font-medium">{supplier.code}</DataTableCell>
                                                <DataTableCell>{supplier.name}</DataTableCell>
                                                <DataTableCell>
                                                    <div className="flex flex-col gap-1">
                                                        <span>{supplier.phone || '-'}</span>
                                                        <span className="text-muted-foreground">{supplier.email || '-'}</span>
                                                    </div>
                                                </DataTableCell>
                                                <DataTableCell>
                                                    <StatusBadge status={supplier.is_active} />
                                                </DataTableCell>
                                                <DataTableCell className="text-right">
                                                    <Button variant="outline" size="sm" asChild>
                                                        <Link href={`/suppliers/${supplier.id}/edit`}>
                                                            <SquarePen data-icon="inline-start" />
                                                            Ubah
                                                        </Link>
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
                                Menampilkan {suppliers.from ?? 0} sampai {suppliers.to ?? 0} dari {suppliers.total} pemasok
                            </p>
                            <PaginationLinks links={suppliers.links} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

SuppliersIndex.layout = {
    breadcrumbs: [
        {
            title: 'Pemasok',
            href: '/suppliers',
        },
    ],
};
