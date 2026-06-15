import { useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import { FormEvent } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import SearchableSelect from '@/components/ui/searchable-select';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type SupplierOption = { id: number; name: string };
type ItemOption = { id: number; code: string; name: string; default_purchase_price: string; requires_qc: boolean };

export default function GoodsReceiptsCreate({
    formOptions,
}: {
    formOptions: { suppliers: SupplierOption[]; items: ItemOption[] };
}) {
    const form = useForm({
        receipt_date: new Date().toISOString().slice(0, 10),
        supplier_id: '',
        notes: '',
        items: [{ item_id: '', quantity: '1', purchase_price: '0' }],
    });

    const addLine = () => {
        form.setData('items', [...form.data.items, { item_id: '', quantity: '1', purchase_price: '0' }]);
    };

    const removeLine = (index: number) => {
        form.setData('items', form.data.items.filter((_, lineIndex) => lineIndex !== index));
    };

    const updateLine = (index: number, field: 'item_id' | 'quantity' | 'purchase_price', value: string) => {
        form.setData(
            'items',
            form.data.items.map((line, lineIndex) => {
                if (lineIndex !== index) {
                    return line;
                }

                return { ...line, [field]: value };
            }),
        );
    };

    const onItemChange = (index: number, value: string) => {
        const option = formOptions.items.find((item) => String(item.id) === value);

        form.setData(
            'items',
            form.data.items.map((line, lineIndex) => {
                if (lineIndex !== index) return line;
                return {
                    ...line,
                    item_id: value,
                    purchase_price: option ? String(option.default_purchase_price) : line.purchase_price,
                };
            }),
        );
    };

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            ...data,
            supplier_id: Number(data.supplier_id),
            items: data.items.map((line) => ({
                item_id: Number(line.item_id),
                quantity: Number(line.quantity),
                purchase_price: Number(line.purchase_price),
            })),
        }));

        form.post('/goods-receipts');
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Heading title="Buat penerimaan barang" description="Catat pengiriman dari pemasok sebelum persediaan masuk ke stok." />

            <form onSubmit={onSubmit} className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Kepala penerimaan</CardTitle>
                        <CardDescription>Pilih pemasok dan meta data penerimaan.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="supplier_id">Pemasok</Label>
                            <Select value={form.data.supplier_id} onValueChange={(value) => form.setData('supplier_id', value)}>
                                <SelectTrigger id="supplier_id" className="w-full">
                                    <SelectValue placeholder="Pilih pemasok" />
                                </SelectTrigger>
                                <SelectContent>
                                    {formOptions.suppliers.map((supplier) => (
                                        <SelectItem key={supplier.id} value={String(supplier.id)}>
                                            {supplier.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={form.errors.supplier_id} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="receipt_date">Tanggal penerimaan</Label>
                            <Input id="receipt_date" type="date" value={form.data.receipt_date} onChange={(event) => form.setData('receipt_date', event.target.value)} />
                            <InputError message={form.errors.receipt_date} />
                        </div>
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="notes">Catatan</Label>
                            <textarea
                                id="notes"
                                value={form.data.notes}
                                onChange={(event) => form.setData('notes', event.target.value)}
                                className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-24 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="space-y-1">
                            <CardTitle>Item penerimaan</CardTitle>
                            <CardDescription>Tambah setiap baris yang diterima dari pemasok.</CardDescription>
                        </div>
                        <Button type="button" variant="outline" onClick={addLine}>
                            <Plus data-icon="inline-start" />
                            Tambah baris
                        </Button>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        {form.data.items.map((line, index) => (
                            <div key={index} className="grid gap-4 rounded-lg border p-4 md:grid-cols-[2fr_1fr_1fr_auto]">
                                <div className="grid gap-2">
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
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor={`items.${index}.quantity`}>Kuantitas</Label>
                                    <Input id={`items.${index}.quantity`} type="number" min="1" value={line.quantity} onChange={(event) => updateLine(index, 'quantity', event.target.value)} />
                                    <InputError message={form.errors[`items.${index}.quantity`]} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor={`items.${index}.purchase_price`}>Harga beli</Label>
                                    <Input id={`items.${index}.purchase_price`} type="number" min="0" step="0.01" value={line.purchase_price} onChange={(event) => updateLine(index, 'purchase_price', event.target.value)} />
                                    <InputError message={form.errors[`items.${index}.purchase_price`]} />
                                </div>
                                <div className="flex items-end justify-end">
                                    <Button type="button" variant="outline" size="icon" onClick={() => removeLine(index)} disabled={form.data.items.length === 1}>
                                        <Trash2 />
                                    </Button>
                                </div>
                            </div>
                        ))}

                        <div className="flex justify-end">
                            <Button type="submit" disabled={form.processing}>
                                Simpan penerimaan
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    );
}

GoodsReceiptsCreate.layout = {
    breadcrumbs: [
        { title: 'Penerimaan Barang', href: '/goods-receipts' },
        { title: 'Buat', href: '/goods-receipts/create' },
    ],
};
