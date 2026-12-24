import type { CSSProperties } from "react";
import type { Artist } from "@/lib/artists";
import { cn } from "@/lib/utils";

export function Monogram({ artist, className }: { artist: Artist; className?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ "--h": artist.hue } as CSSProperties}
      className={cn(
        "monogram inline-flex shrink-0 items-center justify-center rounded-full font-display leading-none",
        className,
      )}
    >
      <span className="translate-y-[0.04em]">{artist.name.charAt(0)}</span>
    </span>
  );
}
