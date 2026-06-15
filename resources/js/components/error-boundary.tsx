import { Head, Link } from '@inertiajs/react';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

type Props = {
    children: ReactNode;
};

type State = {
    hasError: boolean;
    error: Error | null;
};

export default class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: ErrorInfo): void {
        console.error('ErrorBoundary caught:', error, info.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex min-h-screen items-center justify-center p-4">
                    <Head title="Terjadi kesalahan" />
                    <Card className="max-w-md text-center">
                        <CardHeader>
                            <CardTitle>Terjadi kesalahan</CardTitle>
                            <CardDescription>
                            Aplikasi mengalami masalah yang tidak terduga.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            <p>
                            Silakan muat ulang halaman atau hubungi admin jika masalah berlanjut.
                            </p>
                            {this.state.error && (
                                <details className="mt-4 text-left">
                                    <summary className="cursor-pointer text-xs text-muted-foreground">
                                        Detail kesalahan
                                    </summary>
                                    <pre className="mt-2 max-h-48 overflow-auto rounded border bg-muted p-2 text-xs">
                                        {this.state.error.message}
                                    </pre>
                                </details>
                            )}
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

        return this.props.children;
    }
}
