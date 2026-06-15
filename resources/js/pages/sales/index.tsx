import { Link } from '@inertiajs/react';
import EmptyState from '@/components/empty-state';
import Heading from '@/components/heading';
import PaginationLinks from '@/components/pagination-links';
import { DataTable, DataTableCell, DataTableHeadCell } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import StatusBadge from '@/components/ui/status-badge';
import { formatDate } from '@/lib/utils';

export default function SalesIndex({ sales }: { sales: { data: Array<{ id: number; sale_number: string; sale_date: string; customer_name: string | null; total_amount: string; payment_status: string; payment_method: string }>; links: Array<{ url: string | null; label: string; active: boolean }> } }) {
    return (
        <div className="flex flex-col gap-6 p-4">
            <Heading
                title="Penjualan"
                description="Pantau transaksi keluar dan dampaknya pada persediaan."
                actions={
                    <Button asChild>
                        <Link href="/sales/create">Penjualan baru</Link>
                    </Button>
                }
            />
            <Card>
                <CardHeader>
                    <CardTitle>Penjualan terbaru</CardTitle>
                    <CardDescription>Tinjau status penjualan, total, dan detail pelanggan.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                    {sales.data.length === 0 ? (
                        <EmptyState
                            title="Belum ada penjualan"
                            description="Buat penjualan pertama untuk mulai mencatat transaksi keluar."
                            action={
                                <Button asChild>
                                    <Link href="/sales/create">Penjualan baru</Link>
                                </Button>
                            }
                        />
                    ) : (
                        <DataTable>
                            <thead className="bg-muted/40 text-left">
                                <tr>
                                    <DataTableHeadCell>Penjualan</DataTableHeadCell>
                                    <DataTableHeadCell>Tanggal</DataTableHeadCell>
                                    <DataTableHeadCell>Pelanggan</DataTableHeadCell>
                                    <DataTableHeadCell>Status</DataTableHeadCell>
                                    <DataTableHeadCell>Metode</DataTableHeadCell>
                                    <DataTableHeadCell>Total</DataTableHeadCell>
                                    <DataTableHeadCell className="text-right">Aksi</DataTableHeadCell>
                                </tr>
                            </thead>
                            <tbody>
                                {sales.data.map((sale) => (
                                    <tr key={sale.id} className="border-t transition-colors hover:bg-muted/20">
                                        <DataTableCell className="font-medium">{sale.sale_number}</DataTableCell>
                                        <DataTableCell>{formatDate(sale.sale_date)}</DataTableCell>
                                        <DataTableCell>{sale.customer_name ?? '-'}</DataTableCell>
                                        <DataTableCell>
                                            <StatusBadge status={sale.payment_status} />
                                        </DataTableCell>
                                        <DataTableCell>{sale.payment_method}</DataTableCell>
                                        <DataTableCell>{sale.total_amount}</DataTableCell>
                                        <DataTableCell className="text-right">
                                            <Button variant="outline" size="sm" asChild>
                                                <Link href={`/sales/${sale.id}`}>Lihat</Link>
                                            </Button>
                                        </DataTableCell>
                                    </tr>
                                ))}
                            </tbody>
                        </DataTable>
                    )}

                    <div className="flex justify-end">
                        <PaginationLinks links={sales.links} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

SalesIndex.layout = { breadcrumbs: [{ title: 'Penjualan', href: '/sales' }] };
