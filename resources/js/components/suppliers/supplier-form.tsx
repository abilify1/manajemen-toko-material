import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type SupplierFormValues = {
    code: string;
    name: string;
    phone: string;
    email: string;
    address: string;
    supplied_item_notes: string;
    is_active: boolean;
};

export default function SupplierForm({
    initialValues,
    action,
    method,
    submitLabel,
}: {
    initialValues: SupplierFormValues;
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
}) {
    const form = useForm(initialValues);

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.submit(method, action);
    };

    return (
        <form onSubmit={onSubmit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Detail pemasok</CardTitle>
                    <CardDescription>Kelola identitas dan kontak pemasok.</CardDescription>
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
                        <Label htmlFor="phone">Telepon</Label>
                        <Input id="phone" value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} />
                        <InputError message={form.errors.phone} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} />
                        <InputError message={form.errors.email} />
                    </div>
                    <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor="address">Alamat</Label>
                        <textarea
                            id="address"
                            value={form.data.address}
                            onChange={(event) => form.setData('address', event.target.value)}
                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-24 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                        />
                        <InputError message={form.errors.address} />
                    </div>
                    <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor="supplied_item_notes">Catatan barang</Label>
                        <textarea
                            id="supplied_item_notes"
                            value={form.data.supplied_item_notes}
                            onChange={(event) => form.setData('supplied_item_notes', event.target.value)}
                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-24 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                        />
                        <InputError message={form.errors.supplied_item_notes} />
                    </div>
                    <div className="flex items-center gap-3 md:col-span-2">
                        <Checkbox
                            id="is_active"
                            checked={form.data.is_active}
                            onCheckedChange={(checked) => form.setData('is_active', checked === true)}
                        />
                        <Label htmlFor="is_active">Pemasok aktif</Label>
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
