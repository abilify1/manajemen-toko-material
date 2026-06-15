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
import { formatDate } from '@/lib/utils';

type GoodsReceiptRow = { id: number; receipt_number: string; receipt_date: string; supplier: { name: string } | null; status: string };
type GoodsReceiptsReportProps = { goodsReceipts: PaginatedResponse<GoodsReceiptRow>; filters: { from: string; to: string; status: string } };

export default function GoodsReceiptsReport({ goodsReceipts, filters }: GoodsReceiptsReportProps) {
    const [from, setFrom] = useState(filters.from);
    const [to, setTo] = useState(filters.to);
    const [status, setStatus] = useState(filters.status);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get('/reports/goods-receipts', { from, to, status }, { preserveState: true, preserveScroll: true });
    };

    return <div className="p-4"><Head title="Laporan penerimaan barang" /><Heading title="Laporan penerimaan barang" description="Aktivitas penerimaan barang masuk." actions={<Button asChild><Link href={`/reports/goods-receipts/export?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&status=${encodeURIComponent(status)}`}><Download />Ekspor CSV</Link></Button>} /><Card><CardHeader><CardTitle>Penerimaan barang</CardTitle><CardDescription>Saring berdasarkan rentang tanggal dan status.</CardDescription></CardHeader><CardContent className="flex flex-col gap-6"><FilterBar value={status} onChange={setStatus} onSubmit={submit} placeholder="Status..." filtersClassName="md:grid-cols-2 xl:grid-cols-3"><input type="date" className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Dari tanggal" /><input type="date" className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={to} onChange={(e) => setTo(e.target.value)} aria-label="Sampai tanggal" /></FilterBar>{goodsReceipts.data.length === 0 ? <EmptyState title="Belum ada penerimaan" description="Coba ubah filter." /> : <DataTable><thead className="bg-muted/40 text-left"><tr><DataTableHeadCell>Penerimaan</DataTableHeadCell><DataTableHeadCell>Tanggal</DataTableHeadCell><DataTableHeadCell>Pemasok</DataTableHeadCell><DataTableHeadCell>Status</DataTableHeadCell></tr></thead><tbody>{goodsReceipts.data.map((receipt: any) => <tr key={receipt.id} className="border-t"><DataTableCell>{receipt.receipt_number}</DataTableCell><DataTableCell>{formatDate(receipt.receipt_date)}</DataTableCell><DataTableCell>{receipt.supplier.name}</DataTableCell><DataTableCell>{receipt.status}</DataTableCell></tr>)}</tbody></DataTable>}<PaginationLinks links={goodsReceipts.links} /></CardContent></Card></div>;
}
