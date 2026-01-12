import {
  getUnsyncedCollections,
  markCollectionsAsSynced,
  upsertCollections as upsertLocalCollections,
} from "@/src/services/local/collection.local.service";
import {
  getUnsyncedMcqs,
  markMcqsAsSynced,
  upsertMcqs as upsertLocalMcqs,
} from "@/src/services/local/mcq.local.service";
import {
  getUnsyncedQuizzes,
  markQuizzesAsSynced,
  upsertQuizzes as upsertLocalQuizzes,
} from "@/src/services/local/quiz.local.service";
import {
  getUnsyncedQuizAttempts,
  markQuizAttemptsAsSynced,
  upsertQuizAttempts as upsertLocalQuizAttempts,
} from "@/src/services/local/quizAttempt.local.service";
import {
  getCollectionsSince,
  upsertCollections,
} from "@/src/services/remote/collection.remote.service";
import {
  getMcqsSince,
  upsertMcqs,
} from "@/src/services/remote/mcq.remote.service";
import {
  getQuizzesSince,
  upsertQuizzes,
} from "@/src/services/remote/quiz.remote.service";
import {
  getQuizAttemptsSince,
  upsertQuizAttempts,
} from "@/src/services/remote/quizAttempt.remote.service";
import { syncStorage } from "../storage/syncStorage";
import { userStorage } from "../storage/userStorage";

export const SyncService = {
  syncCollections: async () => {
    try {
      const user = await userStorage.get();
      if (!user) return; // Cannot sync without user context

      // 1. Push Local Changes
      const dirty = await getUnsyncedCollections();
      if (dirty.length > 0) {
        // Map Drizzle (camelCase) to Supabase (snake_case)
        const mapped = dirty.map((d) => ({
          id: d.id,
          user_id: d.userId, // d.userId should match user.id, but using row data is safer
          name: d.name,
          description: d.description,
          color: d.color,
          icon: d.icon,
          icon_color: d.iconColor,
          is_favorite: d.isFavorite,
          created_at: d.createdAt,
          updated_at: d.updatedAt,
          deleted_at: d.deletedAt,
        }));

        await upsertCollections(mapped);
        await markCollectionsAsSynced(dirty.map((d) => d.id));
      }

      // 2. Pull Remote Changes
      const lastSync =
        (await syncStorage.getCollectionLastSync(user.id)) ||
        new Date(0).toISOString();

      const changes = await getCollectionsSince(user.id, lastSync);
      if (changes && changes.length > 0) {
        // Map Supabase (snake_case) to Drizzle (camelCase)
        const mapped = changes.map((c: any) => ({
          id: c.id,
          userId: c.user_id,
          name: c.name,
          description: c.description,
          color: c.color,
          icon: c.icon,
          iconColor: c.icon_color,
          isFavorite: c.is_favorite,
          createdAt: c.created_at,
          updatedAt: c.updated_at,
          deletedAt: c.deleted_at,
          position: c.position,
          syncStatus: "synced",
          lastSyncedAt: new Date().toISOString(),
        }));

        await upsertLocalCollections(mapped);
        await syncStorage.setCollectionLastSync(
          user.id,
          new Date().toISOString()
        );
      }
    } catch (error) {
      console.error("Sync failed:", error);
      // Don't throw, just log. allow app to continue offline.
    }
  },

  syncMcqs: async () => {
    try {
      const user = await userStorage.get();
      if (!user) return;

      // 1. Push Local Changes
      const dirty = await getUnsyncedMcqs();
      if (dirty.length > 0) {
        const mapped = dirty.map((d) => ({
          id: d.id,
          user_id: d.userId,
          quiz_id: d.quizId,
          question: d.question,
          options: d.options,
          correct_answer: d.correctAnswer,
          created_at: d.createdAt,
          updated_at: d.updatedAt,
          deleted_at: d.deletedAt,
        }));

        await upsertMcqs(mapped);
        await markMcqsAsSynced(dirty.map((d) => d.id));
      }

      // 2. Pull Remote Changes
      const lastSync =
        (await syncStorage.getMcqLastSync(user.id)) ||
        new Date(0).toISOString();

      const changes = await getMcqsSince(user.id, lastSync);
      if (changes && changes.length > 0) {
        const mapped = changes.map((c: any) => ({
          id: c.id,
          userId: c.user_id,
          quizId: c.quiz_id,
          question: c.question,
          options: c.options,
          correctAnswer: c.correct_answer,
          createdAt: c.created_at,
          updatedAt: c.updated_at,
          deletedAt: c.deleted_at,
          syncStatus: "synced",
          lastSyncedAt: new Date().toISOString(),
        }));

        await upsertLocalMcqs(mapped);
        await syncStorage.setMcqLastSync(user.id, new Date().toISOString());
      }
    } catch (error) {
      console.error("MCQ Sync failed:", error);
    }
  },

  syncQuizzes: async () => {
    try {
      const user = await userStorage.get();
      if (!user) return;

      // 1. Push Local Changes
      const dirty = await getUnsyncedQuizzes();
      if (dirty.length > 0) {
        const mapped = dirty.map((d) => ({
          id: d.id,
          user_id: d.userId,
          collection_id: d.collectionId,
          title: d.title,
          description: d.description,
          created_at: d.createdAt,
          updated_at: d.updatedAt,
          deleted_at: d.deletedAt,
        }));

        await upsertQuizzes(mapped);
        await markQuizzesAsSynced(dirty.map((d) => d.id));
      }

      // 2. Pull Remote Changes
      const lastSync =
        (await syncStorage.getQuizLastSync(user.id)) ||
        new Date(0).toISOString();

      const changes = await getQuizzesSince(user.id, lastSync);
      if (changes && changes.length > 0) {
        const mapped = changes.map((c: any) => ({
          id: c.id,
          userId: c.user_id,
          collectionId: c.collection_id,
          title: c.title,
          description: c.description,
          createdAt: c.created_at,
          updatedAt: c.updated_at,
          deletedAt: c.deleted_at,
          syncStatus: "synced",
          lastSyncedAt: new Date().toISOString(),
        }));

        await upsertLocalQuizzes(mapped);
        await syncStorage.setQuizLastSync(user.id, new Date().toISOString());
      }
    } catch (error) {
      console.error("Quiz Sync failed:", error);
    }
  },

  syncQuizAttempts: async () => {
    try {
      const user = await userStorage.get();
      if (!user) return;

      // 1. Push Local Changes
      const dirty = await getUnsyncedQuizAttempts();
      if (dirty.length > 0) {
        const mapped = dirty.map((d) => ({
          id: d.id,
          user_id: d.userId,
          quiz_id: d.quizId,
          score: d.score,
          answers_jsonb: d.answers_jsonb,
          created_at: d.createdAt,
          updated_at: d.updatedAt,
          deleted_at: d.deletedAt,
        }));

        await upsertQuizAttempts(mapped);
        await markQuizAttemptsAsSynced(dirty.map((d) => d.id));
      }

      // 2. Pull Remote Changes
      const lastSync =
        (await syncStorage.getQuizAttemptLastSync(user.id)) ||
        new Date(0).toISOString();

      const changes = await getQuizAttemptsSince(user.id, lastSync);
      if (changes && changes.length > 0) {
        const mapped = changes.map((c: any) => ({
          id: c.id,
          userId: c.user_id,
          quizId: c.quiz_id,
          score: c.score,
          answers_jsonb: c.answers_jsonb,
          createdAt: c.created_at,
          updatedAt: c.updated_at,
          deletedAt: c.deleted_at,
          syncStatus: "synced",
          lastSyncedAt: new Date().toISOString(),
        }));

        await upsertLocalQuizAttempts(mapped);
        await syncStorage.setQuizAttemptLastSync(
          user.id,
          new Date().toISOString()
        );
      }
    } catch (error) {
      console.error("Quiz Attempt Sync failed:", error);
    }
  },

  syncAll: async () => {
    await SyncService.syncCollections();
    await SyncService.syncQuizzes(); // Quizzes before MCQs (FK constraint)
    await SyncService.syncMcqs();
    await SyncService.syncQuizAttempts(); // Attempts after quizzes (FK constraint)
  },
};
