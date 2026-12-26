import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { apiClient } from "../api/api-client";
import { API_URL } from "../api/config";
import type { Genre } from "./useMedia";

export const useGenres = () => {
  const locale = useLocale();

  return useQuery({
    queryKey: ["genres", locale],
    queryFn: async () => {
      const { data } = await apiClient.get<Genre[]>(`${API_URL}/movies/genres`, {
        headers: { "Accept-Language": locale },
      });
      return data;
    },
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });
};
