"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import "@/styles/dialog-drag.css";

const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-[100] bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const NO_DRAG = "button, a, input, select, textarea, label, [role='tab'], [role='button'], [contenteditable='true']";
/** Arrastar a janela pelo cabeçalho, com mouse ou toque. Parte do deslocamento atual (centramento incluído). */
function startDialogDrag(event: React.PointerEvent<HTMLElement>) {
  if (event.button !== 0) return;
  const box = event.currentTarget;
  const target = event.target as HTMLElement;
  if (target.closest(NO_DRAG)) return;
  const handle = target.closest("[data-dialog-drag], header, [data-slot='dialog-header']");
  if (!handle || !box.contains(handle) || handle.closest("[role='dialog']") !== box) return;
  const x0 = Number(box.dataset.dx) || 0, y0 = Number(box.dataset.dy) || 0;
  const cs = getComputedStyle(box);
  const baseL = box.dataset.baseL ?? (box.dataset.baseL = box.style.left || ""), baseT = box.dataset.baseT ?? (box.dataset.baseT = box.style.top || "");
  const left0 = baseL || cs.left, top0 = baseT || cs.top;
  const sx = event.clientX, sy = event.clientY;
  const rect = box.getBoundingClientRect();
  const move = (e: PointerEvent) => {
    const minX = -rect.left + 8, maxX = window.innerWidth - rect.right - 8;
    const minY = -rect.top + 8, maxY = window.innerHeight - rect.top - 60;
    const dx = Math.min(maxX, Math.max(minX, e.clientX - sx));
    const dy = Math.min(maxY, Math.max(minY, e.clientY - sy));
    box.dataset.dx = String(x0 + dx);
    box.dataset.dy = String(y0 + dy);
    box.style.left = `calc(${box.dataset.l0 ?? (box.dataset.l0 = left0)} + ${x0 + dx}px)`;
    box.style.top = `calc(${box.dataset.t0 ?? (box.dataset.t0 = top0)} + ${y0 + dy}px)`;
  };
  const end = () => {
    box.removeAttribute("data-dragging");
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", end);
    window.removeEventListener("pointercancel", end);
  };
  box.setAttribute("data-dragging", "");
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
}

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & { motion?: 'instant' }
>(({ className, children, motion, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay data-dialog-motion={motion} />
    <DialogPrimitive.Content
      ref={ref}
      data-dialog-motion={motion}
      // Clique fora não fecha a janela: evita perder o que está aberto por um toque acidental.
      // Fecha pelo botão Fechar ou pela tecla Esc; quem precisar do comportamento antigo passa a própria função.
      onPointerDownOutside={(event) => event.preventDefault()}
      onInteractOutside={(event) => event.preventDefault()}
      className={cn(
        "fixed left-[50%] top-[50%] z-[100] grid max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 overflow-y-auto border bg-background px-4 py-5 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:w-full sm:rounded-lg sm:p-6",
        className,
      )}
      {...props}
      onPointerDown={(event) => {
        props.onPointerDown?.(event);
        if (!event.defaultPrevented) startDialogDrag(event);
      }}
    >
      {children}
      <DialogPrimitive.Close className="surface-close absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-xl border border-border bg-background text-foreground shadow-sm ring-offset-background cursor-pointer hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
        <X className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">Fechar</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div data-slot="dialog-header" className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)} {...props} />
);
DialogHeader.displayName = "DialogHeader";

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)}
    {...props}
  />
);
DialogFooter.displayName = "DialogFooter";

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
