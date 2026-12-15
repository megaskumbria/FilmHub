import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/shared/api/api-client";
import { API_URL } from "@/shared/api/config";
import { type Collection } from "@/shared/hooks";

interface ReorderCollectionsArgs {
  userId: string;
  collectionIds: string[];
}

export const useReorderCollections = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ collectionIds }: ReorderCollectionsArgs) => {
      await apiClient.patch(`${API_URL}/collection/reorder`, { collectionIds });
    },

    onMutate: async ({ userId, collectionIds }) => {
      await queryClient.cancelQueries({ queryKey: ["collection", userId] });
      const previous = queryClient.getQueriesData<Collection[]>({
        queryKey: ["collection", userId],
      });

      queryClient.setQueriesData<Collection[]>({ queryKey: ["collection", userId] }, (old) => {
        if (!old || old.length !== collectionIds.length) return old;

        const byId = new Map(old.map((collection) => [collection.id, collection]));

        const reordered = collectionIds.flatMap((id, position) => {
          const collection = byId.get(id);
          return collection ? [{ ...collection, position }] : [];
        });

        return reordered.length === collectionIds.length ? reordered : old;
      });

      return { previous };
    },

    onSuccess: (_data, { userId }) => {
      void queryClient.invalidateQueries({ queryKey: ["collection", userId] });
    },

    onError: (_error, _vars, context) => {
      context?.previous.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
  });
};
