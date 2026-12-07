"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;
export const DialogClose = DialogPrimitive.Close;

export function DialogContent({ className, children, ...props }: ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/45 data-[state=open]:animate-[fade-in_.15s_ease-out]" />
      <DialogPrimitive.Content className={cn("fixed left-1/2 top-[8vh] z-50 max-h-[84vh] w-[min(700px,calc(100%-1.25rem))] -translate-x-1/2 overflow-hidden rounded-[16px] border border-navy/15 bg-surface shadow-[0_24px_70px_rgba(19,33,58,.22)] data-[state=open]:animate-[lift-in_.18s_ease-out]", className)} {...props}>
        {children}
        <DialogPrimitive.Close className="absolute right-4 top-4 grid size-9 place-items-center rounded-xl text-slate hover:bg-indigo-soft hover:text-indigo" aria-label="Close"><X size={19} /></DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
