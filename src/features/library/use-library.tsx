import { useAuth } from "@/src/providers/AuthProvider";
import {
  createCollection,
  deleteCollection,
  getCollectionById,
  getCollections,
  NewCollection,
  updateCollection,
} from "@/src/services/local/collection.local.service";
import { SyncService } from "@/src/services/sync";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCollections = () => {
  const { session } = useAuth();
  const userId = session?.user?.id;

  return useQuery({
    queryKey: ["collections", userId],
    queryFn: () => {
      if (!userId) return [];
      return getCollections(userId);
    },
    enabled: !!userId,
  });
};

export const useCollection = (id?: string) => {
  return useQuery({
    queryKey: ["collection", id],
    queryFn: () => {
      if (!id) return null;
      return getCollectionById(id);
    },
    enabled: !!id,
  });
};

export const useCreateCollection = () => {
  const queryClient = useQueryClient();
  const { session } = useAuth();

  return useMutation({
    mutationFn: (newCollection: NewCollection) =>
      createCollection(newCollection),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["collections", session?.user?.id],
      });
      // Trigger sync in background
      SyncService.syncCollections();
    },
  });
};

export const useUpdateCollection = () => {
  const queryClient = useQueryClient();
  const { session } = useAuth();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<NewCollection> }) =>
      updateCollection(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["collections", session?.user?.id],
      });
      SyncService.syncCollections();
    },
  });
};

export const useDeleteCollection = () => {
  const queryClient = useQueryClient();
  const { session } = useAuth();

  return useMutation({
    mutationFn: (id: string) => deleteCollection(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["collections", session?.user?.id],
      });
      SyncService.syncCollections();
    },
  });
};

// Default export for generic use if needed, but named exports are preferred for individual hooks
export const useLibrary = () => {
  return {
    // ...
  };
};
