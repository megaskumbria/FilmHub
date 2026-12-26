"use client";

import { useTranslations } from "next-intl";
import z from "zod";
import { NICKNAME_MIN_LENGTH } from "@/shared/config";

export const useSignInSchema = () => {
  const t = useTranslations("auth.validation");

  return z.object({
    email: z.string().email(t("email")),
    password: z.string().min(8, t("passwordMin")),
  });
};

export const useSignUpSchema = () => {
  const t = useTranslations("auth.validation");

  return z.object({
    email: z.string().email(t("email")),
    nickname: z.string().min(NICKNAME_MIN_LENGTH, t("nicknameMin")),
    password: z.string().min(8, t("passwordMin")),
  });
};

export type SignInSchema = z.infer<ReturnType<typeof useSignInSchema>>;
export type SignUpSchema = z.infer<ReturnType<typeof useSignUpSchema>>;
