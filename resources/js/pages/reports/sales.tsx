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

type SaleRow = { id: number; sale_number: string; sale_date: string; customer_name: string | null; payment_method: string; payment_status: string; total_amount: string | number };
type SalesReportProps = { sales: PaginatedResponse<SaleRow>; filters: { from: string; to: string; status: string; payment_method: string } };

export default function SalesReport({ sales, filters }: SalesReportProps) {
    const [from, setFrom] = useState(filters.from);
    const [to, setTo] = useState(filters.to);
    const [status, setStatus] = useState(filters.status);
    const [paymentMethod, setPaymentMethod] = useState(filters.payment_method);

    const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); router.get('/reports/sales', { from, to, status, payment_method: paymentMethod }, { preserveState: true, preserveScroll: true }); };
    return <div className="p-4"><Head title="Laporan penjualan" /><Heading title="Laporan penjualan" description="Aktivitas transaksi keluar." actions={<Button asChild><Link href={`/reports/sales/export?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&status=${encodeURIComponent(status)}&payment_method=${encodeURIComponent(paymentMethod)}`}><Download />Ekspor CSV</Link></Button>} /><Card><CardHeader><CardTitle>Penjualan</CardTitle><CardDescription>Saring berdasarkan rentang tanggal, metode pembayaran, dan status.</CardDescription></CardHeader><CardContent className="flex flex-col gap-6"><FilterBar value={status} onChange={setStatus} onSubmit={submit} placeholder="Status..." filtersClassName="md:grid-cols-2 xl:grid-cols-4"><input type="date" className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Dari tanggal" /><input type="date" className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={to} onChange={(e) => setTo(e.target.value)} aria-label="Sampai tanggal" /><input className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} placeholder="Metode pembayaran" aria-label="Metode pembayaran" /></FilterBar>{sales.data.length === 0 ? <EmptyState title="Belum ada penjualan" description="Coba ubah filter." /> : <DataTable><thead className="bg-muted/40 text-left"><tr><DataTableHeadCell>Penjualan</DataTableHeadCell><DataTableHeadCell>Tanggal</DataTableHeadCell><DataTableHeadCell>Pelanggan</DataTableHeadCell><DataTableHeadCell>Metode</DataTableHeadCell><DataTableHeadCell>Status</DataTableHeadCell><DataTableHeadCell>Total</DataTableHeadCell></tr></thead><tbody>{sales.data.map((sale: any) => <tr key={sale.id} className="border-t"><DataTableCell>{sale.sale_number}</DataTableCell><DataTableCell>{formatDate(sale.sale_date)}</DataTableCell><DataTableCell>{sale.customer_name ?? '-'}</DataTableCell><DataTableCell>{sale.payment_method}</DataTableCell><DataTableCell>{sale.payment_status}</DataTableCell><DataTableCell>{sale.total_amount}</DataTableCell></tr>)}</tbody></DataTable>}<PaginationLinks links={sales.links} /></CardContent></Card></div>;
}
