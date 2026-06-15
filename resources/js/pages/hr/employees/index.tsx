import { Head, Link } from '@inertiajs/react';
import Heading from '@/components/heading';
import EmptyState from '@/components/empty-state';
import PaginationLinks from '@/components/pagination-links';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable, DataTableCell, DataTableHeadCell } from '@/components/ui/data-table';
import type { PaginatedResponse } from '@/types';

type EmployeeRow = { id: number; employee_code: string; name: string; position: string; employment_status: string };
type HrEmployeesIndexProps = { employees: PaginatedResponse<EmployeeRow> };

export default function HrEmployeesIndex({ employees }: HrEmployeesIndexProps) {
    return <div className="p-4"><Head title="Karyawan" /><Heading title="Karyawan" description="Kelola data master karyawan." actions={<Button asChild><Link href="/hr/employees/create">Karyawan baru</Link></Button>} /><Card><CardHeader><CardTitle>Direktori karyawan</CardTitle><CardDescription>Daftar karyawan aktif.</CardDescription></CardHeader><CardContent>{employees.data.length === 0 ? <EmptyState title="Belum ada karyawan" description="Buat data karyawan pertama." action={<Button asChild><Link href="/hr/employees/create">Karyawan baru</Link></Button>} /> : <DataTable><thead><tr><DataTableHeadCell>Kode</DataTableHeadCell><DataTableHeadCell>Nama</DataTableHeadCell><DataTableHeadCell>Jabatan</DataTableHeadCell><DataTableHeadCell>Status</DataTableHeadCell></tr></thead><tbody>{employees.data.map((employee: any) => <tr key={employee.id}><DataTableCell>{employee.employee_code}</DataTableCell><DataTableCell>{employee.name}</DataTableCell><DataTableCell>{employee.position}</DataTableCell><DataTableCell>{employee.employment_status}</DataTableCell></tr>)}</tbody></DataTable>}</CardContent></Card><PaginationLinks links={employees.links} /></div>;
}
