import { sqliteTable, text } from "drizzle-orm/sqlite-core";
import { collectionSchema } from "./collection.schema";

export const quizSchema = sqliteTable("quizzes", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  collectionId: text("collection_id")
    .references(() => collectionSchema.id)
    .notNull(),
  title: text("title").notNull(),
  description: text("description"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at"),
  deletedAt: text("deleted_at"),
  // Sync fields
  syncStatus: text("sync_status").notNull().default("created"), // 'created', 'updated', 'deleted', 'synced'
  lastSyncedAt: text("last_synced_at"),
});
