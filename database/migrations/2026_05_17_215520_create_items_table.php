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
        Schema::create('items', function (Blueprint $table) {
            $table->id();
            $table->string('code', 50)->unique();
            $table->string('name', 180)->index();
            $table->foreignId('item_category_id')->constrained()->cascadeOnUpdate()->restrictOnDelete();
            $table->foreignId('item_unit_id')->constrained()->cascadeOnUpdate()->restrictOnDelete();
            $table->foreignId('primary_supplier_id')->nullable()->constrained('suppliers')->nullOnDelete();
            $table->decimal('default_purchase_price', 15, 2)->default(0);
            $table->decimal('default_sale_price', 15, 2)->default(0);
            $table->integer('minimum_stock')->default(0)->index();
            $table->integer('current_stock')->default(0)->index();
            $table->boolean('requires_qc')->default(true);
            $table->boolean('is_active')->default(true)->index();
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};
