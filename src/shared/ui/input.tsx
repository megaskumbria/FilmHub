import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/lib/utils";

const inputVariants = cva(
  "file:text-foreground placeholder:text-zinc-muted selection:text-primary-foreground w-full min-w-0 border border-border/40 bg-graphite text-base shadow-none transition-colors outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-accent focus-visible:ring-0 focus-visible:shadow-none focus-visible:outline-none aria-invalid:border-destructive [&::-webkit-search-cancel-button]:hidden",
  {
    variants: {
      variant: {
        default: "rounded-lg",
        error: "rounded-lg border-destructive focus-visible:border-destructive",
        success: "rounded-lg border-green-500 focus-visible:border-green-500",
        ghost: "rounded-lg",
        accent: "rounded-lg",
        neutral: "rounded-lg",
        underline:
          "rounded-none border-0 border-b border-border/60 bg-transparent shadow-none placeholder:text-zinc-muted/60 focus-visible:border-accent",
        bare: "rounded-none border-0 bg-transparent shadow-none font-semibold text-foreground placeholder:font-normal placeholder:text-zinc-muted/70",
        search: "rounded-full",
      },
      inputSize: {
        none: "h-auto p-0",
        sm: "h-8 px-2.5 py-1 text-sm",
        default: "h-9 px-3 py-1",
        lg: "h-11 px-4 py-2 text-base",
        xl: "h-12 px-4 py-2 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
    },
    compoundVariants: [
      {
        variant: "search",
        class: "h-11 py-0 pl-11 pr-12 text-sm",
      },
    ],
  },
);

function Input({
  className,
  variant = "default",
  inputSize = "default",
  type,
  ...props
}: React.ComponentProps<"input"> & VariantProps<typeof inputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      data-variant={variant}
      data-size={inputSize}
      className={cn(inputVariants({ variant, inputSize, className }))}
      {...props}
    />
  );
}

export { Input, inputVariants };
