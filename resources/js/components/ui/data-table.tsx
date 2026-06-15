import type { ReactNode } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export function DataTable({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <div className={cn('overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm', className)}>
            <div className="overflow-x-auto">
                <table className="min-w-full text-sm">{children}</table>
            </div>
        </div>
    );
}

export function DataTableHeadCell({ children, className }: { children: ReactNode; className?: string }) {
    return <th className={cn('px-4 py-3 font-medium text-foreground', className)}>{children}</th>;
}

export function DataTableCell({ children, className }: { children: ReactNode; className?: string }) {
    return <td className={cn('px-4 py-3 align-top', className)}>{children}</td>;
}

export function DataTableSkeletonRows({ columns, rows = 4 }: { columns: number; rows?: number }) {
    return Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={rowIndex} className="border-t border-border/70">
            {Array.from({ length: columns }).map((__, columnIndex) => (
                <td key={columnIndex} className="px-4 py-3">
                    <Skeleton
                        className={cn(
                            'h-4 rounded-full',
                            columnIndex === 0 ? 'w-20' : columnIndex === columns - 1 ? 'ml-auto w-16' : 'w-3/4',
                        )}
                    />
                </td>
            ))}
        </tr>
    ));
}
