import { pgTable, serial, text, numeric, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const funeralServicesTable = pgTable("funeral_services", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  priceFrom: numeric("price_from", { precision: 10, scale: 2 }).notNull(),
  features: jsonb("features").notNull().$type<string[]>(),
  isPopular: boolean("is_popular").notNull().default(false),
});

export const insertFuneralServiceSchema = createInsertSchema(funeralServicesTable).omit({ id: true });
export type InsertFuneralService = z.infer<typeof insertFuneralServiceSchema>;
export type FuneralService = typeof funeralServicesTable.$inferSelect;
