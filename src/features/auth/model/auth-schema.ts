"use client";

import { useTranslations } from "next-intl";
import z from "zod";
import { NICKNAME_MIN_LENGTH } from "@/shared/config";

export const signUpFormSchema = z
  .object({
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password do not match",
    path: ["confirmPassword"],
  });

export const signInFormSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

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

export type SignInFormSchema = z.infer<typeof signInFormSchema>;
export type SignInSchema = z.infer<ReturnType<typeof useSignInSchema>>;

export type SignUpFormSchema = z.infer<typeof signUpFormSchema>;
export type SignUpSchema = z.infer<ReturnType<typeof useSignUpSchema>>;
