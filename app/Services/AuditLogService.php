<?php

namespace App\Services;

use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Http\Request;

class AuditLogService
{
    public function record(string $module, string $action, ?User $actor = null, mixed $auditable = null, array $metadata = [], array $oldValues = [], array $newValues = []): AuditLog
    {
        return AuditLog::create([
            'user_id' => $actor?->id,
            'module' => $module,
            'action' => $action,
            'reference_type' => $auditable ? $auditable::class : ($metadata['reference_type'] ?? null),
            'reference_id' => $auditable?->id ?? ($metadata['reference_id'] ?? null),
            'description' => $metadata['description'] ?? null,
            'old_values' => $oldValues ?: null,
            'new_values' => array_merge($metadata, $newValues) ?: null,
            'ip_address' => $metadata['ip_address'] ?? request()?->ip(),
            'user_agent' => $metadata['user_agent'] ?? request()?->userAgent(),
        ]);
    }

    public function fromRequest(Request $request, string $module, string $action, ?User $actor = null, mixed $auditable = null, array $metadata = [], array $oldValues = [], array $newValues = []): AuditLog
    {
        $metadata = array_merge($metadata, [
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return $this->record($module, $action, $actor, $auditable, $metadata, $oldValues, $newValues);
    }
}
