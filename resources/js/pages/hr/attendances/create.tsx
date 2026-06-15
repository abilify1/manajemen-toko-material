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

export default function HrAttendancesCreate({ employees }: { employees: Array<{ id: number; name: string; employee_code: string }> }) {
    const form = useForm({
        employee_id: '',
        attendance_date: '',
        status: 'present',
        check_in_time: '',
        check_out_time: '',
        notes: '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.post('/hr/attendances');
    };

    return (
        <div className="p-4">
            <Head title="Catat kehadiran" />
            <Heading title="Catat kehadiran" description="Buat entri kehadiran baru." />
            <form onSubmit={submit} className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Kehadiran</CardTitle>
                        <CardDescription>Pilih karyawan dan isi status kehadiran.</CardDescription>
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
                            <Label htmlFor="attendance_date">Tanggal</Label>
                            <Input id="attendance_date" type="date" value={form.data.attendance_date} onChange={(e) => form.setData('attendance_date', e.target.value)} />
                            <InputError message={form.errors.attendance_date} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="status">Status</Label>
                            <Select value={form.data.status} onValueChange={(v) => form.setData('status', v)}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="present">Hadir</SelectItem>
                                    <SelectItem value="leave">Izin</SelectItem>
                                    <SelectItem value="sick">Sakit</SelectItem>
                                    <SelectItem value="alpha">Alfa</SelectItem>
                                </SelectContent>
                            </Select>
                            <InputError message={form.errors.status} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="check_in_time">Jam masuk</Label>
                            <Input id="check_in_time" type="time" value={form.data.check_in_time} onChange={(e) => form.setData('check_in_time', e.target.value)} />
                            <InputError message={form.errors.check_in_time} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="check_out_time">Jam pulang</Label>
                            <Input id="check_out_time" type="time" value={form.data.check_out_time} onChange={(e) => form.setData('check_out_time', e.target.value)} />
                            <InputError message={form.errors.check_out_time} />
                        </div>
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="notes">Catatan</Label>
                            <textarea
                                id="notes"
                                value={form.data.notes}
                                onChange={(e) => form.setData('notes', e.target.value)}
                                className="border-input focus-visible:border-ring focus-visible:ring-ring/50 min-h-16 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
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

HrAttendancesCreate.layout = { breadcrumbs: [{ title: 'Kehadiran', href: '/hr/attendances' }, { title: 'Baru', href: '/hr/attendances/create' }] };
