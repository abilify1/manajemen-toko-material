import { Head, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { FormEvent, useState } from 'react';
import Heading from '@/components/heading';
import PaginationLinks from '@/components/pagination-links';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable, DataTableCell, DataTableHeadCell } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import type { PaginatedResponse } from '@/types';
import { formatDate } from '@/lib/utils';

type MovementRow = {
    id: number;
    movement_type: string;
    quantity: number;
    balance_before: number;
    balance_after: number;
    happened_at: string;
    notes: string | null;
    item: { id: number; code: string; name: string };
    creator: { id: number; name: string };
};

export default function StockMovementsIndex({
    movements,
    filters,
}: {
    movements: PaginatedResponse<MovementRow>;
    filters: { search: string };
}) {
    const [search, setSearch] = useState(filters.search);

    const onSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get('/stock-movements', { search }, { preserveState: true, preserveScroll: true });
    };

    return (
        <>
            <Head title="Mutasi Stok" />
            <div className="flex flex-col gap-6 p-4">
                <Heading title="Mutasi Stok" description="Audit setiap perubahan persediaan melalui linimasa tunggal." />

                <Card>
                    <CardHeader>
                        <CardTitle>Buku besar persediaan</CardTitle>
                        <CardDescription>Lacak stok masuk dan keluar dengan cuplikan saldo.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        <form onSubmit={onSearch} className="flex flex-col gap-3 md:flex-row">
                            <div className="relative flex-1">
                                <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                                <Input
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    className="pl-9"
                                    placeholder="Cari kode barang, nama, atau tipe mutasi..."
                                />
                            </div>
                        </form>

                        <DataTable>
                            <thead className="bg-muted/40 text-left">
                                <tr>
                                    <DataTableHeadCell>Waktu</DataTableHeadCell>
                                    <DataTableHeadCell>Barang</DataTableHeadCell>
                                    <DataTableHeadCell>Tipe</DataTableHeadCell>
                                    <DataTableHeadCell>Qty</DataTableHeadCell>
                                    <DataTableHeadCell>Saldo</DataTableHeadCell>
                                    <DataTableHeadCell>Dibuat oleh</DataTableHeadCell>
                                </tr>
                            </thead>
                            <tbody>
                                {movements.data.map((movement) => (
                                    <tr key={movement.id} className="border-t border-border/70 transition-colors hover:bg-muted/30">
                                        <DataTableCell>{formatDate(movement.happened_at)}</DataTableCell>
                                        <DataTableCell>
                                            <div className="flex flex-col gap-1">
                                                <span className="font-medium">{movement.item.code}</span>
                                                <span className="text-muted-foreground text-xs">{movement.item.name}</span>
                                            </div>
                                        </DataTableCell>
                                        <DataTableCell>
                                            <Badge variant="outline">{movement.movement_type}</Badge>
                                        </DataTableCell>
                                        <DataTableCell>{movement.quantity}</DataTableCell>
                                        <DataTableCell>
                                            <div className="flex flex-col gap-1">
                                                <span>Sebelum {movement.balance_before}</span>
                                                <span className="text-muted-foreground text-xs">Sesudah {movement.balance_after}</span>
                                            </div>
                                        </DataTableCell>
                                        <DataTableCell>{movement.creator.name}</DataTableCell>
                                    </tr>
                                ))}
                            </tbody>
                        </DataTable>

                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <p className="text-muted-foreground text-sm">
                                Menampilkan {movements.from ?? 0} sampai {movements.to ?? 0} dari {movements.total} mutasi
                            </p>
                            <PaginationLinks links={movements.links} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

StockMovementsIndex.layout = {
    breadcrumbs: [
        { title: 'Mutasi Stok', href: '/stock-movements' },
    ],
};
