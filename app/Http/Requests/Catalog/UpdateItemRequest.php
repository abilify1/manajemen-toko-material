<?php

namespace App\Http\Requests\Catalog;

use App\Models\Item;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateItemRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        /** @var Item $item */
        $item = $this->route('item');

        return [
            'code' => ['required', 'string', 'max:50', Rule::unique('items', 'code')->ignore($item->id)],
            'name' => ['required', 'string', 'max:180'],
            'item_category_id' => ['required', 'integer', 'exists:item_categories,id'],
            'item_unit_id' => ['required', 'integer', 'exists:item_units,id'],
            'primary_supplier_id' => ['nullable', 'integer', 'exists:suppliers,id'],
            'default_purchase_price' => ['required', 'numeric', 'min:0'],
            'default_sale_price' => ['required', 'numeric', 'min:0'],
            'minimum_stock' => ['required', 'integer', 'min:0'],
            'current_stock' => ['required', 'integer', 'min:0'],
            'requires_qc' => ['required', 'boolean'],
            'is_active' => ['required', 'boolean'],
            'notes' => ['nullable', 'string'],
        ];
    }
}
