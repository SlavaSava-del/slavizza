CREATE INDEX "cart_item_cart_variant_idx" ON "cart_item" ("cart_id","product_variant_id");--> statement-breakpoint
ALTER TABLE "cart" ADD CONSTRAINT "cart_total_amount_check" CHECK ("total_amount" >= 0);--> statement-breakpoint
ALTER TABLE "cart_item" ADD CONSTRAINT "cart_item_quntity_check" CHECK ("quantity" BETWEEN 1 AND 99);