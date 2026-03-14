import { pgTable, serial, text, numeric, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const funeralPackagesTable = pgTable("funeral_packages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  tier: text("tier").notNull(),
  description: text("description").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  includedServices: jsonb("included_services").notNull().$type<string[]>(),
  isFeatured: boolean("is_featured").notNull().default(false),
});

export const insertFuneralPackageSchema = createInsertSchema(funeralPackagesTable).omit({ id: true });
export type InsertFuneralPackage = z.infer<typeof insertFuneralPackageSchema>;
export type FuneralPackage = typeof funeralPackagesTable.$inferSelect;
