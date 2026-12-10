CREATE TABLE "cart_items" (
	"id" text PRIMARY KEY NOT NULL,
	"user_email" text NOT NULL,
	"product_id" text NOT NULL,
	"quantity" integer DEFAULT 1 NOT NULL,
	"created_at" text DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "order_items" (
	"id" text PRIMARY KEY NOT NULL,
	"order_id" text NOT NULL,
	"product_id" text NOT NULL,
	"name" text NOT NULL,
	"image_url" text DEFAULT '' NOT NULL,
	"unit_price_npr" integer NOT NULL,
	"quantity" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" text PRIMARY KEY NOT NULL,
	"user_email" text NOT NULL,
	"status" text DEFAULT 'placed' NOT NULL,
	"total_npr" integer NOT NULL,
	"customer_name" text NOT NULL,
	"phone" text NOT NULL,
	"address" text NOT NULL,
	"city" text NOT NULL,
	"payment_method" text DEFAULT 'cash_on_delivery' NOT NULL,
	"created_at" text DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"category" text NOT NULL,
	"price_npr" integer NOT NULL,
	"image_url" text DEFAULT '' NOT NULL,
	"stock" integer DEFAULT 100 NOT NULL,
	"featured" boolean DEFAULT false NOT NULL,
	"created_at" text DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wishlist_items" (
	"id" text PRIMARY KEY NOT NULL,
	"user_email" text NOT NULL,
	"product_id" text NOT NULL,
	"created_at" text DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "cart_user_product_idx" ON "cart_items" USING btree ("user_email","product_id");--> statement-breakpoint
CREATE INDEX "order_items_order_idx" ON "order_items" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "orders_user_idx" ON "orders" USING btree ("user_email");--> statement-breakpoint
CREATE UNIQUE INDEX "wishlist_user_product_idx" ON "wishlist_items" USING btree ("user_email","product_id");
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-dhaka-topi','Dhaka Topi (Traditional Nepali Cap)','Hand-woven Dhaka fabric cap, a national symbol.','Clothing',1200,'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-pashmina-shawl','Pashmina Shawl','Soft Himalayan pashmina blend shawl.','Clothing',4500,'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-woolen-jacket','Woolen Jacket','Warm hand-knit woolen jacket for the hills.','Clothing',3800,'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-singing-bowl','Tibetan Singing Bowl','Hand-hammered bronze singing bowl with mallet.','Handicrafts',3200,'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-thangka','Thangka Painting','Hand-painted Buddhist thangka on cotton canvas.','Handicrafts',8500,'https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-khukuri','Ceremonial Khukuri Knife','Traditional Gurkha khukuri with wooden sheath, decorative.','Handicrafts',5500,'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-ilam-tea','Ilam Orthodox Tea (250g)','Premium whole-leaf black tea from Ilam.','Food & Tea',850,'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-himalayan-honey','Wild Himalayan Honey (500g)','Raw wild honey from the Himalayan foothills.','Food & Tea',1100,'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-timur-spice','Timur Pepper Spice (50g)','Citrusy Nepali Sichuan pepper for achar and curries.','Food & Tea',350,'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-yarsha-coffee','Gulmi Arabica Coffee (250g)','Medium-roast Nepali arabica beans.','Food & Tea',950,'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-trekking-boots','Trekking Boots','Waterproof boots for Himalayan trails.','Outdoors',7800,'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-daypack','Trekking Daypack 30L','Lightweight 30L daypack with rain cover.','Outdoors',3400,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-prayer-flags','Prayer Flags Set','Five-colour lungta prayer flags, 10 metres.','Home Decor',450,'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-lokta-notebook','Lokta Paper Notebook','Handmade lokta bark paper journal.','Home Decor',600,'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-incense','Nepali Incense Bundle','Herbal Himalayan incense sticks, 6 packs.','Home Decor',500,'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('p-silver-necklace','Silver Filigree Necklace','Handcrafted Newari silver filigree pendant necklace.','Jewelry',6200,'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('e-smartphone','Smartphone 128GB','6.1-inch display smartphone with dual camera and all-day battery.','Electronics',42999,'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80&auto=format&fit=crop',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('e-headphones-wireless','Wireless Over-Ear Headphones','Bluetooth headphones with deep bass and 30-hour battery.','Electronics',6999,'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80&auto=format&fit=crop',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('e-headphones-color','Studio Headphones','Comfortable closed-back headphones for music and calls.','Electronics',3499,'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('e-headphones-wired','Wired Stereo Headphones','Lightweight wired headphones with clear sound.','Electronics',1799,'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('f-linen-shirts','Everyday Cotton Shirt Collection','Breathable cotton shirts in neutral tones.','Fashion',2499,'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('f-yellow-tracksuit','Yellow Lounge Tracksuit Set','Soft cropped hoodie and jogger set.','Fashion',3299,'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80&auto=format&fit=crop',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('m-graphic-tee','Men''s Graphic Cotton T-Shirt','Black cotton tee with a bold graphic print.','Men''s Clothing',1199,'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('m-navy-suit','Men''s Navy Slim-Fit Suit Jacket','Tailored navy blazer for office and events.','Men''s Clothing',9999,'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80&auto=format&fit=crop',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('m-white-tee','Men''s Classic White T-Shirt','Plain crew-neck tee in soft cotton.','Men''s Clothing',899,'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('w-floral-dress','Women''s Floral Summer Dress','Light floral wrap dress, perfect for warm days.','Women''s Clothing',3499,'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80&auto=format&fit=crop',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('w-sweatshirt','Women''s White Crew Sweatshirt','Cozy fleece-lined sweatshirt.','Women''s Clothing',2199,'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('s-red-runner','Red Running Shoes','Flexible knit running shoes with cushioned sole.','Shoes',5999,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('s-pastel-sneakers','Pastel Low-Top Sneakers','Colour-blocked leather sneakers.','Shoes',6499,'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('s-black-trainer','Black Performance Trainers','Lightweight trainers for gym and street.','Shoes',5499,'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('b-makeup-palette','Makeup Starter Palette Kit','Eyeshadow palette with brushes and essentials.','Beauty & Personal Care',2999,'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80&auto=format&fit=crop',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('b-grooming-set','Men''s Grooming Cleanser & Serum Set','Face wash and serum duo for daily care.','Beauty & Personal Care',1899,'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('h-cookware-set','Red Cookware Set','Non-stick cookware set for the family kitchen.','Home & Living',7499,'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('a-smartwatch','Minimal White Smartwatch','Fitness tracking smartwatch with silicone strap.','Accessories',4999,'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop',100,true) ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "products" ("id","name","description","category","price_npr","image_url","stock","featured") VALUES ('a-sunglasses','Classic Black Sunglasses','UV400 wayfarer-style sunglasses.','Accessories',1499,'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80&auto=format&fit=crop',100,false) ON CONFLICT ("id") DO NOTHING;
