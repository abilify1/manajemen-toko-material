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

export default function ServerError() {
    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Head title="Kesalahan server" />
            <Card className="max-w-md text-center">
                <CardHeader>
                    <CardTitle className="text-6xl font-bold text-muted-foreground">500</CardTitle>
                    <CardTitle>Kesalahan server</CardTitle>
                    <CardDescription>
                        Terjadi masalah pada server. Silakan coba lagi nanti.
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                    <p>Hubungi admin jika masalah berlanjut.</p>
                </CardContent>
                <CardFooter className="justify-center gap-3">
                    <Button onClick={() => window.location.reload()}>
                        Muat ulang
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href="/dashboard">Dashboard</Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
