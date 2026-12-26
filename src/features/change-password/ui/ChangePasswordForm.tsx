"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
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
import {
  useChangePasswordSchema,
  type ChangePasswordSchema,
} from "../model/change-password-schema";
import { passwordFields } from "../model/password-fields";
import { isSamePasswordError, useChangePassword } from "../lib/useChangePassword";
import { isPasswordIncorrectError } from "@/shared/lib";

type PasswordField = keyof ChangePasswordSchema;

const STRENGTH_STYLES = [
  { key: "weak", bar: "bg-red-500", text: "text-red-400" },
  { key: "fair", bar: "bg-amber-500", text: "text-amber-400" },
  { key: "good", bar: "bg-lime-500", text: "text-lime-400" },
  { key: "strong", bar: "bg-emerald-accent", text: "text-emerald-400" },
] as const;

/** Rough 1–4 score: length, mixed case, digits with symbols. 0 means empty. */
const getPasswordStrength = (value: string): number => {
  if (!value) return 0;

  let score = 0;
  if (value.length >= 8) score++;
  if (value.length >= 12) score++;
  if (/\p{Ll}/u.test(value) && /\p{Lu}/u.test(value)) score++;
  if (/\d/.test(value) && /[^\p{L}\d\s]/u.test(value)) score++;

  return Math.max(1, score);
};

interface Props {
  onDone?: () => void;
  onCancel?: () => void;
}

export const ChangePasswordForm = ({ onDone, onCancel }: Props) => {
  const t = useTranslations("settings.security");
  const changePasswordSchema = useChangePasswordSchema();
  const [visibleField, setVisibleField] = useState<PasswordField | null>(null);

  const { mutate: changePassword, isPending: isChangingPassword } = useChangePassword();

  const toggleVisibility = (field: PasswordField): void => {
    setVisibleField((current) => (current === field ? null : field));
  };

  const form = useForm<ChangePasswordSchema>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
    mode: "onChange",
  });

  const handleSubmitForm = (data: ChangePasswordSchema) => {
    const { currentPassword, newPassword } = data;

    changePassword(
      { currentPassword, newPassword },
      {
        onError: (error) => {
          if (isPasswordIncorrectError(error)) {
            form.setError("currentPassword", { message: t("passwordIncorrect") });
          }

          if (isSamePasswordError(error)) {
            form.setError("newPassword", {
              message: t("passwordSame"),
            });
          }
        },
        onSuccess: () => {
          form.reset();
          onDone?.();
        },
        onSettled: () => {
          setVisibleField(null);
        },
      },
    );
  };

  const handleCancel = () => {
    form.reset();
    setVisibleField(null);
    onCancel?.();
  };

  const shouldDisableButton = !form.formState.isValid || isChangingPassword;
  const strength = getPasswordStrength(form.watch("newPassword"));
  const strengthStyle = strength > 0 ? STRENGTH_STYLES[strength - 1] : null;

  const fieldCopy = {
    currentPassword: {
      label: t("current"),
      placeholder: t("currentPlaceholder"),
      autoComplete: "current-password",
    },
    newPassword: {
      label: t("new"),
      placeholder: t("newPlaceholder"),
      autoComplete: "new-password",
    },
    confirmPassword: {
      label: t("confirm"),
      placeholder: t("confirmPlaceholder"),
      autoComplete: "new-password",
    },
  };

  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-3.5"
        onSubmit={(e) => void form.handleSubmit(handleSubmitForm)(e)}
      >
        {passwordFields.map(({ name }) => (
          <FormField
            key={name}
            control={form.control}
            name={name}
            render={({ field, fieldState }) => {
              const showError =
                name === "confirmPassword" ? field.value.length > 0 : fieldState.isDirty;
              const showInvalidBorder =
                name !== "currentPassword" && fieldState.invalid && showError;

              return (
                <FormItem className="gap-1.5">
                  <FormLabel className="text-xs font-medium text-zinc-muted data-[error=true]:text-zinc-muted">
                    {fieldCopy[name].label}
                  </FormLabel>

                  <FormControl>
                    <div className="relative">
                      <Input
                        variant="neutral"
                        type={visibleField === name ? "text" : "password"}
                        autoComplete={fieldCopy[name].autoComplete}
                        placeholder={fieldCopy[name].placeholder}
                        className={cn(
                          "h-10 pr-10 text-sm",
                          showInvalidBorder
                            && "border-destructive/60 focus-visible:border-destructive/80",
                        )}
                        {...field}
                      />

                      <Button
                        type="button"
                        aria-label={fieldCopy[name].label}
                        aria-pressed={visibleField === name}
                        onClick={() => toggleVisibility(name)}
                        className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-muted transition-colors hover:text-foreground"
                      >
                        {visibleField === name ?
                          <EyeOff className="size-4" />
                        : <Eye className="size-4" />}
                      </Button>
                    </div>
                  </FormControl>

                  {name === "newPassword" && strengthStyle && (
                    <div className="flex items-center gap-3 pt-0.5" aria-live="polite">
                      <div className="flex flex-1 gap-1">
                        {STRENGTH_STYLES.map((style, index) => (
                          <span
                            key={style.key}
                            className={cn(
                              "h-1 flex-1 rounded-full transition-colors duration-300",
                              index < strength ? strengthStyle.bar : "bg-white/8",
                            )}
                          />
                        ))}
                      </div>

                      <span className={cn("text-xs font-medium", strengthStyle.text)}>
                        {t(`strength.${strengthStyle.key}`)}
                      </span>
                    </div>
                  )}

                  {showError && <FormMessage />}
                </FormItem>
              );
            }}
          />
        ))}

        <div className="mt-1.5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          {onCancel && (
            <Button
              type="button"
              variant="subtle"
              size="sm"
              onClick={handleCancel}
              className="h-9 rounded-lg px-4 text-sm"
            >
              {t("cancel")}
            </Button>
          )}

          <Button
            type="submit"
            variant="accent"
            size="sm"
            disabled={shouldDisableButton}
            className="h-9 rounded-lg px-5 text-sm text-white"
          >
            <span>{isChangingPassword ? t("updating") : t("update")}</span>
          </Button>
        </div>
      </form>
    </Form>
  );
};
