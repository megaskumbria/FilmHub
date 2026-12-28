import { apiClient } from "../api/api-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { API_URL } from "../api/config";
import type { FlagItem } from "./useFlags";
import { useLocale } from "next-intl";

export interface PresetPack {
  id: string;
  title: string;
  scaleName: string;
  description: string;
  usageCount: number;
  locale: "en" | "ru";
  key: string;

  flags: FlagItem[];

  isAdded: boolean;
}

export const useGetPresetPacks = () => {
  const locale = useLocale();

  return useQuery({
    queryKey: ["preset-packs", locale],
    queryFn: async () => {
      const { data } = await apiClient.get<PresetPack[]>(`${API_URL}/flags/preset-packs`);
      return data;
    },

    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
};

export const useAddPresetPack = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (packId: string) => {
      const { data } = await apiClient.post<PresetPack>(`${API_URL}/flags/preset-packs/${packId}`);
      return data;
    },

    onSuccess: (_data, packId) => {
      queryClient.setQueryData<PresetPack[]>(["preset-packs"], (old) =>
        old?.map((pack) => (pack.id === packId ? { ...pack, isAdded: true } : pack)),
      );
      void queryClient.invalidateQueries({ queryKey: ["flags"] });
    },
  });
};
