import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const preplanningTable = pgTable("preplanning_submissions", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  dateOfBirth: text("date_of_birth").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  zipCode: text("zip_code").notNull(),
  servicePreference: text("service_preference").notNull(),
  additionalWishes: text("additional_wishes"),
  hasExistingPolicy: boolean("has_existing_policy").notNull().default(false),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertPreplanningSchema = createInsertSchema(preplanningTable).omit({ id: true, submittedAt: true });
export type InsertPreplanning = z.infer<typeof insertPreplanningSchema>;
export type Preplanning = typeof preplanningTable.$inferSelect;
