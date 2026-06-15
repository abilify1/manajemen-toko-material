import { Head, Link, router } from '@inertiajs/react';
import { Download } from 'lucide-react';
import { FormEvent, useState } from 'react';
import EmptyState from '@/components/empty-state';
import Heading from '@/components/heading';
import PaginationLinks from '@/components/pagination-links';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import FilterBar from '@/components/ui/filter-bar';
import { DataTable, DataTableCell, DataTableHeadCell } from '@/components/ui/data-table';
import type { PaginatedResponse } from '@/types';

type InventoryItem = {
    id: number;
    code: string;
    name: string;
    current_stock: number;
    is_active: boolean;
};

type InventoryReportProps = { items: PaginatedResponse<InventoryItem>; filters: { search: string; status: string; from: string; to: string } };

export default function InventoryReport({ items, filters }: InventoryReportProps) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [from, setFrom] = useState(filters.from);
    const [to, setTo] = useState(filters.to);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get('/reports/inventory', { search, status, from, to }, { preserveState: true, preserveScroll: true });
    };

    return <div className="p-4"><Head title="Laporan persediaan" /><Heading title="Laporan persediaan" description="Cuplikan stok terkini." actions={<Button asChild><Link href={`/reports/inventory/export?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`}><Download />Ekspor CSV</Link></Button>} /><Card><CardHeader><CardTitle>Persediaan</CardTitle><CardDescription>Saring berdasarkan status stok dan rentang tanggal.</CardDescription></CardHeader><CardContent className="flex flex-col gap-6"><FilterBar value={search} onChange={setSearch} onSubmit={submit} placeholder="Cari kode atau nama..." filtersClassName="md:grid-cols-2 xl:grid-cols-4"><input className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value)} placeholder="Status" aria-label="Status" /><input type="date" className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Dari tanggal" /><input type="date" className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={to} onChange={(e) => setTo(e.target.value)} aria-label="Sampai tanggal" /></FilterBar>{items.data.length === 0 ? <EmptyState title="Belum ada item" description="Coba ubah filter." /> : <DataTable><thead className="bg-muted/40 text-left"><tr><DataTableHeadCell>Kode</DataTableHeadCell><DataTableHeadCell>Nama</DataTableHeadCell><DataTableHeadCell>Stok</DataTableHeadCell><DataTableHeadCell>Status</DataTableHeadCell></tr></thead><tbody>{items.data.map((item: any) => <tr key={item.id} className="border-t"><DataTableCell>{item.code}</DataTableCell><DataTableCell>{item.name}</DataTableCell><DataTableCell>{item.current_stock}</DataTableCell><DataTableCell>{item.is_active ? 'Aktif' : 'Tidak aktif'}</DataTableCell></tr>)}</tbody></DataTable>}<PaginationLinks links={items.links} /></CardContent></Card></div>;
}
