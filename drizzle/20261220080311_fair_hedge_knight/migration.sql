ALTER TABLE "cart_item" DROP CONSTRAINT "cart_item_quntity_check";--> statement-breakpoint
ALTER TABLE "cart_item" ADD CONSTRAINT "cart_item_quantity_check" CHECK ("quantity" BETWEEN 1 AND 99);