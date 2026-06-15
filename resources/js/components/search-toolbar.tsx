import { Search } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function SearchToolbar({
    value,
    onChange,
    onSubmit,
    placeholder,
    submitLabel = 'Apply filter',
    action,
}: {
    value: string;
    onChange: (value: string) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    placeholder: string;
    submitLabel?: string;
    action?: ReactNode;
}) {
    return (
        <form onSubmit={onSubmit} className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
                <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <Input
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    className="pl-9"
                    placeholder={placeholder}
                />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="submit" className="sm:min-w-28">
                    {submitLabel}
                </Button>
                {action}
            </div>
        </form>
    );
}
