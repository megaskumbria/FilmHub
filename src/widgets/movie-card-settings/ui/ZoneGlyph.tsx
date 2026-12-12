import { EyeOff, MousePointer2 } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { type ZoneKey } from "../lib/types";

interface Props {
  zone: ZoneKey | "hidden";
}

export const ZoneGlyph = ({ zone }: Props) => {
  if (zone === "hidden") {
    return (
      <span className="flex h-7 w-5 items-center justify-center rounded-[5px] border border-dashed border-white/20 text-zinc-muted">
        <EyeOff className="size-2.5" />
      </span>
    );
  }

  return (
    <span className="relative flex h-7 w-5 flex-col gap-px overflow-hidden rounded-[5px] border border-white/15 bg-white/3 p-px">
      <span
        className={cn(
          "relative flex-1 rounded-[3px]",
          zone === "poster" && "bg-blue-400/70",
          zone === "hover" && "bg-linear-to-t from-accent/90 via-accent/30 to-white/8",
          zone === "body" && "bg-white/8",
        )}
      >
        {zone === "hover" && (
          <MousePointer2 className="absolute right-0 bottom-0 size-2 fill-white text-white" />
        )}
      </span>

      <span
        className={cn("h-1.5 rounded-xs", zone === "body" ? "bg-emerald-accent" : "bg-white/8")}
      />
    </span>
  );
};
