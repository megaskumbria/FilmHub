import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/shared/api/api-client";
import { API_URL } from "@/shared/api/config";

interface FeedGenresResponse {
  genre: string;
  quantity: number;
  id: string;
}

export const useFeedGenres = () => {
  return useQuery({
    queryKey: ["feed-genres"],
    queryFn: async () => {
      const { data } = await apiClient.get<FeedGenresResponse[]>(
        `${API_URL}/collections-feed/genres`,
      );
      return data;
    },
    staleTime: 1000 * 60 * 60,
  });
};

interface FeedQuantitiesResponse {
  value: number;
  collections: number;
}

export const useFeedQuantities = () => {
  return useQuery({
    queryKey: ["feed-quantities"],
    queryFn: async () => {
      const { data } = await apiClient.get<FeedQuantitiesResponse[]>(
        `${API_URL}/collections-feed/quantities`,
      );
      return data;
    },
    staleTime: 1000 * 60 * 60,
  });
};
