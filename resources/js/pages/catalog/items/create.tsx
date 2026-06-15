import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import ItemForm from '@/components/items/item-form';

type FormOption = { id: number; name: string; code?: string };

export default function ItemsCreate({
    formOptions,
}: {
    formOptions: { categories: FormOption[]; units: FormOption[]; suppliers: FormOption[] };
}) {
    return (
        <>
            <Head title="Buat barang" />
            <div className="flex flex-col gap-6 p-4">
                <Heading title="Buat barang" description="Daftarkan barang jual baru dan tentukan pengaturan dasarnya." />
                <ItemForm
                    initialValues={{
                        code: '',
                        name: '',
                        item_category_id: '',
                        item_unit_id: '',
                        primary_supplier_id: '',
                        default_purchase_price: '0',
                        default_sale_price: '0',
                        minimum_stock: '0',
                        current_stock: '0',
                        requires_qc: true,
                        is_active: true,
                        notes: '',
                    }}
                    formOptions={formOptions}
                    action="/items"
                    method="post"
                    submitLabel="Buat barang"
                />
            </div>
        </>
    );
}

ItemsCreate.layout = {
    breadcrumbs: [
        { title: 'Barang', href: '/items' },
        { title: 'Buat', href: '/items/create' },
    ],
};
