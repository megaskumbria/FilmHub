import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { API_URL } from "../api/config";
import { apiClient } from "../api/api-client";

interface OwnerCollection {
  userId: string;
  nickname: string;
  avatarUrl: string | null;
}

export interface CollectionFeedItem {
  id: string;
  collectionName: string;
  moviesCount: number;
  viewsCount: number;
  likesCount: number;
  rating: number;
  genres: string[];
  previewPosters: string[];
  owner: OwnerCollection;
}

export interface CollectionsFeedData {
  items: CollectionFeedItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface CollectionsFeedArgs {
  genreId?: string;
  sort?: string;
  quantity?: string;
  searchQuery?: string;
  token?: string;
  page?: number;
  limit?: number;
}

export const collectionsFeedQuery = ({
  genreId = "",
  sort = "",
  quantity = "",
  searchQuery = "",
  page = 1,
  limit = 20,
  token,
}: CollectionsFeedArgs = {}) =>
  queryOptions({
    queryKey: ["collections-feed", genreId, sort, quantity, searchQuery, page, limit],
    queryFn: async ({ queryKey, signal }) => {
      const [, genreId, sort, quantity, searchQuery, page, limit] = queryKey;

      const params = new URLSearchParams({
        genreId: String(genreId),
        sort: String(sort),
        quantity: String(quantity),
        searchQuery: String(searchQuery),
        page: String(page),
        limit: String(limit),
      });
      const { data } = await apiClient.get<CollectionsFeedData>(
        `${API_URL}/collections-feed?${params}`,
        {
          signal,
          ...(token ? { headers: { Cookie: `accessToken=${token}` } } : {}),
        },
      );

      return data;
    },
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 60,
  });

export const infiniteCollectionsFeedQuery = ({
  genreId = "",
  sort = "",
  quantity = "",
  searchQuery = "",
  limit = 20,
  token,
}: CollectionsFeedArgs = {}) =>
  infiniteQueryOptions({
    queryKey: ["collections-feed", { genreId, sort, quantity, searchQuery, limit }],
    queryFn: async ({ pageParam, signal }) => {
      const params = new URLSearchParams({
        genreId,
        sort,
        quantity,
        searchQuery,
        page: String(pageParam),
        limit: String(limit),
      });
      const { data } = await apiClient.get<CollectionsFeedData>(
        `${API_URL}/collections-feed?${params}`,
        {
          signal,
          ...(token ? { headers: { Cookie: `accessToken=${token}` } } : {}),
        },
      );

      return data;
    },
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage;
      if (page >= totalPages) return undefined;
      return page + 1;
    },
    initialPageParam: 1,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 60,
  });
