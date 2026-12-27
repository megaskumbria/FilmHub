"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Input,
  Button,
} from "@/shared/ui";
import { useTranslations } from "next-intl";
import { useSignInSchema, type SignInSchema } from "../model/auth-schema";
import { useAuthStore } from "../model/auth.store";
import { ApiErrorMessage } from "@/shared/types/api-error-types";
import { useSyncAuthSession, useSwitchLocale } from "@/shared/hooks";

interface Props {
  onSuccess: () => void;
  onForgotPassword: () => void;
}

export const SignInForm = ({ onSuccess, onForgotPassword }: Props) => {
  const t = useTranslations("auth");
  const signInSchema = useSignInSchema();
  const [showPassword, setShowPassword] = useState(false);

  const { signIn, isLoading } = useAuthStore();
  const syncAuthSession = useSyncAuthSession();
  const switchLocale = useSwitchLocale();

  const form = useForm<SignInSchema>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleSubmitForm = async (data: SignInSchema) => {
    try {
      const user = await signIn(data);
      syncAuthSession();
      switchLocale(user.language);
      onSuccess();
    } catch (e) {
      console.error(e);
      if (axios.isAxiosError<ApiErrorMessage>(e)) {
        form.setError("root", { message: e.response?.data.message });
      }
    }
  };

  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-4"
        autoComplete="off"
        onSubmit={(e) => void form.handleSubmit(handleSubmitForm)(e)}
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="gap-1.5">
              <FormLabel variant="auth">{t("email")}</FormLabel>

              <FormControl>
                <Input
                  variant="neutral"
                  inputSize="lg"
                  placeholder={t("emailPlaceholder")}
                  className="rounded-lg"
                  autoComplete="off"
                  {...field}
                />
              </FormControl>

              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="gap-1.5">
              <div className="flex items-center justify-between">
                <FormLabel variant="auth">{t("password")}</FormLabel>

                <Button
                  type="button"
                  size="none"
                  className="text-foreground/80 text-sm font-medium hover:text-foreground transition-colors"
                  onClick={onForgotPassword}
                >
                  {t("forgot")}
                </Button>
              </div>

              <FormControl>
                <div className="relative">
                  <Input
                    variant="neutral"
                    inputSize="lg"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="rounded-lg pr-11"
                    autoComplete="new-password"
                    {...field}
                  />

                  <Button
                    type="button"
                    size="none"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-0 text-zinc-muted hover:text-accent transition-colors"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ?
                      <EyeOffIcon className="size-4.25" />
                    : <EyeIcon className="size-4.25" />}
                  </Button>
                </div>
              </FormControl>

              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        {form.formState.errors.root && (
          <FormMessage className="text-sm">{form.formState.errors.root.message}</FormMessage>
        )}

        <Button type="submit" variant="submit" disabled={isLoading}>
          <span>{isLoading ? t("signingIn") : t("signIn")}</span>
        </Button>
      </form>
    </Form>
  );
};
