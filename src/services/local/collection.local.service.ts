import { db } from "@/src/db";
import { collectionSchema } from "@/src/db/schemas/collection.schema";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";
import { and, eq, inArray, isNull, ne, sql } from "drizzle-orm";

export type Collection = typeof collectionSchema.$inferSelect;
export type NewCollection = typeof collectionSchema.$inferInsert;

export const createCollection = async (collection: NewCollection) => {
  try {
    const [created] = await db
      .insert(collectionSchema)
      .values({
        ...collection,
        createdAt: collection.createdAt || new Date().toISOString(),
        syncStatus: "created",
      })
      .returning();
    return created;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const getCollections = async (userId: string) => {
  return await db
    .select()
    .from(collectionSchema)
    .where(
      and(
        eq(collectionSchema.userId, userId),
        isNull(collectionSchema.deletedAt)
      )
    );
};

export const getCollectionById = async (id: string) => {
  const [collection] = await db
    .select()
    .from(collectionSchema)
    .where(eq(collectionSchema.id, id));
  return collection;
};

export const updateCollection = async (
  id: string,
  collection: Partial<Omit<NewCollection, "id" | "userId">>
) => {
  const existing = await getCollectionById(id);
  if (!existing) throw new Error("Collection not found");

  const newStatus = existing.syncStatus === "created" ? "created" : "updated";

  const [updated] = await db
    .update(collectionSchema)
    .set({
      ...collection,
      syncStatus: newStatus,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(collectionSchema.id, id))
    .returning();
  return updated;
};

export const deleteCollection = async (id: string) => {
  const [deleted] = await db
    .update(collectionSchema)
    .set({
      deletedAt: new Date().toISOString(),
      syncStatus: "deleted",
      updatedAt: new Date().toISOString(),
    })
    .where(eq(collectionSchema.id, id))
    .returning();
  return deleted;
};

export const getUnsyncedCollections = async () => {
  return await db
    .select()
    .from(collectionSchema)
    .where(ne(collectionSchema.syncStatus, "synced"));
};

export const markCollectionsAsSynced = async (ids: string[]) => {
  if (ids.length === 0) return;
  await db
    .update(collectionSchema)
    .set({ syncStatus: "synced", lastSyncedAt: new Date().toISOString() })
    .where(inArray(collectionSchema.id, ids));
};
// ...
export const upsertCollections = async (collections: Collection[]) => {
  if (collections.length === 0) return;

  // We only upsert if the local version is NOT dirty (or if we decide Server Wins)
  // For mvp: Server Wins for synced/clean items.
  // Safety: If we have a local dirty item with same ID, we SKIP it (Local Wins conflict strategy for now to avoid losing work).

  // 1. Get IDs of dirty items
  const dirtyItems = await getUnsyncedCollections();
  const dirtyIds = new Set(dirtyItems.map((d) => d.id));

  // 2. Filter out incoming items that conflict with dirty local items
  const safeToUpsert = collections.filter((c) => !dirtyIds.has(c.id));

  if (safeToUpsert.length === 0) return;

  // 3. Upsert
  // Drizzle SQLite insert options: { target: keys, set: ... }
  await db
    .insert(collectionSchema)
    .values(safeToUpsert)
    .onConflictDoUpdate({
      target: collectionSchema.id,
      set: {
        name: sql.raw(`excluded.name`), // use excluded.col_name
        description: sql.raw(`excluded.description`),
        color: sql.raw(`excluded.color`),
        icon: sql.raw(`excluded.icon`),
        iconColor: sql.raw(`excluded.icon_color`),
        updatedAt: sql.raw(`excluded.updated_at`),
        deletedAt: sql.raw(`excluded.deleted_at`),
        syncStatus: "synced",
        lastSyncedAt: new Date().toISOString(),
      },
    });
};
