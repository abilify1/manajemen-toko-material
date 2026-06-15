import { Search } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';

type FilterBarProps = {
    value: string;
    onChange: (value: string) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    placeholder: string;
    submitLabel?: string;
    loading?: boolean;
    actions?: ReactNode;
    children?: ReactNode;
    filtersClassName?: string;
    className?: string;
};

export default function FilterBar({
    value,
    onChange,
    onSubmit,
    placeholder,
    submitLabel = 'Terapkan filter',
    loading = false,
    actions,
    children,
    filtersClassName,
    className,
}: FilterBarProps) {
    return (
        <form onSubmit={onSubmit} className={cn('rounded-2xl border border-border/70 bg-muted/20 p-4 shadow-sm', className)}>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={value}
                        onChange={(event) => onChange(event.target.value)}
                        className="pl-9"
                        placeholder={placeholder}
                        disabled={loading}
                    />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button type="submit" className="sm:min-w-36" disabled={loading}>
                        {loading ? (
                            <>
                                <Spinner className="size-4" />
                                Menerapkan
                            </>
                        ) : (
                            submitLabel
                        )}
                    </Button>
                    {actions}
                </div>
            </div>

            {children && <div className={cn('grid gap-3 md:grid-cols-2 xl:grid-cols-3', filtersClassName)}>{children}</div>}
        </form>
    );
}
