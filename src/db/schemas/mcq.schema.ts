import { sqliteTable, text } from "drizzle-orm/sqlite-core";
import { quizSchema } from "./quizzes.schema";

export const multipleChoiceQuestionSchema = sqliteTable(
  "multiple_choice_question",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    quizId: text("quiz_id")
      .references(() => quizSchema.id)
      .notNull(),
    question: text("question").notNull(),
    options: text("options", { mode: "json" }).notNull(), // Stored as JSON string in SQLite
    correctAnswer: text("correct_answer").notNull(),
    createdAt: text("created_at").notNull(),
    updatedAt: text("updated_at"),
    deletedAt: text("deleted_at"),
    // Sync fields
    syncStatus: text("sync_status").notNull().default("created"), // 'created', 'updated', 'deleted', 'synced'
    lastSyncedAt: text("last_synced_at"),
  }
);
