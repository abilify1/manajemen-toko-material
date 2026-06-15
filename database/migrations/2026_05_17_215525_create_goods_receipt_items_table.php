<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('goods_receipt_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('goods_receipt_id')->constrained()->cascadeOnUpdate()->cascadeOnDelete();
            $table->foreignId('item_id')->constrained()->cascadeOnUpdate()->restrictOnDelete();
            $table->unsignedInteger('quantity');
            $table->unsignedInteger('received_quantity');
            $table->unsignedInteger('approved_quantity')->nullable();
            $table->decimal('purchase_price', 15, 2);
            $table->decimal('line_total', 15, 2);
            $table->string('qc_status', 30)->default('pending')->index();
            $table->text('qc_notes')->nullable();
            $table->foreignId('qc_checked_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('qc_checked_at')->nullable();
            $table->timestamps();

            $table->index(['goods_receipt_id', 'qc_status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('goods_receipt_items');
    }
};
