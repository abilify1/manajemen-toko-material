import { useForm } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { FormEvent } from 'react';

export default function CashEntriesCreate() {
    const form = useForm({
        entry_date: new Date().toISOString().slice(0, 10),
        entry_type: 'income',
        amount: '',
        description: '',
        reference_type: '',
        reference_id: '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.post('/finance');
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Heading
                title="Buat entri kas"
                description="Catat transaksi pemasukan atau pengeluaran keuangan."
            />
            <form onSubmit={submit} className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Detail entri</CardTitle>
                        <CardDescription>Isi informasi transaksi.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="entry_date">Tanggal</Label>
                            <Input
                                id="entry_date"
                                type="date"
                                value={form.data.entry_date}
                                onChange={(e) => form.setData('entry_date', e.target.value)}
                            />
                            <InputError message={form.errors.entry_date} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="entry_type">Tipe</Label>
                            <Select value={form.data.entry_type} onValueChange={(value) => form.setData('entry_type', value)}>
                                <SelectTrigger id="entry_type">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="income">Pemasukan</SelectItem>
                                    <SelectItem value="expense">Pengeluaran</SelectItem>
                                </SelectContent>
                            </Select>
                            <InputError message={form.errors.entry_type} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="amount">Jumlah</Label>
                            <Input
                                id="amount"
                                type="number"
                                step="0.01"
                                min="0.01"
                                value={form.data.amount}
                                onChange={(e) => form.setData('amount', e.target.value)}
                            />
                            <InputError message={form.errors.amount} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="reference_id">ID Referensi</Label>
                            <Input
                                id="reference_id"
                                value={form.data.reference_id}
                                onChange={(e) => form.setData('reference_id', e.target.value)}
                            />
                        </div>
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="description">Deskripsi</Label>
                            <textarea
                                id="description"
                                value={form.data.description}
                                onChange={(e) => form.setData('description', e.target.value)}
                                className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-24 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                            />
                            <InputError message={form.errors.description} />
                        </div>
                        <div className="flex justify-end md:col-span-2">
                            <Button type="submit" disabled={form.processing}>
                                Simpan entri
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    );
}

CashEntriesCreate.layout = {
    breadcrumbs: [
        { title: 'Keuangan', href: '/finance' },
        { title: 'Buat', href: '/finance/create' },
    ],
};
