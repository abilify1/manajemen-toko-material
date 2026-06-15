<?php

namespace App\Http\Controllers;

use App\Models\StockMovement;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StockMovementController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));

        $movements = StockMovement::query()
            ->with(['item:id,code,name', 'creator:id,name'])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($searchQuery) use ($search): void {
                    $searchQuery->where('movement_type', 'like', "%{$search}%")
                        ->orWhereHas('item', fn ($itemQuery) => $itemQuery->where(function ($itemSearchQuery) use ($search): void {
                            $itemSearchQuery->where('name', 'like', "%{$search}%")
                                ->orWhere('code', 'like', "%{$search}%");
                        }));
                });
            })
            ->latest('happened_at')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('inventory/stock-movements/index', [
            'filters' => ['search' => $search],
            'movements' => $movements,
        ]);
    }
}
