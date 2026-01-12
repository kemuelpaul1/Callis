import { db } from "@/src/db";
import { multipleChoiceQuestionSchema } from "@/src/db/schemas/mcq.schema";
import { quizSchema } from "@/src/db/schemas/quizzes.schema";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";
import { and, eq, inArray, isNull, ne, sql } from "drizzle-orm";

export type Mcq = typeof multipleChoiceQuestionSchema.$inferSelect;
export type NewMcq = typeof multipleChoiceQuestionSchema.$inferInsert;

export const createMcq = async (mcq: NewMcq) => {
  try {
    const [created] = await db
      .insert(multipleChoiceQuestionSchema)
      .values({
        ...mcq,
        createdAt: mcq.createdAt || new Date().toISOString(),
        syncStatus: "created",
      })
      .returning();
    return created;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const getMcqsByQuizId = async (quizId: string) => {
  return await db
    .select()
    .from(multipleChoiceQuestionSchema)
    .where(
      and(
        eq(multipleChoiceQuestionSchema.quizId, quizId),
        isNull(multipleChoiceQuestionSchema.deletedAt)
      )
    );
};

export const getMcqsByCollectionId = async (collectionId: string) => {
  const result = await db
    .select()
    .from(multipleChoiceQuestionSchema)
    .innerJoin(
      quizSchema,
      eq(multipleChoiceQuestionSchema.quizId, quizSchema.id)
    )
    .where(
      and(
        eq(quizSchema.collectionId, collectionId),
        isNull(multipleChoiceQuestionSchema.deletedAt)
      )
    );

  return result.map((r) => r.multiple_choice_question);
};

export const getMcqById = async (id: string) => {
  const [mcq] = await db
    .select()
    .from(multipleChoiceQuestionSchema)
    .where(eq(multipleChoiceQuestionSchema.id, id));
  return mcq;
};

export const updateMcq = async (
  id: string,
  mcq: Partial<Omit<NewMcq, "id" | "userId" | "quizId">>
) => {
  const existing = await getMcqById(id);
  if (!existing) throw new Error("MCQ not found");

  const newStatus = existing.syncStatus === "created" ? "created" : "updated";

  const [updated] = await db
    .update(multipleChoiceQuestionSchema)
    .set({
      ...mcq,
      syncStatus: newStatus,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(multipleChoiceQuestionSchema.id, id))
    .returning();
  return updated;
};

export const deleteMcq = async (id: string) => {
  const [deleted] = await db
    .update(multipleChoiceQuestionSchema)
    .set({
      deletedAt: new Date().toISOString(),
      syncStatus: "deleted",
      updatedAt: new Date().toISOString(),
    })
    .where(eq(multipleChoiceQuestionSchema.id, id))
    .returning();
  return deleted;
};

export const getUnsyncedMcqs = async () => {
  return await db
    .select()
    .from(multipleChoiceQuestionSchema)
    .where(ne(multipleChoiceQuestionSchema.syncStatus, "synced"));
};

export const markMcqsAsSynced = async (ids: string[]) => {
  if (ids.length === 0) return;
  await db
    .update(multipleChoiceQuestionSchema)
    .set({ syncStatus: "synced", lastSyncedAt: new Date().toISOString() })
    .where(inArray(multipleChoiceQuestionSchema.id, ids));
};

export const upsertMcqs = async (mcqs: Mcq[]) => {
  if (mcqs.length === 0) return;

  // We only upsert if the local version is NOT dirty (or if we decide Server Wins)
  // For mvp: Server Wins for synced/clean items.
  // Safety: If we have a local dirty item with same ID, we SKIP it.

  // 1. Get IDs of dirty items
  const dirtyItems = await getUnsyncedMcqs();
  const dirtyIds = new Set(dirtyItems.map((d) => d.id));

  // 2. Filter out incoming items that conflict with dirty local items
  const safeToUpsert = mcqs.filter((c) => !dirtyIds.has(c.id));

  if (safeToUpsert.length === 0) return;

  // 3. Upsert
  await db
    .insert(multipleChoiceQuestionSchema)
    .values(safeToUpsert)
    .onConflictDoUpdate({
      target: multipleChoiceQuestionSchema.id,
      set: {
        question: sql.raw(`excluded.question`),
        options: sql.raw(`excluded.options`),
        correctAnswer: sql.raw(`excluded.correct_answer`),
        updatedAt: sql.raw(`excluded.updated_at`),
        deletedAt: sql.raw(`excluded.deleted_at`),
        syncStatus: "synced",
        lastSyncedAt: new Date().toISOString(),
      },
    });
};
