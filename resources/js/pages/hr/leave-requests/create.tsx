import { useForm, Head } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import SearchableSelect from '@/components/ui/searchable-select';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function HrLeaveRequestsCreate({ employees }: { employees: Array<{ id: number; name: string; employee_code: string }> }) {
    const form = useForm({
        employee_id: '',
        request_type: 'leave',
        start_date: '',
        end_date: '',
        reason: '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.post('/hr/leave-requests');
    };

    return (
        <div className="p-4">
            <Head title="Pengajuan cuti" />
            <Heading title="Pengajuan cuti" description="Ajukan cuti atau izin untuk karyawan." />
            <form onSubmit={submit} className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Detail cuti</CardTitle>
                        <CardDescription>Lengkapi data pengajuan cuti.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="employee_id">Karyawan</Label>
                            <SearchableSelect
                                options={employees.map((emp) => ({
                                    value: String(emp.id),
                                    label: `${emp.employee_code} — ${emp.name}`,
                                }))}
                                value={form.data.employee_id}
                                onChange={(v) => form.setData('employee_id', v)}
                                placeholder="Pilih karyawan"
                                searchPlaceholder="Cari karyawan..."
                                emptyMessage="Karyawan tidak ditemukan."
                            />
                            <InputError message={form.errors.employee_id} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="request_type">Tipe</Label>
                            <Select value={form.data.request_type} onValueChange={(v) => form.setData('request_type', v)}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="leave">Cuti</SelectItem>
                                    <SelectItem value="permit">Izin</SelectItem>
                                    <SelectItem value="sick">Sakit</SelectItem>
                                </SelectContent>
                            </Select>
                            <InputError message={form.errors.request_type} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="start_date">Tanggal mulai</Label>
                            <Input id="start_date" type="date" value={form.data.start_date} onChange={(e) => form.setData('start_date', e.target.value)} />
                            <InputError message={form.errors.start_date} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="end_date">Tanggal selesai</Label>
                            <Input id="end_date" type="date" value={form.data.end_date} onChange={(e) => form.setData('end_date', e.target.value)} />
                            <InputError message={form.errors.end_date} />
                        </div>
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="reason">Alasan</Label>
                            <textarea
                                id="reason"
                                value={form.data.reason}
                                onChange={(e) => form.setData('reason', e.target.value)}
                                className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-20 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
                            />
                            <InputError message={form.errors.reason} />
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

HrLeaveRequestsCreate.layout = { breadcrumbs: [{ title: 'Cuti', href: '/hr/leave-requests' }, { title: 'Baru', href: '/hr/leave-requests/create' }] };
