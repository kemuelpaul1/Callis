import { db } from "@/src/db";
import { quizAttemptsSchema } from "@/src/db/schemas/quiz_attempts";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";
import { and, desc, eq, inArray, isNull, ne, sql } from "drizzle-orm";

export type QuizAttempt = typeof quizAttemptsSchema.$inferSelect;
export type NewQuizAttempt = typeof quizAttemptsSchema.$inferInsert;

export const createQuizAttempt = async (attempt: NewQuizAttempt) => {
  try {
    const [created] = await db
      .insert(quizAttemptsSchema)
      .values({
        ...attempt,
        createdAt: attempt.createdAt || new Date().toISOString(),
        syncStatus: "created",
      })
      .returning();
    return created;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const getQuizAttemptsByQuizId = async (quizId: string) => {
  return await db
    .select()
    .from(quizAttemptsSchema)
    .where(
      and(
        eq(quizAttemptsSchema.quizId, quizId),
        isNull(quizAttemptsSchema.deletedAt)
      )
    )
    .orderBy(desc(quizAttemptsSchema.createdAt));
};

export const getQuizAttemptById = async (id: string) => {
  const [attempt] = await db
    .select()
    .from(quizAttemptsSchema)
    .where(eq(quizAttemptsSchema.id, id));
  return attempt;
};

export const updateQuizAttempt = async (
  id: string,
  attempt: Partial<Omit<NewQuizAttempt, "id" | "userId" | "quizId">>
) => {
  const existing = await getQuizAttemptById(id);
  if (!existing) throw new Error("Quiz attempt not found");

  const newStatus = existing.syncStatus === "created" ? "created" : "updated";

  const [updated] = await db
    .update(quizAttemptsSchema)
    .set({
      ...attempt,
      syncStatus: newStatus,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(quizAttemptsSchema.id, id))
    .returning();
  return updated;
};

export const deleteQuizAttempt = async (id: string) => {
  const [deleted] = await db
    .update(quizAttemptsSchema)
    .set({
      deletedAt: new Date().toISOString(),
      syncStatus: "deleted",
      updatedAt: new Date().toISOString(),
    })
    .where(eq(quizAttemptsSchema.id, id))
    .returning();
  return deleted;
};

export const getUnsyncedQuizAttempts = async () => {
  return await db
    .select()
    .from(quizAttemptsSchema)
    .where(ne(quizAttemptsSchema.syncStatus, "synced"));
};

export const markQuizAttemptsAsSynced = async (ids: string[]) => {
  if (ids.length === 0) return;
  await db
    .update(quizAttemptsSchema)
    .set({ syncStatus: "synced", lastSyncedAt: new Date().toISOString() })
    .where(inArray(quizAttemptsSchema.id, ids));
};

export const upsertQuizAttempts = async (attempts: QuizAttempt[]) => {
  if (attempts.length === 0) return;

  const dirtyItems = await getUnsyncedQuizAttempts();
  const dirtyIds = new Set(dirtyItems.map((d) => d.id));
  const safeToUpsert = attempts.filter((a) => !dirtyIds.has(a.id));

  if (safeToUpsert.length === 0) return;

  await db
    .insert(quizAttemptsSchema)
    .values(safeToUpsert)
    .onConflictDoUpdate({
      target: quizAttemptsSchema.id,
      set: {
        score: sql.raw(`excluded.score`),
        answers_jsonb: sql.raw(`excluded.answers_jsonb`),
        updatedAt: sql.raw(`excluded.updated_at`),
        deletedAt: sql.raw(`excluded.deleted_at`),
        syncStatus: "synced",
        lastSyncedAt: new Date().toISOString(),
      },
    });
};

// Helper to get best score for a quiz
export const getBestScoreForQuiz = async (quizId: string) => {
  const attempts = await getQuizAttemptsByQuizId(quizId);
  if (attempts.length === 0) return null;

  const scores = attempts.map((a) => {
    const [score, total] = a.score.split("/").map(Number);
    return { score, total, raw: a.score };
  });

  const best = scores.reduce((prev, curr) =>
    curr.score / curr.total > prev.score / prev.total ? curr : prev
  );

  return best.raw;
};

// Helper to get latest attempt for a quiz
export const getLatestAttemptForQuiz = async (quizId: string) => {
  const [latest] = await db
    .select()
    .from(quizAttemptsSchema)
    .where(
      and(
        eq(quizAttemptsSchema.quizId, quizId),
        isNull(quizAttemptsSchema.deletedAt)
      )
    )
    .orderBy(desc(quizAttemptsSchema.createdAt))
    .limit(1);
  return latest || null;
};
