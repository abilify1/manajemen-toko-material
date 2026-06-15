import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import SearchableSelect from '@/components/ui/searchable-select';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type ItemOption = {
    id: number;
    code: string;
    name: string;
    default_sale_price: string;
    current_stock: number;
};

type PaymentMethod = 'cash' | 'bank_transfer' | 'card' | 'credit';

const paymentMethods: Array<{ value: PaymentMethod; label: string; description: string }> = [
    { value: 'cash', label: 'Tunai', description: 'Pembayaran langsung saat transaksi.' },
    { value: 'bank_transfer', label: 'Transfer bank', description: 'Pembayaran melalui rekening toko.' },
    { value: 'card', label: 'Kartu', description: 'Debit atau kartu kredit.' },
    { value: 'credit', label: 'Kredit', description: 'Dicatat sebagai piutang.' },
];

const createEmptyLine = () => ({
    item_id: '',
    quantity: '1',
    unit_price: '0',
    discount_amount: '0',
});

const rupiah = new Intl.NumberFormat('id-ID');

export default function SalesCreate({ formOptions }: { formOptions: { items: ItemOption[] } }) {
    const form = useForm({
        sale_date: new Date().toISOString().slice(0, 10),
        customer_name: '',
        payment_method: 'cash' as PaymentMethod,
        notes: '',
        items: [createEmptyLine()],
    });

    const updateLine = (index: number, field: 'item_id' | 'quantity' | 'unit_price' | 'discount_amount', value: string) => {
        form.setData(
            'items',
            form.data.items.map((line, lineIndex) => (lineIndex === index ? { ...line, [field]: value } : line)),
        );
    };

    const addLine = () => {
        form.setData('items', [...form.data.items, createEmptyLine()]);
    };

    const removeLine = (index: number) => {
        if (form.data.items.length === 1) {
            return;
        }

        form.setData(
            'items',
            form.data.items.filter((_, lineIndex) => lineIndex !== index),
        );
    };

    const onItemChange = (index: number, value: string) => {
        const selectedItem = formOptions.items.find((item) => String(item.id) === value);
        form.setData(
            'items',
            form.data.items.map((line, lineIndex) => {
                if (lineIndex !== index) return line;
                return {
                    ...line,
                    item_id: value,
                    unit_price: selectedItem ? String(selectedItem.default_sale_price) : line.unit_price,
                };
            }),
        );
    };

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            ...data,
            items: data.items.map((line) => ({
                item_id: Number(line.item_id),
                quantity: Number(line.quantity),
                unit_price: Number(line.unit_price),
                discount_amount: Number(line.unit_price) * Number(line.quantity) * Number(line.discount_amount || 0) / 100,
            })),
        }));

        form.post('/sales');
    };

    const estimatedSubtotal = form.data.items.reduce((total, line) => {
        return total + Number(line.quantity || 0) * Number(line.unit_price || 0);
    }, 0);

    const estimatedDiscount = form.data.items.reduce((total, line) => {
        return total + Number(line.unit_price || 0) * Number(line.quantity || 0) * Number(line.discount_amount || 0) / 100;
    }, 0);
    const estimatedTotal = Math.max(estimatedSubtotal - estimatedDiscount, 0);

    return (
        <>
            <Head title="Buat penjualan" />
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4">
                <Heading
                    title="Buat penjualan"
                    description="Catat transaksi keluar dengan alur yang lebih ringkas, jelas, dan mudah dipindai oleh tim kasir."
                />

                <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
                    <div className="space-y-6">
                        <Card className="border-zinc-200/80 bg-white/85 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
                            <CardHeader className="border-b border-border/60 bg-muted/20">
                                <CardTitle>Kepala transaksi</CardTitle>
                                <CardDescription>Lengkapi identitas penjualan sebelum memilih item.</CardDescription>
                            </CardHeader>
                            <CardContent className="grid gap-5 p-6 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="sale_date">Tanggal penjualan</Label>
                                    <Input
                                        id="sale_date"
                                        type="date"
                                        value={form.data.sale_date}
                                        onChange={(event) => form.setData('sale_date', event.target.value)}
                                    />
                                    <InputError message={form.errors.sale_date} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="customer_name">Pelanggan</Label>
                                    <Input
                                        id="customer_name"
                                        value={form.data.customer_name}
                                        onChange={(event) => form.setData('customer_name', event.target.value)}
                                        placeholder="Nama pelanggan atau proyek"
                                    />
                                    <InputError message={form.errors.customer_name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label>Metode pembayaran</Label>
                                    <Select value={form.data.payment_method} onValueChange={(value) => form.setData('payment_method', value as PaymentMethod)}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Pilih metode" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {paymentMethods.map((method) => (
                                                <SelectItem key={method.value} value={method.value}>
                                                    {method.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={form.errors.payment_method} />
                                </div>

                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="notes">Catatan</Label>
                                    <textarea
                                        id="notes"
                                        value={form.data.notes}
                                        onChange={(event) => form.setData('notes', event.target.value)}
                                        placeholder="Opsional: catatan pengiriman, termin, atau instruksi khusus"
                                        className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-24 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                                    />
                                    <InputError message={form.errors.notes} />
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-zinc-200/80 bg-white/85 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
                            <CardHeader className="flex flex-row items-start justify-between gap-4 border-b border-border/60 bg-muted/20">
                                <div className="space-y-1">
                                    <CardTitle>Item penjualan</CardTitle>
                                    <CardDescription>Pilih barang, lalu tim kasir bisa menyesuaikan harga dan diskon per baris.</CardDescription>
                                </div>
                                <Button type="button" variant="outline" onClick={addLine}>
                                    <span className="text-base leading-none">+</span>
                                    Tambah baris
                                </Button>
                            </CardHeader>
                            <CardContent className="space-y-4 p-6">
                                {form.data.items.map((line, index) => {
                                    const selectedItem = formOptions.items.find((item) => String(item.id) === line.item_id);

                                    return (
                                        <div key={index} className="rounded-2xl border border-border/70 bg-background/80 p-4 shadow-sm">
                                            <div className="mb-4 flex items-center justify-between gap-3">
                                                <div className="space-y-1">
                                                    <p className="text-sm font-medium">Baris {index + 1}</p>
                                                    <p className="text-xs text-muted-foreground">Satu baris untuk satu item penjualan.</p>
                                                </div>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => removeLine(index)}
                                                    disabled={form.data.items.length === 1}
                                                >
                                                    Hapus
                                                </Button>
                                            </div>

                                            <div className="grid gap-4 md:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
                                                <div className="grid gap-2 md:col-span-1">
                                                    <Label>Barang</Label>
                                                    <SearchableSelect
                                                        options={formOptions.items.map((item) => ({
                                                            value: String(item.id),
                                                            label: `${item.code} — ${item.name}`,
                                                        }))}
                                                        value={line.item_id}
                                                        onChange={(value) => onItemChange(index, value)}
                                                        placeholder="Pilih barang"
                                                        searchPlaceholder="Cari barang..."
                                                        emptyMessage="Barang tidak ditemukan."
                                                    />
                                                    <InputError message={form.errors[`items.${index}.item_id`]} />

                                                    {selectedItem && (
                                                        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                                                            <span className="rounded-full border border-border/70 px-2 py-1">
                                                                Kode {selectedItem.code}
                                                            </span>
                                                            <span className="rounded-full border border-border/70 px-2 py-1">
                                                                Stok {selectedItem.current_stock}
                                                            </span>
                                                            <span className="rounded-full border border-border/70 px-2 py-1">
                                                                Harga {rupiah.format(Number(selectedItem.default_sale_price || 0))}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="grid gap-2">
                                                    <Label>Qty</Label>
                                                    <Input
                                                        type="number"
                                                        min="1"
                                                        value={line.quantity}
                                                        onChange={(event) => updateLine(index, 'quantity', event.target.value)}
                                                    />
                                                    <InputError message={form.errors[`items.${index}.quantity`]} />
                                                </div>

                                                <div className="grid gap-2">
                                                    <Label>Harga</Label>
                                                    <Input
                                                        type="number"
                                                        min="0"
                                                        step="0.01"
                                                        value={line.unit_price}
                                                        onChange={(event) => updateLine(index, 'unit_price', event.target.value)}
                                                    />
                                                    <InputError message={form.errors[`items.${index}.unit_price`]} />
                                                </div>

                                                <div className="grid gap-2">
                                                    <Label>Diskon (%)</Label>
                                                    <Input
                                                        type="number"
                                                        min="0"
                                                        max="100"
                                                        step="0.1"
                                                        value={line.discount_amount}
                                                        onChange={(event) => updateLine(index, 'discount_amount', event.target.value)}
                                                    />
                                                    <InputError message={form.errors[`items.${index}.discount_amount`]} />
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6 xl:sticky xl:top-6 xl:self-start">
                        <Card className="border-zinc-200/80 bg-white/90 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
                            <CardHeader className="border-b border-border/60 bg-muted/20">
                                <CardTitle>Ringkasan</CardTitle>
                                <CardDescription>Pratinjau nilai transaksi sebelum disimpan.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 p-6">
                                <div className="grid gap-3 rounded-2xl border border-border/70 bg-background/80 p-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Jumlah baris</span>
                                        <span className="font-medium">{form.data.items.length}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span className="font-medium">Rp {rupiah.format(estimatedSubtotal)}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Diskon</span>
                                        <span className="font-medium">Rp {rupiah.format(estimatedDiscount)}</span>
                                    </div>
                                    <div className="flex items-center justify-between border-t border-border/70 pt-3 text-base">
                                        <span className="font-medium">Total estimasi</span>
                                        <span className="text-lg font-semibold">Rp {rupiah.format(estimatedTotal)}</span>
                                    </div>
                                </div>

                                <div className="space-y-3 rounded-2xl border border-border/70 bg-muted/20 p-4 text-sm text-muted-foreground">
                                    <p className="font-medium text-foreground">Petunjuk cepat</p>
                                    <p>Pilih barang terlebih dahulu agar harga jual bawaan otomatis terisi.</p>
                                    <p>Gunakan diskon untuk penyesuaian manual per baris.</p>
                                </div>

                                <Button type="submit" className="w-full" disabled={form.processing}>
                                    Simpan penjualan
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </form>
            </div>
        </>
    );
}

SalesCreate.layout = { breadcrumbs: [{ title: 'Penjualan', href: '/sales' }, { title: 'Buat', href: '/sales/create' }] };
