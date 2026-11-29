import { useTranslations } from "next-intl";
import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { useCollectionsFeedStore } from "../model/collectionsFeed.store";
import { useFeedQuantities } from "../lib/useFilterFeed";

export const MediaCountSelect = () => {
  const t = useTranslations("home");

  const { quantity, setFilter } = useCollectionsFeedStore();
  const { data: quantitiesData } = useFeedQuantities();

  const selectedQuantity = quantitiesData?.find((option) => String(option.value) === quantity);

  return (
    <div className="flex flex-col gap-2">
      <Label className="px-0.5 text-[13px] font-medium text-zinc-muted">{t("size")}</Label>

      <Select value={quantity} onValueChange={(value) => setFilter({ quantity: value })}>
        <SelectTrigger
          variant="neutral"
          onClear={quantity ? () => setFilter({ quantity: "" }) : undefined}
        >
          <SelectValue placeholder={t("sizePlaceholder")}>
            {selectedQuantity ? t(`sizeOptions.${selectedQuantity.value}`) : null}
          </SelectValue>
        </SelectTrigger>

        <SelectContent variant="neutral" position="popper" sideOffset={8}>
          {quantitiesData?.map((option) => (
            <SelectItem
              hideCheckIcon
              variant="neutral"
              key={option.value}
              value={String(option.value)}
              className="[&>span:last-child]:min-w-0 [&>span:last-child]:flex-1"
            >
              <span className="flex w-full items-center justify-between gap-4">
                <span className="truncate">{t(`sizeOptions.${option.value}`)}</span>

                <span
                  className={cn(
                    "shrink-0 text-xs tabular-nums",
                    option.collections === 0 ? "text-zinc-muted/35" : "text-zinc-muted",
                  )}
                >
                  {option.collections}
                </span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
