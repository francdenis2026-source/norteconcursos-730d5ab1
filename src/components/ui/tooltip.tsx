"use client";

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { cn } from "@/lib/utils";

const TooltipProvider = TooltipPrimitive.Provider;

let lastPointer = 0;
if (typeof window !== "undefined") window.addEventListener("pointerdown", () => { lastPointer = Date.now(); }, true);

/** Dica só aparece ao apontar o mouse ou navegar pelo teclado: some ao clicar, não volta pelo foco do clique e fecha sozinha. */
function Tooltip({ open: openProp, onOpenChange, ...props }: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  const change = (v: boolean) => {
    if (v && Date.now() - lastPointer < 800) return;
    window.clearTimeout(timer.current);
    if (v) timer.current = window.setTimeout(() => { setOpen(false); onOpenChange?.(false); }, 2500);
    setOpen(v);
    onOpenChange?.(v);
  };
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return <TooltipPrimitive.Root delayDuration={400} {...props} open={openProp ?? open} onOpenChange={change} />;
}

const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-[100] overflow-hidden rounded-[7px] border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground shadow-md pointer-events-none animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)",
        className,
      )}
      {...props}
    />
  </TooltipPrimitive.Portal>
));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
