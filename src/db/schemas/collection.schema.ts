import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const collectionSchema = sqliteTable("collection", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  color: text("color"),
  icon: text("icon"),
  isFavorite: integer("is_favorite", { mode: "boolean" })
    .notNull()
    .default(false),
  iconColor: text("icon_color"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at"),
  deletedAt: text("deleted_at"),
  syncStatus: text("sync_status").notNull().default("created"), // 'created' | 'updated' | 'deleted' | 'synced'
  lastSyncedAt: text("last_synced_at"),
});
