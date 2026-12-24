import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/** Phone-width page frame shared by every screen. */
export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto flex min-h-dvh w-full max-w-[430px] flex-col", className)}>
      {children}
    </div>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      dir="ltr"
      className={cn("font-display text-xl font-semibold tracking-tight text-foreground", className)}
    >
      Fanly
    </Link>
  );
}

export const primaryButton =
  "inline-flex h-14 w-full items-center justify-center rounded-full bg-primary px-6 text-base font-medium text-primary-foreground shadow-soft transition active:scale-[0.98] disabled:opacity-35 disabled:shadow-none disabled:active:scale-100";
