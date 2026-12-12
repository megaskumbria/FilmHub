import { type ComponentProps } from "react";
import { IconFlagPlus } from "@tabler/icons-react";
import { cn } from "@/shared/lib/utils";
import { Button } from "./button";

type Props = ComponentProps<typeof Button> & {
  /** Accessible name and hover hint. */
  label: string;
};

/** Pennant hanging from the card's top-left corner; opens the "flag this movie" sheet. */
export const AddFlagButton = ({ label, className, ...props }: Props) => {
  return (
    <Button
      variant="transparent"
      size="none"
      aria-label={label}
      title={label}
      {...props}
      className={cn(
        "group/flag-btn absolute -top-px -left-px z-20 w-11 items-start rounded-none rounded-tl-xl p-0 text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.55)] focus-visible:outline-none",
        className,
      )}
    >
      <span className="flex h-15 w-full justify-center rounded-tl-xl bg-charcoal/85 pt-3 backdrop-blur-md transition-[height,background-color] duration-200 ease-out [clip-path:polygon(0_0,100%_0,100%_calc(100%-14px),50%_100%,0_calc(100%-14px))] group-hover/flag-btn:h-17 group-hover/flag-btn:bg-charcoal group-focus-visible/flag-btn:h-17 group-focus-visible/flag-btn:bg-charcoal group-data-[state=open]/flag-btn:h-17 group-data-[state=open]/flag-btn:bg-charcoal motion-reduce:transition-none">
        <IconFlagPlus className="size-5.5 shrink-0" stroke={2} />
      </span>
    </Button>
  );
};
