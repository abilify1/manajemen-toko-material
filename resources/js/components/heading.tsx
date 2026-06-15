import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function Heading({
    title,
    description,
    variant = 'default',
    actions,
    className,
}: {
    title: string;
    description?: string;
    variant?: 'default' | 'small';
    actions?: ReactNode;
    className?: string;
}) {
    return (
        <header
            className={cn(
                variant === 'small'
                    ? 'space-y-1'
                    : 'flex flex-col gap-4 md:flex-row md:items-end md:justify-between',
                className,
            )}
        >
            <div className={cn('space-y-1', variant === 'small' ? 'max-w-none' : 'max-w-2xl')}>
                <h2
                    className={
                        variant === 'small'
                            ? 'text-base font-medium tracking-tight'
                            : 'text-2xl font-semibold tracking-tight'
                    }
                >
                    {title}
                </h2>
                {description && <p className="text-sm leading-6 text-muted-foreground">{description}</p>}
            </div>
            {actions && <div className="flex items-center gap-3">{actions}</div>}
        </header>
    );
}
