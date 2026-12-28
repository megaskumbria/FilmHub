import { apiClient } from "@/shared/api/api-client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API_URL } from "@/shared/api/config";
import type { Locale } from "@/shared/config/i18n/locales-config";

interface UseLangToggleArgs {
  language: Locale;
}

export const useLangToggle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ language }: UseLangToggleArgs) => {
      return await apiClient.patch(`${API_URL}/profile/language`, { language });
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["flags"] });
      void queryClient.invalidateQueries({ queryKey: ["preset-packs"] });
      void queryClient.invalidateQueries({ queryKey: ["collection"] });
      void queryClient.invalidateQueries({ queryKey: ["media-collection"] });
    },
  });
};
