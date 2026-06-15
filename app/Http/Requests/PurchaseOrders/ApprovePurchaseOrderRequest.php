<?php

namespace App\Http\Requests\PurchaseOrders;

use Illuminate\Foundation\Http\FormRequest;

class ApprovePurchaseOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'action' => ['required', 'string', 'in:approved,rejected'],
            'rejection_reason' => ['required_if:action,rejected', 'nullable', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            'action.required' => 'Pilih aksi approve atau reject.',
            'action.in' => 'Aksi harus approved atau rejected.',
            'rejection_reason.required_if' => 'Alasan penolakan wajib diisi.',
        ];
    }
}
