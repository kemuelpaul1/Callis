import {
  createQuiz,
  deleteQuiz,
  getQuizzesByCollectionId,
  NewQuiz,
} from "@/src/services/local/quiz.local.service";
import { SyncService } from "@/src/services/sync";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCollectionQuizzes = (collectionId?: string) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ["quizzes", collectionId],
    queryFn: () => {
      if (!collectionId) return [];
      return getQuizzesByCollectionId(collectionId);
    },
    enabled: !!collectionId,
  });
};

export const useCreateQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newQuiz: NewQuiz) => createQuiz(newQuiz),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["quizzes", variables.collectionId],
      });
      SyncService.syncQuizzes();
    },
  });
};

export const useDeleteQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteQuiz(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["quizzes"],
      });
    },
  });
};
