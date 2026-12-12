"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AtSign } from "lucide-react";
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { useAuthStore } from "@/features/auth";
import { useChangeEmailSchema, type ChangeEmailSchema } from "../model/change-email-schema";
import { isEmailTakenError, useChangeEmail } from "../lib/useChangeEmail";

export const ChangeEmailForm = () => {
  const t = useTranslations("settings.security");
  const changeEmailSchema = useChangeEmailSchema();
  const storedEmail = useAuthStore((state) => state.user.email) ?? "";

  const { mutate: changeEmail, isPending: isChangingEmail } = useChangeEmail();

  const form = useForm<ChangeEmailSchema>({
    resolver: zodResolver(changeEmailSchema),
    defaultValues: { email: storedEmail },
    mode: "onChange",
  });

  useEffect(() => form.reset({ email: storedEmail }), [storedEmail, form]);

  const handleSubmitForm = (data: ChangeEmailSchema): void => {
    changeEmail(data.email, {
      onError: (error) => {
        if (!isEmailTakenError(error)) return;
        form.setError("email", { message: t("emailTaken") });
      },
    });
  };

  const isEmailChanged = form.watch("email").trim() !== storedEmail;
  const shouldDisableButton = !form.formState.isValid || isChangingEmail;

  return (
    <Form {...form}>
      <form
        className="min-w-0 sm:w-80"
        onSubmit={(e) => void form.handleSubmit(handleSubmitForm)(e)}
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <FormItem className="gap-0">
              <FormLabel className="sr-only">{t("email")}</FormLabel>

              <div className="flex gap-2">
                <div className="relative min-w-0 flex-1">
                  <AtSign className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-zinc-muted" />

                  <FormControl>
                    <Input
                      variant="neutral"
                      type="email"
                      autoComplete="email"
                      placeholder={t("emailPlaceholder")}
                      className={cn(
                        "h-9 pl-8.5 text-sm",
                        fieldState.invalid
                          && "border-destructive/60 focus-visible:border-destructive/80",
                      )}
                      {...field}
                    />
                  </FormControl>
                </div>

                <AnimatePresence initial={false}>
                  {isEmailChanged && (
                    <motion.div
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
                      className="shrink-0 overflow-hidden"
                    >
                      <Button
                        type="submit"
                        variant="accent"
                        size="sm"
                        disabled={shouldDisableButton}
                        className="h-9 rounded-lg px-4 text-sm whitespace-nowrap text-white"
                      >
                        <span>{isChangingEmail ? t("saving") : t("save")}</span>
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <FormMessage className="mt-1.5" />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
};
