import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

export default function Forbidden() {
    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Head title="Akses ditolak" />
            <Card className="max-w-md text-center">
                <CardHeader>
                    <CardTitle className="text-6xl font-bold text-muted-foreground">403</CardTitle>
                    <CardTitle>Akses ditolak</CardTitle>
                    <CardDescription>
                        Anda tidak memiliki izin untuk mengakses halaman ini.
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                    <p>Hubungi admin jika Anda memerlukan akses.</p>
                </CardContent>
                <CardFooter className="justify-center gap-3">
                    <Button asChild>
                        <Link href="/dashboard">Ke dashboard</Link>
                    </Button>
                    <Button variant="outline" onClick={() => window.history.back()}>
                        Kembali
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
