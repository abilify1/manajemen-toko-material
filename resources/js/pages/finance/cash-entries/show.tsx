import { Head, Link, router } from '@inertiajs/react';
import Heading from '@/components/heading';
import StatusBadge from '@/components/ui/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function CashEntriesShow({ cashEntry }: { cashEntry: {
    id: number;
    entry_number: string;
    entry_date: string;
    entry_type: string;
    amount: string;
    description: string;
    reference_type: string | null;
    reference_id: string | null;
    validation_status: string;
    validated_at: string | null;
    creator: { id: number; name: string };
    validator: { id: number; name: string } | null;
} }) {
    const rupiah = new Intl.NumberFormat('id-ID');

    const validateEntry = () => {
        router.post(`/finance/${cashEntry.id}/validate`, { validation_status: 'validated' }, { preserveScroll: true });
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Head title={`Entri ${cashEntry.entry_number}`} />
            <Heading
                title={cashEntry.entry_number}
                description="Detail entri kas lengkap."
                actions={
                    cashEntry.validation_status !== 'validated' ? (
                        <Button onClick={validateEntry}>Validasi entri</Button>
                    ) : (
                        <Button variant="outline" asChild>
                            <Link href="/finance">Kembali</Link>
                        </Button>
                    )
                }
            />

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Informasi entri</CardTitle>
                        <CardDescription>Data utama transaksi kas.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="space-y-1">
                                <p className="text-muted-foreground">Nomor entri</p>
                                <p className="font-medium">{cashEntry.entry_number}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-muted-foreground">Tanggal</p>
                                <p className="font-medium">{cashEntry.entry_date}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-muted-foreground">Tipe</p>
                                <StatusBadge
                                    status={cashEntry.entry_type}
                                    variant={cashEntry.entry_type === 'income' ? 'default' : 'secondary'}
                                />
                            </div>
                            <div className="space-y-1">
                                <p className="text-muted-foreground">Jumlah</p>
                                <p className="text-lg font-semibold">Rp {rupiah.format(Number(cashEntry.amount))}</p>
                            </div>
                        </div>

                        <Separator />

                        <div className="space-y-1 text-sm">
                            <p className="text-muted-foreground">Deskripsi</p>
                            <p>{cashEntry.description || 'Tidak ada deskripsi.'}</p>
                        </div>

                        {cashEntry.reference_type && (
                            <>
                                <Separator />
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="space-y-1">
                                        <p className="text-muted-foreground">Tipe referensi</p>
                                        <p className="font-medium">{cashEntry.reference_type}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-muted-foreground">ID referensi</p>
                                        <p className="font-medium">{cashEntry.reference_id}</p>
                                    </div>
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Status validasi</CardTitle>
                        <CardDescription>Riwayat validasi entri kas.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Status</span>
                            <StatusBadge status={cashEntry.validation_status} />
                        </div>

                        <Separator />

                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="space-y-1">
                                <p className="text-muted-foreground">Dibuat oleh</p>
                                <p className="font-medium">{cashEntry.creator.name}</p>
                            </div>
                            {cashEntry.validator && (
                                <div className="space-y-1">
                                    <p className="text-muted-foreground">Divalidasi oleh</p>
                                    <p className="font-medium">{cashEntry.validator.name}</p>
                                </div>
                            )}
                        </div>

                        {cashEntry.validated_at && (
                            <div className="space-y-1 text-sm">
                                <p className="text-muted-foreground">Waktu validasi</p>
                                <p className="font-medium">{cashEntry.validated_at}</p>
                            </div>
                        )}

                        {cashEntry.validation_status !== 'validated' && (
                            <div className="flex gap-3 pt-2">
                                <Button className="flex-1" onClick={validateEntry}>
                                    Validasi sekarang
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/finance">Kembali</Link>
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

CashEntriesShow.layout = {
    breadcrumbs: [
        { title: 'Keuangan', href: '/finance' },
        { title: 'Detail', href: '#' },
    ],
};
