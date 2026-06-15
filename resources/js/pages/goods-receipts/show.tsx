import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatDate } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type GoodsReceipt = {
    id: number;
    receipt_number: string;
    receipt_date: string;
    status: string;
    notes: string | null;
    supplier: { id: number; name: string };
    creator: { id: number; name: string };
    approver?: { id: number; name: string } | null;
    items: Array<{
        id: number;
        quantity: number;
        approved_quantity: number | null;
        purchase_price: string;
        qc_status: string;
        qc_notes: string | null;
        item: { id: number; code: string; name: string; current_stock: number };
    }>;
};

export default function GoodsReceiptsShow({
    goodsReceipt,
}: {
    goodsReceipt: GoodsReceipt;
}) {
    const lineError = (errors: Record<string, string>, lineId: number, field: string) =>
        errors[`items.${lineId}.${field}`];

    const form = useForm({
        items: Object.fromEntries(
            goodsReceipt.items.map((line) => [
                line.id,
                {
                    qc_status: line.qc_status === 'pending' ? 'approved' : line.qc_status,
                    approved_quantity: String(line.approved_quantity ?? line.quantity),
                    qc_notes: line.qc_notes ?? '',
                },
            ]),
        ) as Record<number, { qc_status: string; approved_quantity: string; qc_notes: string }>,
    });

    const [rejectReason, setRejectReason] = useState('');
    const [rejectProcessing, setRejectProcessing] = useState(false);

    const updateLine = (id: number, field: 'qc_status' | 'approved_quantity' | 'qc_notes', value: string) => {
        form.setData('items', {
            ...form.data.items,
            [id]: {
                ...form.data.items[id],
                [field]: value,
            },
        });
    };

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            items: Object.fromEntries(
                Object.entries(data.items).map(([key, value]) => [
                    key,
                    {
                        qc_status: value.qc_status,
                        approved_quantity: Number(value.approved_quantity),
                        qc_notes: value.qc_notes,
                    },
                ]),
            ),
        }));

        form.post(`/goods-receipts/${goodsReceipt.id}/approve`);
    };

    return (
        <>
            <Head title={goodsReceipt.receipt_number} />
            <div className="flex flex-col gap-6 p-4">
                <div className="flex items-start justify-between gap-4">
                    <Heading
                        title={goodsReceipt.receipt_number}
                        description={`Penerimaan dari ${goodsReceipt.supplier.name} pada ${formatDate(goodsReceipt.receipt_date)}`}
                    />
                    <Badge variant={goodsReceipt.status === 'completed' ? 'default' : 'secondary'}>
                        {goodsReceipt.status}
                    </Badge>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Ringkasan penerimaan</CardTitle>
                        <CardDescription>Tinjau kepemilikan dan catatan sebelum menyetujui QC.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                        <div><span className="text-muted-foreground text-sm">Pemasok</span><p>{goodsReceipt.supplier.name}</p></div>
                        <div><span className="text-muted-foreground text-sm">Dibuat oleh</span><p>{goodsReceipt.creator.name}</p></div>
                        <div><span className="text-muted-foreground text-sm">Tanggal penerimaan</span><p>{formatDate(goodsReceipt.receipt_date)}</p></div>
                        <div><span className="text-muted-foreground text-sm">Disetujui oleh</span><p>{goodsReceipt.approver?.name ?? '-'}</p></div>
                        <div className="md:col-span-2"><span className="text-muted-foreground text-sm">Catatan</span><p>{goodsReceipt.notes || '-'}</p></div>
                    </CardContent>
                </Card>

                <form onSubmit={onSubmit} className="flex flex-col gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Tinjauan QC</CardTitle>
                            <CardDescription>Setujui atau tolak setiap baris sebelum stok tersedia.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-4">
                            {goodsReceipt.items.map((line) => (
                                <div key={line.id} className="grid gap-4 rounded-lg border p-4 md:grid-cols-[2fr_1fr_1fr_2fr]">
                                    <div className="space-y-1">
                                        <p className="font-medium">{line.item.code} - {line.item.name}</p>
                                        <p className="text-muted-foreground text-sm">
                                            Diterima {line.quantity} | Stok saat ini {line.item.current_stock}
                                        </p>
                                    </div>
                                <div className="grid gap-2">
                                    <Label>Status</Label>
                                        <Select value={form.data.items[line.id].qc_status} onValueChange={(value) => updateLine(line.id, 'qc_status', value)}>
                                            <SelectTrigger className="w-full">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="approved">Disetujui</SelectItem>
                                                <SelectItem value="damaged">Rusak</SelectItem>
                                                <SelectItem value="returned">Dikembalikan</SelectItem>
                                        </SelectContent>
                                    </Select>
                                        <InputError message={lineError(form.errors as Record<string, string>, line.id, 'qc_status')} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Qty disetujui</Label>
                                        <Input
                                            type="number"
                                            min="0"
                                            max={line.quantity}
                                            value={form.data.items[line.id].approved_quantity}
                                            onChange={(event) => updateLine(line.id, 'approved_quantity', event.target.value)}
                                        />
                                        <InputError message={lineError(form.errors as Record<string, string>, line.id, 'approved_quantity')} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Catatan QC</Label>
                                        <textarea
                                            value={form.data.items[line.id].qc_notes}
                                            onChange={(event) => updateLine(line.id, 'qc_notes', event.target.value)}
                                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-24 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                                        />
                                        <InputError message={lineError(form.errors as Record<string, string>, line.id, 'qc_notes')} />
                                    </div>
                                </div>
                            ))}

                            {goodsReceipt.status !== 'completed' && (
                                <div className="flex justify-end">
                                    <Button type="submit" disabled={form.processing}>
                                        Setujui penerimaan
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </form>

                {goodsReceipt.status !== 'completed' && goodsReceipt.status !== 'cancelled' && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-destructive">Tolak penerimaan</CardTitle>
                            <CardDescription>Menolak akan membatalkan penerimaan ini. Semua barang tidak akan masuk stok.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-3">
                                <Input
                                    placeholder="Alasan penolakan..."
                                    value={rejectReason}
                                    onChange={(e) => setRejectReason(e.target.value)}
                                    className="max-w-md"
                                />
                                <Button
                                    variant="destructive"
                                    disabled={!rejectReason.trim() || rejectProcessing}
                                    onClick={() => {
                                        setRejectProcessing(true);
                                        router.post(`/goods-receipts/${goodsReceipt.id}/reject`, {
                                            rejection_reason: rejectReason,
                                        }, {
                                            onFinish: () => setRejectProcessing(false),
                                        });
                                    }}
                                >
                                    {rejectProcessing ? 'Memproses...' : 'Tolak penerimaan'}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

GoodsReceiptsShow.layout = {
    breadcrumbs: [
        { title: 'Penerimaan Barang', href: '/goods-receipts' },
        { title: 'Tinjau', href: '#' },
    ],
};
