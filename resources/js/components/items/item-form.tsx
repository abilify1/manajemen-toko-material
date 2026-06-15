import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Option = { id: number; name: string; code?: string };

type ItemFormValues = {
    code: string;
    name: string;
    item_category_id: string;
    item_unit_id: string;
    primary_supplier_id: string;
    default_purchase_price: string;
    default_sale_price: string;
    minimum_stock: string;
    current_stock: string;
    requires_qc: boolean;
    is_active: boolean;
    notes: string;
};

export default function ItemForm({
    initialValues,
    formOptions,
    action,
    method,
    submitLabel,
}: {
    initialValues: ItemFormValues;
    formOptions: {
        categories: Option[];
        units: Option[];
        suppliers: Option[];
    };
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
}) {
    const form = useForm(initialValues);

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            ...data,
            item_category_id: Number(data.item_category_id),
            item_unit_id: Number(data.item_unit_id),
            primary_supplier_id: data.primary_supplier_id === '' ? null : Number(data.primary_supplier_id),
            default_purchase_price: Number(data.default_purchase_price),
            default_sale_price: Number(data.default_sale_price),
            minimum_stock: Number(data.minimum_stock),
            current_stock: Number(data.current_stock),
        }));

        form.submit(method, action);
    };

    return (
        <form onSubmit={onSubmit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Detail barang</CardTitle>
                    <CardDescription>Jaga konsistensi data master barang untuk penjualan dan inventaris.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="code">Kode</Label>
                        <Input id="code" value={form.data.code} onChange={(event) => form.setData('code', event.target.value)} />
                        <InputError message={form.errors.code} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="name">Nama</Label>
                        <Input id="name" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                        <InputError message={form.errors.name} />
                    </div>
                    <div className="grid gap-2">
                        <Label>Kategori</Label>
                        <Select value={form.data.item_category_id} onValueChange={(value) => form.setData('item_category_id', value)}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Pilih kategori" />
                            </SelectTrigger>
                            <SelectContent>
                                {formOptions.categories.map((category) => (
                                    <SelectItem key={category.id} value={String(category.id)}>
                                        {category.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={form.errors.item_category_id} />
                    </div>
                    <div className="grid gap-2">
                        <Label>Satuan</Label>
                        <Select value={form.data.item_unit_id} onValueChange={(value) => form.setData('item_unit_id', value)}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Pilih satuan" />
                            </SelectTrigger>
                            <SelectContent>
                                {formOptions.units.map((unit) => (
                                    <SelectItem key={unit.id} value={String(unit.id)}>
                                        {unit.name}{unit.code ? ` (${unit.code})` : ''}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={form.errors.item_unit_id} />
                    </div>
                    <div className="grid gap-2">
                        <Label>Pemasok utama</Label>
                        <Select value={form.data.primary_supplier_id} onValueChange={(value) => form.setData('primary_supplier_id', value)}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Opsional" />
                            </SelectTrigger>
                            <SelectContent>
                                {formOptions.suppliers.map((supplier) => (
                                    <SelectItem key={supplier.id} value={String(supplier.id)}>
                                        {supplier.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={form.errors.primary_supplier_id} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="default_purchase_price">Harga beli default</Label>
                        <Input id="default_purchase_price" type="number" min="0" step="0.01" value={form.data.default_purchase_price} onChange={(event) => form.setData('default_purchase_price', event.target.value)} />
                        <InputError message={form.errors.default_purchase_price} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="default_sale_price">Harga jual default</Label>
                        <Input id="default_sale_price" type="number" min="0" step="0.01" value={form.data.default_sale_price} onChange={(event) => form.setData('default_sale_price', event.target.value)} />
                        <InputError message={form.errors.default_sale_price} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="minimum_stock">Stok minimum</Label>
                        <Input id="minimum_stock" type="number" min="0" value={form.data.minimum_stock} onChange={(event) => form.setData('minimum_stock', event.target.value)} />
                        <InputError message={form.errors.minimum_stock} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="current_stock">Stok saat ini</Label>
                        <Input id="current_stock" type="number" min="0" value={form.data.current_stock} onChange={(event) => form.setData('current_stock', event.target.value)} />
                        <InputError message={form.errors.current_stock} />
                    </div>
                    <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor="notes">Catatan</Label>
                        <textarea
                            id="notes"
                            value={form.data.notes}
                            onChange={(event) => form.setData('notes', event.target.value)}
                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-24 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                        />
                        <InputError message={form.errors.notes} />
                    </div>
                    <div className="flex items-center gap-3">
                        <Checkbox
                            id="requires_qc"
                            checked={form.data.requires_qc}
                            onCheckedChange={(checked) => form.setData('requires_qc', checked === true)}
                        />
                        <Label htmlFor="requires_qc">Butuh QC saat penerimaan</Label>
                    </div>
                    <div className="flex items-center gap-3">
                        <Checkbox
                            id="is_active"
                            checked={form.data.is_active}
                            onCheckedChange={(checked) => form.setData('is_active', checked === true)}
                        />
                        <Label htmlFor="is_active">Barang aktif</Label>
                    </div>
                </CardContent>
                <CardFooter className="justify-end gap-3">
                    <Button type="submit" disabled={form.processing}>
                        {submitLabel}
                    </Button>
                </CardFooter>
            </Card>
        </form>
    );
}
