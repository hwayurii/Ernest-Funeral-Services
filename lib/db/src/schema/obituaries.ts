import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const obituariesTable = pgTable("obituaries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  birthDate: text("birth_date").notNull(),
  deathDate: text("death_date").notNull(),
  biography: text("biography").notNull(),
  serviceDate: text("service_date").notNull(),
  serviceLocation: text("service_location").notNull(),
  photoUrl: text("photo_url"),
  submitterName: text("submitter_name").notNull(),
  submitterEmail: text("submitter_email").notNull(),
  submitterPhone: text("submitter_phone"),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertObituarySchema = createInsertSchema(obituariesTable).omit({ id: true, submittedAt: true });
export type InsertObituary = z.infer<typeof insertObituarySchema>;
export type Obituary = typeof obituariesTable.$inferSelect;
