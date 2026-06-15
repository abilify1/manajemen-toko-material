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

export default function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Head title="Halaman tidak ditemukan" />
            <Card className="max-w-md text-center">
                <CardHeader>
                    <CardTitle className="text-6xl font-bold text-muted-foreground">404</CardTitle>
                    <CardTitle>Halaman tidak ditemukan</CardTitle>
                    <CardDescription>
                        Halaman yang Anda cari tidak ada atau telah dipindahkan.
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                    <p>Periksa kembali URL atau navigasi dari dashboard.</p>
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
