import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import EmptyState from '@/components/empty-state';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import StatusBadge from '@/components/ui/status-badge';
import { dashboard } from '@/routes';

type DashboardProps = {
    kpis: {
        activeItems: number;
        activeSuppliers: number;
        lowStockItems: number;
        pendingGoodsReceipts: number;
        recentStockMovements: number;
        salesToday: number;
        cashEntriesToday: number;
    };
    recentActivity: {
        goodsReceipts: Array<{ id: number; label: string; meta?: string | null; status: string }>;
        sales: Array<{ id: number; label: string; meta?: string | null; amount: number }>;
        stockMovements: Array<{ id: number; label: string; meta?: string | null; at?: string | null }>;
    };
};

const kpiCards = (kpis: DashboardProps['kpis']) => [
    { label: 'Barang aktif', value: kpis.activeItems },
    { label: 'Pemasok aktif', value: kpis.activeSuppliers },
    { label: 'Stok menipis', value: kpis.lowStockItems },
    { label: 'Penerimaan tertunda', value: kpis.pendingGoodsReceipts },
    { label: 'Mutasi stok (24 jam)', value: kpis.recentStockMovements },
    { label: 'Penjualan hari ini', value: kpis.salesToday },
    { label: 'Entri kas hari ini', value: kpis.cashEntriesToday },
];

export default function Dashboard({ kpis, recentActivity }: DashboardProps) {
    return (
        <>
            <Head title="Dasbor" />
            <div className="flex flex-col gap-6 p-4">
                <Heading title="Dasbor" description="Ringkasan langsung stok, penjualan, dan keuangan dalam sekejap." />

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {kpiCards(kpis).map((card) => (
                        <Card key={card.label} className="gap-2">
                            <CardHeader className="pb-0">
                                <CardDescription>{card.label}</CardDescription>
                                <CardTitle className="text-2xl">{card.value}</CardTitle>
                            </CardHeader>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-6 xl:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Penerimaan barang terbaru</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {recentActivity.goodsReceipts.length === 0 ? <EmptyState title="Belum ada penerimaan terbaru" description="Penerimaan barang akan tampil di sini setelah dibuat." /> : recentActivity.goodsReceipts.map((receipt) => (
                                <div key={receipt.id} className="flex items-center justify-between gap-4 rounded-lg border p-3 text-sm">
                                    <div>
                                        <p className="font-medium">{receipt.label}</p>
                                        <p className="text-muted-foreground">{receipt.meta ?? '—'}</p>
                                    </div>
                                    <StatusBadge status={receipt.status} />
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Penjualan terbaru</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {recentActivity.sales.length === 0 ? <EmptyState title="Belum ada penjualan" description="Penjualan akan tampil di sini setelah transaksi dicatat." /> : recentActivity.sales.map((sale) => (
                                <div key={sale.id} className="flex items-center justify-between gap-4 rounded-lg border p-3 text-sm">
                                    <div>
                                        <p className="font-medium">{sale.label}</p>
                                        <p className="text-muted-foreground">{sale.meta ?? '—'}</p>
                                    </div>
                                    <Badge variant="outline">{sale.amount.toFixed(2)}</Badge>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Mutasi stok terbaru</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {recentActivity.stockMovements.length === 0 ? <EmptyState title="Belum ada mutasi stok" description="Penyesuaian persediaan akan tampil di sini saat stok berubah." /> : recentActivity.stockMovements.map((movement) => (
                                <div key={movement.id} className="rounded-lg border p-3 text-sm">
                                    <p className="font-medium">{movement.label}</p>
                                    <p className="text-muted-foreground">{movement.meta ?? '—'}</p>
                                    <p className="text-muted-foreground text-xs">{movement.at ?? ''}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dasbor',
            href: dashboard(),
        },
    ],
};
