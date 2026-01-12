import { sqliteTable, text } from "drizzle-orm/sqlite-core";
import { quizSchema } from "./quizzes.schema";

export const quizAttemptsSchema = sqliteTable("quiz_attempts", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  quizId: text("quiz_id")
    .references(() => quizSchema.id)
    .notNull(),
  score: text("score").notNull(),
  answers_jsonb: text("answers_jsonb").notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at"),
  deletedAt: text("deleted_at"),
  // Sync fields
  syncStatus: text("sync_status").notNull().default("created"), // 'created', 'updated', 'deleted', 'synced'
  lastSyncedAt: text("last_synced_at"),
});
