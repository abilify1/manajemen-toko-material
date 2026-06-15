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
type ItemOption = { id: number; code: string; name: string; default_purchase_price: string };

export default function PurchaseOrdersCreate({
    formOptions,
}: {
    formOptions: { suppliers: SupplierOption[]; items: ItemOption[] };
}) {
    const form = useForm({
        po_date: new Date().toISOString().slice(0, 10),
        supplier_id: '',
        notes: '',
        items: [{ item_id: '', quantity: '1', unit_price: '0' }],
    });

    const addLine = () => {
        form.setData('items', [...form.data.items, { item_id: '', quantity: '1', unit_price: '0' }]);
    };

    const removeLine = (index: number) => {
        form.setData('items', form.data.items.filter((_, lineIndex) => lineIndex !== index));
    };

    const updateLine = (index: number, field: 'item_id' | 'quantity' | 'unit_price', value: string) => {
        form.setData(
            'items',
            form.data.items.map((line, lineIndex) => {
                if (lineIndex !== index) return line;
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
                    unit_price: option ? String(option.default_purchase_price) : line.unit_price,
                };
            }),
        );
    };

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const validItems = form.data.items.filter((line) => line.item_id !== '' && line.item_id !== '0');
        if (validItems.length === 0) {
            form.setError('items', 'Pilih minimal satu barang.');
            return;
        }

        form.transform((data) => ({
            ...data,
            supplier_id: Number(data.supplier_id),
            items: data.items
                .filter((line) => line.item_id !== '' && line.item_id !== '0')
                .map((line) => ({
                    item_id: Number(line.item_id),
                    quantity: Number(line.quantity),
                    unit_price: Number(line.unit_price),
                })),
        }));
        form.post('/purchase-orders');
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Heading title="Buat pembelian" description="Ajukan permintaan pembelian barang ke pemasok untuk diproses keuangan." />

            <form onSubmit={onSubmit} className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Kepala pembelian</CardTitle>
                        <CardDescription>Pilih pemasok dan informasi dasar pembelian.</CardDescription>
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
                            <Label htmlFor="po_date">Tanggal pembelian</Label>
                            <Input id="po_date" type="date" value={form.data.po_date} onChange={(event) => form.setData('po_date', event.target.value)} />
                            <InputError message={form.errors.po_date} />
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
                            <CardTitle>Item pembelian</CardTitle>
                            <CardDescription>Tambah setiap barang yang akan dibeli dari pemasok.</CardDescription>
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
                                    <Label htmlFor={`items.${index}.unit_price`}>Harga satuan</Label>
                                    <Input id={`items.${index}.unit_price`} type="number" min="0" step="0.01" value={line.unit_price} onChange={(event) => updateLine(index, 'unit_price', event.target.value)} />
                                    <InputError message={form.errors[`items.${index}.unit_price`]} />
                                </div>
                                <div className="flex items-end justify-end">
                                    <Button type="button" variant="outline" size="icon" onClick={() => removeLine(index)} disabled={form.data.items.length === 1}>
                                        <Trash2 />
                                    </Button>
                                </div>
                            </div>
                        ))}

                        <InputError message={form.errors.items} />

                        <div className="flex justify-end">
                            <Button type="submit" disabled={form.processing}>
                                Simpan pembelian
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    );
}

PurchaseOrdersCreate.layout = {
    breadcrumbs: [
        { title: 'Pembelian', href: '/purchase-orders' },
        { title: 'Buat', href: '/purchase-orders/create' },
    ],
};
