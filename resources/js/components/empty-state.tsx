import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function EmptyState({
    title,
    description,
    action,
    icon,
    className,
}: {
    title: string;
    description: string;
    action?: ReactNode;
    icon?: ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/70 bg-muted/20 px-6 py-12 text-center shadow-sm', className)}>
            <div className="max-w-md space-y-3">
                {icon && <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-background text-muted-foreground">{icon}</div>}
                <h3 className="text-base font-medium tracking-tight">{title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
