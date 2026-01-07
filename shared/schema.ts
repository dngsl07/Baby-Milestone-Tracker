import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/auth";

// We'll define schemas for Zod validation, even if we use LocalStorage.
// These mimic what a DB table would look like.

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  birthDate: text("birth_date").notNull(), // ISO Date string
  feedingType: text("feeding_type", { enum: ["breast", "formula", "mixed"] }).notNull(),
  sex: text("sex", { enum: ["male", "female"] }).default("male"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const growthMeasurements = pgTable("growth_measurements", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").notNull(),
  date: text("date").notNull(), // ISO Date string
  weightKg: text("weight_kg"), // Store as text for decimal precision
  heightCm: text("height_cm"), // Store as text for decimal precision
  sex: text("sex", { enum: ["male", "female"] }).notNull(),
});

export const logs = pgTable("logs", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").notNull(),
  timestamp: text("timestamp").notNull(), // ISO Date string when log was created
  amountMl: integer("amount_ml").notNull(),
  sleepHours: text("sleep_hours"), // Store as text for decimal precision
  feedTime: text("feed_time"), // ISO DateTime for when milk feed occurred
  sleepStart: text("sleep_start"), // ISO DateTime for when sleep started
  sleepEnd: text("sleep_end"), // ISO DateTime for when sleep ended
  note: text("note"),
  type: text("type", { enum: ["milk", "sleep", "diaper"] }).default("milk"),
});

export const insertProfileSchema = createInsertSchema(profiles).omit({ 
  id: true, 
  createdAt: true 
}).extend({
  name: z.string().min(1, "Name is required"),
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  sex: z.enum(["male", "female"]).optional().default("male"),
});

export const insertLogSchema = createInsertSchema(logs).omit({ 
  id: true,
  profileId: true,
  timestamp: true,
}).extend({
  amountMl: z.number().min(0, "Amount must be positive").optional().default(0),
  sleepHours: z.string().optional(),
  feedTime: z.string().optional(),
  sleepStart: z.string().optional(),
  sleepEnd: z.string().optional(),
});

export const insertGrowthSchema = createInsertSchema(growthMeasurements).omit({ 
  id: true,
  profileId: true,
}).extend({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  weightKg: z.string().optional(),
  heightCm: z.string().optional(),
  sex: z.enum(["male", "female"]),
});

export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type Log = typeof logs.$inferSelect & { 
  sleepHours?: string | null;
  feedTime?: string | null;
  sleepStart?: string | null;
  sleepEnd?: string | null;
};
export type InsertLog = z.infer<typeof insertLogSchema>;
export type GrowthMeasurement = typeof growthMeasurements.$inferSelect;
export type InsertGrowth = z.infer<typeof insertGrowthSchema>;

// Mock Data Types for Milestones
export interface Milestone {
  id: string;
  category: "Feeding" | "Sleep" | "Motor" | "Communication";
  title: string;
  ageRange: string; // e.g. "0-3 months"
  description: string; // Reassuring explanation
  transitionGuide: {
    steps: string[];
    tips: string[];
  };
}
