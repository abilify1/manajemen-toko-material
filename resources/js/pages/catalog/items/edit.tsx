import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import ItemForm from '@/components/items/item-form';

type FormOption = { id: number; name: string; code?: string };

type Item = {
    id: number;
    code: string;
    name: string;
    item_category_id: number;
    item_unit_id: number;
    primary_supplier_id: number | null;
    default_purchase_price: string;
    default_sale_price: string;
    minimum_stock: number;
    current_stock: number;
    requires_qc: boolean;
    is_active: boolean;
    notes: string | null;
};

export default function ItemsEdit({
    item,
    formOptions,
}: {
    item: Item;
    formOptions: { categories: FormOption[]; units: FormOption[]; suppliers: FormOption[] };
}) {
    return (
        <>
            <Head title="Ubah barang" />
            <div className="flex flex-col gap-6 p-4">
                <Heading title="Ubah barang" description="Sesuaikan pengaturan barang dengan hati-hati agar logika persediaan tetap konsisten." />
                <ItemForm
                    initialValues={{
                        code: item.code,
                        name: item.name,
                        item_category_id: String(item.item_category_id),
                        item_unit_id: String(item.item_unit_id),
                        primary_supplier_id: item.primary_supplier_id ? String(item.primary_supplier_id) : '',
                        default_purchase_price: String(item.default_purchase_price),
                        default_sale_price: String(item.default_sale_price),
                        minimum_stock: String(item.minimum_stock),
                        current_stock: String(item.current_stock),
                        requires_qc: item.requires_qc,
                        is_active: item.is_active,
                        notes: item.notes ?? '',
                    }}
                    formOptions={formOptions}
                    action={`/items/${item.id}`}
                    method="put"
                    submitLabel="Simpan perubahan"
                />
            </div>
        </>
    );
}

ItemsEdit.layout = {
    breadcrumbs: [
        { title: 'Barang', href: '/items' },
        { title: 'Ubah', href: '#' },
    ],
};
