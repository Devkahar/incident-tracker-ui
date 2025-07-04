import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Incident types based on API response structure
export interface Incident {
  ID: number;
  Title: string;
  Description: string;
  AffectedService: string;
  RequestStatus: "PENDING" | "COMPLETED";
  AIModel: string;
  AISeverity: string;
  AICategory: string;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface CreateIncidentRequest {
  title: string;
  description: string;
  affected_service: string;
}

export interface IncidentResponse {
  data: Incident;
}

export interface IncidentsListResponse {
  data: Incident[];
}

// Form validation schema
export const createIncidentSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title must be less than 200 characters"),
  description: z.string().min(10, "Description must be at least 10 characters").max(1000, "Description must be less than 1000 characters"),
  affected_service: z.string().min(1, "Please select an affected service"),
});

export type CreateIncident = z.infer<typeof createIncidentSchema>;
