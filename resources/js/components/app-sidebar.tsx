import { Link, usePage } from '@inertiajs/react';
import { ArrowLeftRight, Boxes, ClipboardList, LayoutGrid, PackageCheck, Receipt, ScrollText, ShieldAlert, ShieldCheck, Truck, Handshake, Banknote, CalendarDays } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { useAppearance } from '@/hooks/use-appearance';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { ThemeToggle } from '@/components/theme-toggle';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dasbor',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Barang',
        href: '/items',
        icon: Boxes,
    },
    {
        title: 'Pemasok',
        href: '/suppliers',
        icon: Truck,
    },
    {
        title: 'Penerimaan Barang',
        href: '/goods-receipts',
        icon: PackageCheck,
    },
    {
        title: 'Pembelian',
        href: '/purchase-orders',
        icon: ClipboardList,
    },
    {
        title: 'Penjualan',
        href: '/sales',
        icon: Receipt,
    },
    {
        title: 'Mutasi Stok',
        href: '/stock-movements',
        icon: ArrowLeftRight,
    },
    {
        title: 'Audit',
        href: '/audit',
        icon: ShieldAlert,
    },
    {
        title: 'Keuangan',
        href: '/finance',
        icon: Banknote,
    },
    {
        title: 'Hutang',
        href: '/finance/payables',
        icon: Handshake,
    },
    {
        title: 'Piutang',
        href: '/finance/receivables',
        icon: Handshake,
    },
    {
        title: 'Laporan',
        href: '/reports/inventory',
        icon: ScrollText,
    },
    {
        title: 'SDM',
        href: '/hr/employees',
        icon: ShieldCheck,
    },
    {
        title: 'Cuti',
        href: '/hr/leave-requests',
        icon: CalendarDays,
    },
];

export function AppSidebar() {
    const { auth } = usePage().props;
    const { appearance } = useAppearance();
    const permissions = new Set(auth.permissions ?? []);

    const filteredMainNavItems = mainNavItems.filter((item) => {
        switch (item.title) {
            case 'Barang':
                return permissions.has('items.view');
            case 'Pemasok':
                return permissions.has('suppliers.view');
            case 'Penerimaan Barang':
                return permissions.has('goods_receipts.view');
            case 'Pembelian':
                return permissions.has('purchase_orders.view');
            case 'Penjualan':
                return permissions.has('sales.view');
            case 'Mutasi Stok':
                return permissions.has('inventory.view');
            case 'Audit':
                return permissions.has('audit.view');
            case 'Keuangan':
                return permissions.has('finance.view');
            case 'Hutang':
                return permissions.has('finance.view');
            case 'Piutang':
                return permissions.has('finance.view');
            case 'Laporan':
                return permissions.has('reports.view');
            case 'SDM':
                return permissions.has('employees.view') || permissions.has('attendances.manage');
            case 'Cuti':
                return permissions.has('employees.view');
            default:
                return true;
        }
    });

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader className="px-2 pt-3">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            className="h-auto rounded-2xl border border-sidebar-border/70 bg-sidebar-accent/30 px-3 py-3 shadow-sm shadow-black/5 hover:bg-sidebar-accent/50"
                        >
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <p className="px-3 pt-3 text-[11px] font-medium uppercase tracking-[0.28em] text-sidebar-foreground/50">
                    Operasional toko material
                </p>
            </SidebarHeader>

            <SidebarContent className="px-2 py-1">
                <NavMain items={filteredMainNavItems} />
            </SidebarContent>

            <SidebarFooter className="gap-3 border-t border-sidebar-border/70 px-2 py-3">
                <div className="flex items-center gap-2 px-2">
                    <ThemeToggle />
                    <span className="text-xs text-sidebar-foreground/50 group-data-[collapsible=icon]:hidden">
                        {appearance === 'light' ? 'Mode terang' : appearance === 'dark' ? 'Mode gelap' : 'Ikuti sistem'}
                    </span>
                </div>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
