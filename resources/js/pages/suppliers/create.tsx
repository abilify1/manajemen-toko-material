import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import SupplierForm from '@/components/suppliers/supplier-form';

export default function SuppliersCreate() {
    return (
        <>
            <Head title="Buat pemasok" />
            <div className="flex flex-col gap-6 p-4">
                <Heading title="Buat pemasok" description="Tambahkan pemasok baru untuk alur pembelian dan persediaan." />
                <SupplierForm
                    initialValues={{
                        code: '',
                        name: '',
                        phone: '',
                        email: '',
                        address: '',
                        supplied_item_notes: '',
                        is_active: true,
                    }}
                    action="/suppliers"
                    method="post"
                    submitLabel="Buat pemasok"
                />
            </div>
        </>
    );
}

SuppliersCreate.layout = {
    breadcrumbs: [
        { title: 'Pemasok', href: '/suppliers' },
        { title: 'Buat', href: '/suppliers/create' },
    ],
};
