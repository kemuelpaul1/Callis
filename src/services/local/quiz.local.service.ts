import { db } from "@/src/db";
import { quizSchema } from "@/src/db/schemas/quizzes.schema";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";
import { and, eq, inArray, isNull, ne, sql } from "drizzle-orm";

export type Quiz = typeof quizSchema.$inferSelect;
export type NewQuiz = typeof quizSchema.$inferInsert;

export const createQuiz = async (quiz: NewQuiz) => {
  try {
    const [created] = await db
      .insert(quizSchema)
      .values({
        ...quiz,
        createdAt: quiz.createdAt || new Date().toISOString(),
        syncStatus: "created",
      })
      .returning();
    return created;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const getQuizzesByCollectionId = async (collectionId: string) => {
  return await db
    .select()
    .from(quizSchema)
    .where(
      and(
        eq(quizSchema.collectionId, collectionId),
        isNull(quizSchema.deletedAt)
      )
    );
};

export const getQuizById = async (id: string) => {
  const [quiz] = await db
    .select()
    .from(quizSchema)
    .where(eq(quizSchema.id, id));
  return quiz;
};

export const updateQuiz = async (
  id: string,
  quiz: Partial<Omit<NewQuiz, "id" | "userId" | "collectionId">>
) => {
  const existing = await getQuizById(id);
  if (!existing) throw new Error("Quiz not found");

  const newStatus = existing.syncStatus === "created" ? "created" : "updated";

  const [updated] = await db
    .update(quizSchema)
    .set({
      ...quiz,
      syncStatus: newStatus,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(quizSchema.id, id))
    .returning();
  return updated;
};

export const deleteQuiz = async (id: string) => {
  const [deleted] = await db
    .update(quizSchema)
    .set({
      deletedAt: new Date().toISOString(),
      syncStatus: "deleted",
      updatedAt: new Date().toISOString(),
    })
    .where(eq(quizSchema.id, id))
    .returning();
  return deleted;
};

export const getUnsyncedQuizzes = async () => {
  return await db
    .select()
    .from(quizSchema)
    .where(ne(quizSchema.syncStatus, "synced"));
};

export const markQuizzesAsSynced = async (ids: string[]) => {
  if (ids.length === 0) return;
  await db
    .update(quizSchema)
    .set({ syncStatus: "synced", lastSyncedAt: new Date().toISOString() })
    .where(inArray(quizSchema.id, ids));
};

export const upsertQuizzes = async (quizzes: Quiz[]) => {
  if (quizzes.length === 0) return;

  // We only upsert if the local version is NOT dirty (or if we decide Server Wins)
  // For mvp: Server Wins for synced/clean items.
  // Safety: If we have a local dirty item with same ID, we SKIP it.

  // 1. Get IDs of dirty items
  const dirtyItems = await getUnsyncedQuizzes();
  const dirtyIds = new Set(dirtyItems.map((d) => d.id));

  // 2. Filter out incoming items that conflict with dirty local items
  const safeToUpsert = quizzes.filter((c) => !dirtyIds.has(c.id));

  if (safeToUpsert.length === 0) return;

  // 3. Upsert
  await db
    .insert(quizSchema)
    .values(safeToUpsert)
    .onConflictDoUpdate({
      target: quizSchema.id,
      set: {
        title: sql.raw(`excluded.title`),
        description: sql.raw(`excluded.description`),
        updatedAt: sql.raw(`excluded.updated_at`),
        deletedAt: sql.raw(`excluded.deleted_at`),
        syncStatus: "synced",
        lastSyncedAt: new Date().toISOString(),
      },
    });
};
