import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import type { PaginatedLink } from '@/types';

export default function PaginationLinks({ links }: { links: PaginatedLink[] }) {
    return (
        <div className="flex flex-wrap items-center gap-2">
            {links.map((link) => (
                <Button
                    key={link.label}
                    variant={link.active ? 'default' : 'outline'}
                    size="sm"
                    asChild={link.url !== null}
                    disabled={link.url === null}
                >
                    {link.url ? (
                        <Link
                            href={link.url}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ) : (
                        <span dangerouslySetInnerHTML={{ __html: link.label }} />
                    )}
                </Button>
            ))}
        </div>
    );
}
