import { Moon, Sun } from 'lucide-react';
import { useAppearance } from '@/hooks/use-appearance';
import { Button } from '@/components/ui/button';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { useSidebar } from '@/components/ui/sidebar';

export function ThemeToggle() {
    const { appearance, resolvedAppearance, updateAppearance } = useAppearance();
    const { state } = useSidebar();
    const isCollapsed = state === 'collapsed';

    const toggle = () => {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    };

    const label = resolvedAppearance === 'dark' ? 'Mode terang' : 'Mode gelap';

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggle}
                    className="size-8 shrink-0 text-sidebar-foreground/70 hover:text-sidebar-foreground"
                    aria-label={label}
                >
                    {resolvedAppearance === 'dark' ? (
                        <Sun className="size-4" />
                    ) : (
                        <Moon className="size-4" />
                    )}
                </Button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={8}>
                {label}
            </TooltipContent>
        </Tooltip>
    );
}
