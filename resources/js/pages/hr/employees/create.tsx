import { useForm, Head } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type EmployeeFormValues = {
    employee_code: string;
    name: string;
    position: string;
    phone: string;
    address: string;
    hire_date: string;
    employment_status: string;
    notes: string;
};

export default function HrEmployeesCreate({ positions }: { positions: string[] }) {
    const form = useForm<EmployeeFormValues>({
        employee_code: '',
        name: '',
        position: '',
        phone: '',
        address: '',
        hire_date: '',
        employment_status: '',
        notes: '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.post('/hr/employees');
    };

    return (
        <div className="p-4">
            <Head title="Buat karyawan" />
            <Heading title="Buat karyawan" description="Tambahkan data karyawan baru." />
            <form onSubmit={submit} className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Data karyawan</CardTitle>
                        <CardDescription>
                            Lengkapi profil dasar karyawan untuk digunakan di seluruh alur kerja SDM.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="employee_code">Kode karyawan</Label>
                            <Input
                                id="employee_code"
                                value={form.data.employee_code}
                                onChange={(e) => form.setData('employee_code', e.target.value)}
                            />
                            <InputError message={form.errors.employee_code} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama</Label>
                            <Input
                                id="name"
                                value={form.data.name}
                                onChange={(e) => form.setData('name', e.target.value)}
                            />
                            <InputError message={form.errors.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="position">Jabatan</Label>
                            <Select value={form.data.position} onValueChange={(v) => form.setData('position', v)}>
                                <SelectTrigger id="position" className="w-full">
                                    <SelectValue placeholder="Pilih jabatan" />
                                </SelectTrigger>
                                <SelectContent>
                                    {positions.map((pos) => (
                                        <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={form.errors.position} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="employment_status">Status kepegawaian</Label>
                            <Select value={form.data.employment_status} onValueChange={(v) => form.setData('employment_status', v)}>
                                <SelectTrigger id="employment_status" className="w-full">
                                    <SelectValue placeholder="Pilih status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="active">Aktif</SelectItem>
                                    <SelectItem value="inactive">Tidak Aktif</SelectItem>
                                </SelectContent>
                            </Select>
                            <InputError message={form.errors.employment_status} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="phone">Telepon</Label>
                            <Input
                                id="phone"
                                value={form.data.phone}
                                onChange={(e) => form.setData('phone', e.target.value)}
                            />
                            <InputError message={form.errors.phone} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="hire_date">Tanggal masuk</Label>
                            <Input
                                id="hire_date"
                                type="date"
                                value={form.data.hire_date}
                                onChange={(e) => form.setData('hire_date', e.target.value)}
                            />
                            <InputError message={form.errors.hire_date} />
                        </div>
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="address">Alamat</Label>
                            <textarea
                                id="address"
                                value={form.data.address}
                                onChange={(e) => form.setData('address', e.target.value)}
                                className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-20 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                            />
                            <InputError message={form.errors.address} />
                        </div>
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="notes">Catatan</Label>
                            <textarea
                                id="notes"
                                value={form.data.notes}
                                onChange={(e) => form.setData('notes', e.target.value)}
                                className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-20 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                            />
                            <InputError message={form.errors.notes} />
                        </div>
                    </CardContent>
                    <CardFooter className="justify-end gap-3 border-t border-border/70">
                        <Button type="submit" disabled={form.processing}>Simpan</Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    );
}

HrEmployeesCreate.layout = {
    breadcrumbs: [
        { title: 'Karyawan', href: '/hr/employees' },
        { title: 'Baru', href: '/hr/employees/create' },
    ],
};
