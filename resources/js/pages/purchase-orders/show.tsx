import { Head, router, usePage } from '@inertiajs/react';
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';
import Heading from '@/components/heading';
import EmptyState from '@/components/empty-state';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable, DataTableCell, DataTableHeadCell } from '@/components/ui/data-table';
import StatusBadge from '@/components/ui/status-badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { formatDate } from '@/lib/utils';

type PurchaseOrderItem = {
    id: number;
    item_id: number;
    quantity: number;
    unit_price: string;
    subtotal: string;
    notes: string | null;
    item: { id: number; code: string; name: string; current_stock: number };
};

type PurchaseOrderData = {
    id: number;
    po_number: string;
    po_date: string;
    status: string;
    total_amount: string;
    notes: string | null;
    rejection_reason: string | null;
    created_by: number;
    approved_by: number | null;
    approved_at: string | null;
    rejected_by: number | null;
    rejected_at: string | null;
    supplier: { id: number; name: string };
    creator: { id: number; name: string };
    approver: { id: number; name: string } | null;
    rejector: { id: number; name: string } | null;
    items: PurchaseOrderItem[];
};

export default function PurchaseOrdersShow({
    purchaseOrder,
}: {
    purchaseOrder: PurchaseOrderData;
}) {
    const { auth } = usePage().props;
    const permissions = new Set(auth.permissions ?? []);
    const canApprove = permissions.has('purchase_orders.approve');
    const isPending = purchaseOrder.status === 'pending';

    const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
    const [rejectionReason, setRejectionReason] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onApprove = () => {
        if (!confirm('Setujui permintaan pembelian ini?')) return;
        setIsSubmitting(true);
        router.post(`/purchase-orders/${purchaseOrder.id}/approve`, { action: 'approved' }, {
            preserveScroll: true,
            onFinish: () => setIsSubmitting(false),
        });
    };

    const onReject = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!rejectionReason.trim()) return;
        setIsSubmitting(true);
        router.post(`/purchase-orders/${purchaseOrder.id}/approve`, {
            action: 'rejected',
            rejection_reason: rejectionReason,
        }, {
            preserveScroll: true,
            onFinish: () => {
                setIsSubmitting(false);
                setRejectDialogOpen(false);
            },
        });
    };

    return (
        <>
            <Head title={`PO ${purchaseOrder.po_number}`} />
            <div className="flex flex-col gap-6 p-4">
                <Heading
                    title={`Pembelian ${purchaseOrder.po_number}`}
                    description={`Pemasok: ${purchaseOrder.supplier.name} · ${formatDate(purchaseOrder.po_date)}`}
                    actions={
                        <div className="flex items-center gap-2">
                            <Button variant="outline" asChild>
                                <a href="/purchase-orders">
                                    <ArrowLeft data-icon="inline-start" />
                                    Kembali
                                </a>
                            </Button>
                            {isPending && canApprove && (
                                <>
                                    <Button variant="default" onClick={onApprove} disabled={isSubmitting}>
                                        <CheckCircle data-icon="inline-start" />
                                        Setujui
                                    </Button>
                                    <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
                                        <DialogTrigger asChild>
                                            <Button variant="destructive" disabled={isSubmitting}>
                                                <XCircle data-icon="inline-start" />
                                                Tolak
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Tolak pembelian</DialogTitle>
                                                <DialogDescription>
                                                    Berikan alasan mengapa permintaan pembelian {purchaseOrder.po_number} ditolak.
                                                </DialogDescription>
                                            </DialogHeader>
                                            <form onSubmit={onReject} className="space-y-4">
                                                <div className="grid gap-2">
                                                    <Label htmlFor="rejection_reason">Alasan penolakan</Label>
                                                    <textarea
                                                        id="rejection_reason"
                                                        value={rejectionReason}
                                                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setRejectionReason(e.target.value)}
                                                        placeholder="Jelaskan alasan penolakan..."
                                                        required
                                                        className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-24 w-full rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                                                    />
                                                </div>
                                                <DialogFooter>
                                                    <Button type="button" variant="outline" onClick={() => setRejectDialogOpen(false)}>
                                                        Batal
                                                    </Button>
                                                    <Button type="submit" variant="destructive" disabled={isSubmitting || !rejectionReason.trim()}>
                                                        Konfirmasi tolak
                                                    </Button>
                                                </DialogFooter>
                                            </form>
                                        </DialogContent>
                                    </Dialog>
                                </>
                            )}
                        </div>
                    }
                />

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi pembelian</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Status</span>
                                <StatusBadge status={purchaseOrder.status} />
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Nomor PO</span>
                                <span className="font-medium">{purchaseOrder.po_number}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Tanggal</span>
                                <span>{purchaseOrder.po_date}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Pemasok</span>
                                <span>{purchaseOrder.supplier.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Total</span>
                                <span className="font-medium">{Number(purchaseOrder.total_amount).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Dibuat oleh</span>
                                <span>{purchaseOrder.creator.name}</span>
                            </div>
                            {purchaseOrder.approver && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Disetujui oleh</span>
                                    <span className="text-green-600">{purchaseOrder.approver.name}</span>
                                </div>
                            )}
                            {purchaseOrder.rejector && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Ditolak oleh</span>
                                    <span className="text-red-600">{purchaseOrder.rejector.name}</span>
                                </div>
                            )}
                            {purchaseOrder.rejection_reason && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Alasan ditolak</span>
                                    <span className="text-right max-w-[200px]">{purchaseOrder.rejection_reason}</span>
                                </div>
                            )}
                            {purchaseOrder.notes && (
                                <div>
                                    <span className="text-muted-foreground block mb-1">Catatan</span>
                                    <p className="text-sm">{purchaseOrder.notes}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Item pembelian</CardTitle>
                        <CardDescription>Daftar barang yang diminta dalam pembelian ini.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {purchaseOrder.items.length === 0 ? (
                            <EmptyState title="Tidak ada item" description="Pembelian ini tidak memiliki item." />
                        ) : (
                            <DataTable>
                                <thead className="bg-muted/40 text-left">
                                    <tr>
                                        <DataTableHeadCell>Kode</DataTableHeadCell>
                                        <DataTableHeadCell>Nama barang</DataTableHeadCell>
                                        <DataTableHeadCell>Kuantitas</DataTableHeadCell>
                                        <DataTableHeadCell>Harga satuan</DataTableHeadCell>
                                        <DataTableHeadCell>Subtotal</DataTableHeadCell>
                                    </tr>
                                </thead>
                                <tbody>
                                    {purchaseOrder.items.map((item) => (
                                        <tr key={item.id} className="border-t transition-colors hover:bg-muted/20">
                                            <DataTableCell>{item.item.code}</DataTableCell>
                                            <DataTableCell className="font-medium">{item.item.name}</DataTableCell>
                                            <DataTableCell>{item.quantity}</DataTableCell>
                                            <DataTableCell>{Number(item.unit_price).toLocaleString()}</DataTableCell>
                                            <DataTableCell className="font-medium">{Number(item.subtotal).toLocaleString()}</DataTableCell>
                                        </tr>
                                    ))}
                                </tbody>
                            </DataTable>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

PurchaseOrdersShow.layout = {
    breadcrumbs: [
        { title: 'Pembelian', href: '/purchase-orders' },
    ],
};
