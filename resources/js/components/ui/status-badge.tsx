import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';

type StatusVariant = 'default' | 'secondary' | 'destructive' | 'outline';

const positiveStatuses = new Set(['active', 'approved', 'completed', 'confirmed', 'paid', 'posted', 'success', 'validated']);
const warningStatuses = new Set(['pending', 'draft', 'processing', 'review', 'partial', 'open', 'awaiting']);
const destructiveStatuses = new Set(['inactive', 'rejected', 'cancelled', 'canceled', 'failed', 'void', 'disabled', 'unpaid', 'overdue']);

function formatStatus(status: string) {
    const normalized = status.toLowerCase().replace(/[_-]+/g, ' ').trim();

    const labelMap: Record<string, string> = {
        active: 'Aktif',
        inactive: 'Tidak aktif',
        approved: 'Disetujui',
        rejected: 'Ditolak',
        pending: 'Menunggu',
        draft: 'Draf',
        completed: 'Selesai',
        confirmed: 'Dikonfirmasi',
        paid: 'Lunas',
        unpaid: 'Belum lunas',
        processing: 'Diproses',
        review: 'Tinjau',
        partial: 'Sebagian',
        open: 'Terbuka',
        awaiting: 'Menunggu',
        cancelled: 'Dibatalkan',
        canceled: 'Dibatalkan',
        failed: 'Gagal',
        void: 'Void',
        disabled: 'Dinonaktifkan',
        success: 'Sukses',
        validated: 'Tervalidasi',
        'low stock': 'Stok menipis',
    };

    if (labelMap[normalized]) {
        return labelMap[normalized];
    }

    return status
        .replace(/[_-]+/g, ' ')
        .trim()
        .replace(/\b\w/g, (character) => character.toUpperCase());
}

function resolveVariant(status: string): StatusVariant {
    const normalized = status.toLowerCase().replace(/[_-]+/g, ' ').trim();

    if ([...positiveStatuses].some((value) => normalized.includes(value))) {
        return 'default';
    }

    if ([...warningStatuses].some((value) => normalized.includes(value))) {
        return 'secondary';
    }

    if ([...destructiveStatuses].some((value) => normalized.includes(value))) {
        return 'destructive';
    }

    return 'outline';
}

export default function StatusBadge({
    status,
    label,
    variant,
}: {
    status: string | boolean | null | undefined;
    label?: ReactNode;
    variant?: StatusVariant;
}) {
    const normalized = typeof status === 'boolean' ? (status ? 'active' : 'inactive') : (status?.toString().trim() || 'unknown');

    return <Badge variant={variant ?? resolveVariant(normalized)}>{label ?? formatStatus(normalized)}</Badge>;
}
