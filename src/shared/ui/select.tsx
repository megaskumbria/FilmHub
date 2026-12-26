"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { IconX } from "@tabler/icons-react";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import * as SelectPrimitive from "@radix-ui/react-select";

import { cn } from "@/shared/lib/utils";

const selectTriggerVariants = cva("", {
  variants: {
    variant: {
      default: "hover:bg-success",
      neutral:
        "h-11 w-full rounded-xl border-border/60 bg-background px-3.5 shadow-none hover:border-accent/40 hover:bg-background focus-visible:border-accent/50 focus-visible:ring-0 data-[size=default]:h-11 data-[state=open]:border-accent/50 data-[state=open]:bg-background",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const selectContentVariants = cva("", {
  variants: {
    variant: {
      default: "",
      neutral: "z-[70] max-h-72 rounded-xl border-border/60 bg-graphite p-1.5 shadow-2xl",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const selectItemVariants = cva("", {
  variants: {
    variant: {
      default: "focus:bg-success focus:text-accent-foreground hover:bg-success",
      neutral:
        "rounded-lg py-2 pr-3 pl-3 text-foreground hover:bg-white/6 hover:text-foreground focus:bg-white/6 focus:text-foreground data-[highlighted]:bg-white/6 data-[state=checked]:text-accent data-[state=checked]:font-medium data-[state=checked]:hover:bg-white/6 data-[state=checked]:focus:bg-white/6",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

function Select({ ...props }: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

function SelectGroup({ ...props }: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue({ ...props }: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

function SelectTrigger({
  className,
  variant = "default",
  size = "default",
  children,
  onClear,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger>
  & VariantProps<typeof selectTriggerVariants> & {
    size?: "sm" | "default";
    onClear?: () => void;
  }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-variant={variant}
      className={cn(
        "cursor-pointer group border-border border data-placeholder:text-muted [&_svg:not([class*='text-'])]:text-muted focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:min-w-0 *:data-[slot=select-value]:flex-1 *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        selectTriggerVariants({ variant }),
        className,
      )}
      {...props}
    >
      {children}
      <span className="flex shrink-0 items-center gap-1">
        {onClear && (
          <span
            data-slot="select-clear"
            onPointerDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
            }}
            onClick={(event) => {
              event.stopPropagation();
              onClear();
            }}
            className="group/clear flex size-5 cursor-pointer items-center justify-center"
          >
            <IconX
              stroke={2}
              className="size-3.5 text-zinc-muted/70 transition-colors group-hover/clear:text-foreground"
            />
          </span>
        )}
        <SelectPrimitive.Icon asChild>
          <ChevronDownIcon className="size-4 opacity-50 transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </SelectPrimitive.Icon>
      </span>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  variant = "default",
  position = "item-aligned",
  align = "center",
  nativeScroll = false,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>
  & VariantProps<typeof selectContentVariants> & {
    nativeScroll?: boolean;
  }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-variant={variant}
        className={cn(
          "bg-surface text-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-32 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border border-border shadow-md",
          position === "popper"
            && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          selectContentVariants({ variant }),
          nativeScroll && "flex min-h-0 flex-col overflow-hidden!",
          className,
        )}
        position={position}
        align={align}
        {...props}
      >
        {!nativeScroll && <SelectScrollUpButton />}
        <SelectPrimitive.Viewport
          className={cn(
            "p-1",
            position === "popper"
              && "h-(--radix-select-trigger-height) w-full min-w-(--radix-select-trigger-width) scroll-my-1",
            nativeScroll
              && "scrollbar-minimal h-auto max-h-none min-h-0 w-full shrink overscroll-contain",
          )}
          style={nativeScroll ? { flex: "0 1 auto", minHeight: 0 } : undefined}
        >
          {children}
        </SelectPrimitive.Viewport>
        {!nativeScroll && <SelectScrollDownButton />}
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("text-muted-foreground px-2 py-1.5 text-xs", className)}
      {...props}
    />
  );
}

function SelectItem({
  className,
  children,
  variant = "default",
  hideCheckIcon,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>
  & VariantProps<typeof selectItemVariants> & {
    hideCheckIcon?: boolean;
  }) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      data-variant={variant}
      className={cn(
        "[&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-pointer items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        selectItemVariants({ variant }),
        className,
      )}
      {...props}
    >
      {!hideCheckIcon && (
        <span
          data-slot="select-item-indicator"
          className="absolute right-2 flex size-3.5 items-center justify-center"
        >
          <SelectPrimitive.ItemIndicator>
            <CheckIcon className="size-4" />
          </SelectPrimitive.ItemIndicator>
        </span>
      )}
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("bg-border pointer-events-none -mx-1 my-1 h-px", className)}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn("flex cursor-default items-center justify-center py-1", className)}
      {...props}
    >
      <ChevronUpIcon className="size-4" />
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn("flex cursor-default items-center justify-center py-1", className)}
      {...props}
    >
      <ChevronDownIcon className="size-4" />
    </SelectPrimitive.ScrollDownButton>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  selectContentVariants,
  selectItemVariants,
  selectTriggerVariants,
};
