<?php

namespace App\Http\Requests\GoodsReceipts;

use Illuminate\Foundation\Http\FormRequest;

class ApproveGoodsReceiptRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'items' => ['required', 'array', 'min:1'],
            'items.*.qc_status' => ['required', 'in:approved,damaged,returned'],
            'items.*.approved_quantity' => ['required', 'integer', 'min:0'],
            'items.*.qc_notes' => ['nullable', 'string'],
        ];
    }
}
