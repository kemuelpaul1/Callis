import {
  createMcq,
  deleteMcq,
  getMcqsByQuizId,
  NewMcq,
} from "@/src/services/local/mcq.local.service";
import { SyncService } from "@/src/services/sync";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useQuizQuestions = (quizId?: string) => {
  return useQuery({
    queryKey: ["questions", quizId],
    queryFn: () => {
      if (!quizId) return [];
      return getMcqsByQuizId(quizId);
    },
    enabled: !!quizId,
  });
};

export const useCreateQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newQuestion: NewMcq) => createMcq(newQuestion),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["questions", variables.quizId],
      });
      SyncService.syncMcqs();
    },
  });
};

export const useCreateQuestions = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newQuestions: NewMcq[]) => {
      return Promise.all(newQuestions.map((q) => createMcq(q)));
    },
    onSuccess: (_, variables) => {
      const quizIds = new Set(variables.map((q) => q.quizId));
      quizIds.forEach((id) => {
        queryClient.invalidateQueries({
          queryKey: ["questions", id],
        });
      });
      SyncService.syncMcqs();
    },
  });
};

export const useDeleteQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteMcq(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["questions"],
      });
      SyncService.syncMcqs();
    },
  });
};

// ============ Quiz Attempt Hooks ============

import {
  createQuizAttempt,
  getBestScoreForQuiz,
  getLatestAttemptForQuiz,
  getQuizAttemptsByQuizId,
  NewQuizAttempt,
} from "@/src/services/local/quizAttempt.local.service";

export const useQuizAttempts = (quizId?: string) => {
  return useQuery({
    queryKey: ["quiz-attempts", quizId],
    queryFn: () => {
      if (!quizId) return [];
      return getQuizAttemptsByQuizId(quizId);
    },
    enabled: !!quizId,
  });
};

export const useCreateQuizAttempt = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (attempt: NewQuizAttempt) => createQuizAttempt(attempt),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["quiz-attempts", variables.quizId],
      });
      queryClient.invalidateQueries({
        queryKey: ["quiz-best-score", variables.quizId],
      });
      queryClient.invalidateQueries({
        queryKey: ["quiz-latest-attempt", variables.quizId],
      });
      SyncService.syncQuizAttempts();
    },
  });
};

export const useBestScore = (quizId?: string) => {
  return useQuery({
    queryKey: ["quiz-best-score", quizId],
    queryFn: () => {
      if (!quizId) return null;
      return getBestScoreForQuiz(quizId);
    },
    enabled: !!quizId,
  });
};

export const useLatestAttempt = (quizId?: string) => {
  return useQuery({
    queryKey: ["quiz-latest-attempt", quizId],
    queryFn: () => {
      if (!quizId) return null;
      return getLatestAttemptForQuiz(quizId);
    },
    enabled: !!quizId,
  });
};
