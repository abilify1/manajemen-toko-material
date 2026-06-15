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

type CashEntryRow = { id: number; entry_number: string; entry_date: string; entry_type: string; validation_status: string; amount: string | number; description: string | null };
type FinanceReportProps = { cashEntries: PaginatedResponse<CashEntryRow>; filters: { from: string; to: string; entry_type: string; validation_status: string } };

export default function FinanceReport({ cashEntries, filters }: FinanceReportProps) {
    const [from, setFrom] = useState(filters.from);
    const [to, setTo] = useState(filters.to);
    const [entryType, setEntryType] = useState(filters.entry_type);
    const [validationStatus, setValidationStatus] = useState(filters.validation_status);

    const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); router.get('/reports/finance', { from, to, entry_type: entryType, validation_status: validationStatus }, { preserveState: true, preserveScroll: true }); };
    return <div className="p-4"><Head title="Laporan keuangan" /><Heading title="Laporan keuangan" description="Aktivitas entri kas." actions={<Button asChild><Link href={`/reports/finance/export?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&entry_type=${encodeURIComponent(entryType)}&validation_status=${encodeURIComponent(validationStatus)}`}><Download />Ekspor CSV</Link></Button>} /><Card><CardHeader><CardTitle>Keuangan</CardTitle><CardDescription>Saring berdasarkan rentang tanggal, tipe entri, dan status validasi.</CardDescription></CardHeader><CardContent className="flex flex-col gap-6"><FilterBar value={entryType} onChange={setEntryType} onSubmit={submit} placeholder="Tipe entri..." filtersClassName="md:grid-cols-2 xl:grid-cols-4"><input type="date" className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Dari tanggal" /><input type="date" className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={to} onChange={(e) => setTo(e.target.value)} aria-label="Sampai tanggal" /><input className="border-input rounded-md border bg-transparent px-3 py-2 text-sm" value={validationStatus} onChange={(e) => setValidationStatus(e.target.value)} placeholder="Status validasi" aria-label="Status validasi" /></FilterBar>{cashEntries.data.length === 0 ? <EmptyState title="Belum ada entri kas" description="Coba ubah filter." /> : <DataTable><thead className="bg-muted/40 text-left"><tr><DataTableHeadCell>Entri</DataTableHeadCell><DataTableHeadCell>Tanggal</DataTableHeadCell><DataTableHeadCell>Tipe</DataTableHeadCell><DataTableHeadCell>Status</DataTableHeadCell><DataTableHeadCell>Jumlah</DataTableHeadCell></tr></thead><tbody>{cashEntries.data.map((entry: any) => <tr key={entry.id} className="border-t"><DataTableCell>{entry.entry_number}</DataTableCell><DataTableCell>{entry.entry_date}</DataTableCell><DataTableCell>{entry.entry_type}</DataTableCell><DataTableCell>{entry.validation_status}</DataTableCell><DataTableCell>{entry.amount}</DataTableCell></tr>)}</tbody></DataTable>}<PaginationLinks links={cashEntries.links} /></CardContent></Card></div>;
}
