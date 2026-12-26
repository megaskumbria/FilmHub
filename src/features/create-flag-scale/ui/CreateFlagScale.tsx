"use client";

import { Plus } from "lucide-react";
import { Button, Form, FormControl, FormField, FormItem, FormMessage, Input } from "@/shared/ui";
import { useTranslations } from "next-intl";
import { CreateScaleSchema, useCreateScaleSchema } from "../model/useCreateScaleSchema";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/shared/lib/utils";
import { useCreateFlagScale } from "@/shared/hooks";
import axios from "axios";
import type { ApiErrorMessage } from "@/shared/types/api-error-types";

export const CreateFlagScale = () => {
  const t = useTranslations("flags.scales");
  const createScaleSchema = useCreateScaleSchema();
  const { mutateAsync: createFlagScaleAsync, isPending: isCreating } = useCreateFlagScale();

  const form = useForm<CreateScaleSchema>({
    resolver: zodResolver(createScaleSchema),
    defaultValues: { scaleName: "" },
  });

  const scaleName = useWatch({
    control: form.control,
    name: "scaleName",
  });

  const charsCount = scaleName?.trim().length;

  const handleSubmitForm = async (data: CreateScaleSchema) => {
    const newScaleName = data.scaleName.trim();

    try {
      await createFlagScaleAsync(newScaleName, { onSuccess: () => form.reset() });
    } catch (error) {
      console.error(error);

      if (axios.isAxiosError<ApiErrorMessage>(error)) {
        form.setError("scaleName", { message: error.response?.data.message });
      }
    }
  };

  return (
    <div className="px-4 py-3.5 border-b border-border/40 bg-linear-to-r from-accent/5 via-transparent to-transparent">
      <div className="mb-3">
        <span className="text-base font-semibold text-foreground tracking-wide">{t("title")}</span>
      </div>

      <Form {...form}>
        <form onSubmit={(e) => void form.handleSubmit(handleSubmitForm)(e)}>
          <FormField
            control={form.control}
            name="scaleName"
            render={({ field }) => (
              <FormItem>
                <div className="flex gap-2">
                  <FormControl>
                    <Input
                      variant="neutral"
                      placeholder={t("namePlaceholder")}
                      className="text-sm h-8 flex-1"
                      {...field}
                    />
                  </FormControl>

                  <Button
                    variant="accent"
                    size="sm"
                    className={cn(
                      "shrink-0 rounded-lg text-xs font-medium active:scale-95 transition-all group",
                      charsCount > 0 ? "" : "opacity-50 pointer-events-none",
                    )}
                    type="submit"
                    disabled={isCreating}
                  >
                    <Plus className="size-3.5 group-hover:rotate-180 transition-transform duration-200" />
                    <span>{isCreating ? t("creating") : t("create")}</span>
                  </Button>
                </div>

                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />
        </form>
      </Form>
    </div>
  );
};
