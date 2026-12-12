import { type ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

interface SectionProps {
  title: string;
  description?: string;
  tone?: "default" | "danger";
  children: ReactNode;
}

export const SettingsSection = ({
  title,
  description,
  tone = "default",
  children,
}: SectionProps) => {
  const isDanger = tone === "danger";

  return (
    <section className="flex flex-col gap-3.5">
      <header className="flex items-baseline gap-3 px-1">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
          {description && <p className="mt-0.5 text-sm text-zinc-muted">{description}</p>}
        </div>
      </header>

      <div
        className={cn(
          "divide-y overflow-hidden rounded-2xl border",
          isDanger ?
            "divide-destructive/15 border-destructive/20 bg-destructive/4"
          : "divide-white/6 border-white/8 bg-surface/50",
        )}
      >
        {children}
      </div>
    </section>
  );
};
