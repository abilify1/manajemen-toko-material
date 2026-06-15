import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import SupplierForm from '@/components/suppliers/supplier-form';

type Supplier = {
    id: number;
    code: string;
    name: string;
    phone: string | null;
    email: string | null;
    address: string | null;
    supplied_item_notes: string | null;
    is_active: boolean;
};

export default function SuppliersEdit({ supplier }: { supplier: Supplier }) {
    return (
        <>
            <Head title="Ubah pemasok" />
            <div className="flex flex-col gap-6 p-4">
                <Heading title="Ubah pemasok" description="Perbarui data master pemasok tanpa memengaruhi transaksi lama." />
                <SupplierForm
                    initialValues={{
                        code: supplier.code,
                        name: supplier.name,
                        phone: supplier.phone ?? '',
                        email: supplier.email ?? '',
                        address: supplier.address ?? '',
                        supplied_item_notes: supplier.supplied_item_notes ?? '',
                        is_active: supplier.is_active,
                    }}
                    action={`/suppliers/${supplier.id}`}
                    method="put"
                    submitLabel="Simpan perubahan"
                />
            </div>
        </>
    );
}

SuppliersEdit.layout = {
    breadcrumbs: [
        { title: 'Pemasok', href: '/suppliers' },
        { title: 'Ubah', href: '#' },
    ],
};
