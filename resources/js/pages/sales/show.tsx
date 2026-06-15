import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import Heading from '@/components/heading';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable, DataTableCell, DataTableHeadCell } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import StatusBadge from '@/components/ui/status-badge';
import { formatDate } from '@/lib/utils';

type SaleItem = {
    id: number;
    quantity: number;
    unit_price: string;
    subtotal_amount: string;
    item: { code: string; name: string; current_stock: number };
};

const paymentMethodLabels: Record<string, string> = {
    cash: 'Tunai',
    bank_transfer: 'Transfer bank',
    card: 'Kartu',
    credit: 'Kredit',
};

const rupiah = new Intl.NumberFormat('id-ID');

export default function SalesShow({
    sale,
}: {
    sale: {
        id: number;
        sale_number: string;
        sale_date: string;
        payment_status: string;
        total_amount: string;
        customer_name: string | null;
        payment_method?: string;
        items: SaleItem[];
    };
}) {
    const form = useForm({ notes: '' });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.post(`/sales/${sale.id}/cancel`);
    };

    return (
        <>
            <Head title={sale.sale_number} />
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4">
                <Heading
                    title={sale.sale_number}
                    description={`Penjualan pada ${formatDate(sale.sale_date)}`}
                    actions={<StatusBadge status={sale.payment_status} />}
                />

                <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
                    <div className="space-y-6">
                        <Card className="border-zinc-200/80 bg-white/85 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
                            <CardHeader className="border-b border-border/60 bg-muted/20">
                                <CardTitle>Ringkasan</CardTitle>
                                <CardDescription>Ikhtisar transaksi dan status pembayaran saat ini.</CardDescription>
                            </CardHeader>
                            <CardContent className="grid gap-4 p-6 sm:grid-cols-2 xl:grid-cols-4">
                                <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
                                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Status</p>
                                    <div className="mt-2">
                                        <StatusBadge status={sale.payment_status} />
                                    </div>
                                </div>
                                <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
                                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Tanggal</p>
                                    <p className="mt-2 font-medium">{formatDate(sale.sale_date)}</p>
                                </div>
                                <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
                                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Pelanggan</p>
                                    <p className="mt-2 font-medium">{sale.customer_name ?? 'Pelanggan umum'}</p>
                                    <p className="mt-1 text-xs text-muted-foreground">{paymentMethodLabels[sale.payment_method ?? 'cash'] ?? 'Tunai'}</p>
                                </div>
                                <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
                                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Total</p>
                                    <p className="mt-2 text-2xl font-semibold">Rp {rupiah.format(Number(sale.total_amount || 0))}</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-zinc-200/80 bg-white/85 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
                            <CardHeader className="border-b border-border/60 bg-muted/20">
                                <CardTitle>Item</CardTitle>
                                <CardDescription>Rincian barang yang keluar dalam transaksi ini.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <DataTable className="border-0 rounded-none shadow-none">
                                    <thead className="bg-muted/40 text-left">
                                        <tr>
                                            <DataTableHeadCell className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Barang</DataTableHeadCell>
                                            <DataTableHeadCell className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Qty</DataTableHeadCell>
                                            <DataTableHeadCell className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Harga</DataTableHeadCell>
                                            <DataTableHeadCell className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Subtotal</DataTableHeadCell>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sale.items.map((line) => (
                                            <tr key={line.id} className="border-t border-border/70 transition-colors hover:bg-muted/30">
                                                <DataTableCell>
                                                    <div className="flex flex-col gap-1">
                                                        <span className="font-medium">
                                                            {line.item.code} — {line.item.name}
                                                        </span>
                                                        <span className="text-xs text-muted-foreground">Stok tersedia {line.item.current_stock}</span>
                                                    </div>
                                                </DataTableCell>
                                                <DataTableCell>{line.quantity}</DataTableCell>
                                                <DataTableCell>Rp {rupiah.format(Number(line.unit_price || 0))}</DataTableCell>
                                                <DataTableCell>Rp {rupiah.format(Number(line.subtotal_amount || 0))}</DataTableCell>
                                            </tr>
                                        ))}
                                    </tbody>
                                </DataTable>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6 xl:sticky xl:top-6 xl:self-start">
                        <Card className="border-zinc-200/80 bg-white/90 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
                            <CardHeader className="border-b border-border/60 bg-muted/20">
                                <CardTitle>Pembatalan</CardTitle>
                                <CardDescription>Tulis alasan singkat sebelum membatalkan penjualan.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 p-6">
                                <form onSubmit={submit} className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="notes">Catatan pembatalan</Label>
                                        <textarea
                                            id="notes"
                                            value={form.data.notes}
                                            onChange={(event) => form.setData('notes', event.target.value)}
                                            placeholder="Opsional: jelaskan alasan pembatalan"
                                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-28 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                                        />
                                    </div>

                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button type="button" variant="destructive" className="w-full" disabled={form.processing}>
                                                Batalkan penjualan
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Batalkan penjualan?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Tindakan ini akan mengembalikan stok barang dan mencatat jejak audit. Pastikan alasan pembatalan sudah diisi.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                                <button type="submit" className="hidden" id="confirm-cancel" />
                                                <AlertDialogAction onClick={() => document.getElementById('confirm-cancel')?.click()}>
                                                    Ya, batalkan
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </form>
                            </CardContent>
                        </Card>

                        <Card className="border-zinc-200/80 bg-white/85 shadow-sm dark:border-white/10 dark:bg-white/5">
                            <CardContent className="space-y-3 p-6 text-sm text-muted-foreground">
                                <p className="font-medium text-foreground">Catatan cepat</p>
                                <p>Pembatalan akan mengembalikan stok dan mencatat jejak audit secara otomatis.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

SalesShow.layout = { breadcrumbs: [{ title: 'Penjualan', href: '/sales' }, { title: 'Rincian', href: '#' }] };
