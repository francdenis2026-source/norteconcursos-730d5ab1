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
  const d = box.dataset;
  const x0 = Number(d["dx"]) || 0, y0 = Number(d["dy"]) || 0;
  const cs = getComputedStyle(box);
  if (d["l0"] === undefined) d["l0"] = cs.left;
  if (d["t0"] === undefined) d["t0"] = cs.top;
  const sx = event.clientX, sy = event.clientY;
  const rect = box.getBoundingClientRect();
  let frame = 0;
  let last: PointerEvent | null = null;
  const paint = () => {
    frame = 0;
    const e = last;
    if (!e) return;
    // A janela inteira fica dentro da tela e acima da faixa inferior (navegação rápida), se ela estiver à vista.
    const nav = document.querySelector<HTMLElement>(".app-bottom-nav");
    const navTop = nav && nav.getClientRects().length ? nav.getBoundingClientRect().top : window.innerHeight;
    const floor = Math.min(window.innerHeight, window.visualViewport ? window.visualViewport.height + window.visualViewport.offsetTop : window.innerHeight, navTop);
    const minX = -rect.left + 8, maxX = Math.max(minX, window.innerWidth - rect.right - 8);
    const minY = -rect.top + 8, maxY = Math.max(minY, floor - 8 - rect.bottom);
    const dx = Math.min(maxX, Math.max(minX, e.clientX - sx));
    const dy = Math.min(maxY, Math.max(minY, e.clientY - sy));
    d["dx"] = String(x0 + dx);
    d["dy"] = String(y0 + dy);
    box.style.left = `calc(${d["l0"]} + ${x0 + dx}px)`;
    box.style.top = `calc(${d["t0"]} + ${y0 + dy}px)`;
  };
  // Um reposicionamento por quadro: sem tremor quando o ponteiro dispara vários eventos por quadro.
  const move = (e: PointerEvent) => {
    last = e;
    if (!frame) frame = requestAnimationFrame(paint);
  };
  const end = () => {
    if (frame) cancelAnimationFrame(frame);
    paint();
    box.removeAttribute("data-dragging");
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", end);
    window.removeEventListener("pointercancel", end);
  };
  // "moved" fica para sempre: a animação de abertura não pode recomeçar ao soltar (era a piscada).
  box.setAttribute("data-moved", "");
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
      <DialogPrimitive.Close className="surface-close absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-xl border border-border bg-background text-foreground shadow-sm ring-offset-background cursor-pointer hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none">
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
