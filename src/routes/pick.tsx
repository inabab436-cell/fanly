import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Monogram } from "@/components/Monogram";
import { Screen, Wordmark, primaryButton } from "@/components/Screen";
import { ARTISTS } from "@/lib/artists";
import { chooseFavorite, toggleExtraArtist, useFanly } from "@/lib/fanly-store";
import { MAX_EXTRAS } from "@/lib/selection";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pick")({
  head: () => ({
    meta: [
      { title: "اختار فنانتك — Fanly" },
      { name: "description", content: "اختار فنانتك المفضلة عشان نوصّلك بفان بيحبها زيّك." },
      { property: "og:title", content: "اختار فنانتك — Fanly" },
      { property: "og:description", content: "اختار فنانتك المفضلة عشان نوصّلك بفان بيحبها زيّك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Pick,
});

function Pick() {
  const { favorite, extras } = useFanly();
  const extrasFull = extras.length >= MAX_EXTRAS;

  return (
    <Screen>
      <header className="flex items-center justify-between px-6 pt-safe">
        <Wordmark />
      </header>

      <main className="flex-1 px-6 pb-36 pt-8">
        <h1 className="font-display text-[1.625rem] font-medium leading-snug">مين فنانتك؟</h1>
        <p className="mt-1 text-sm text-muted-foreground">اختار فنانتك المفضلة.</p>

        <div role="radiogroup" aria-label="فنانتك المفضلة" className="mt-7 grid grid-cols-3 gap-x-3 gap-y-6">
          {ARTISTS.map((artist) => {
            const selected = favorite === artist.id;
            return (
              <button
                key={artist.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => chooseFavorite(artist.id)}
                className="group flex flex-col items-center gap-2.5 outline-hidden"
              >
                <span
                  className={cn(
                    "relative rounded-full p-1 ring-1 ring-transparent transition group-focus-visible:ring-ring",
                    selected && "ring-primary",
                  )}
                >
                  <Monogram artist={artist} className="size-[4.5rem] text-2xl" />
                  {selected ? (
                    <span className="absolute -bottom-0.5 -left-0.5 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background">
                      <Check className="size-3.5" strokeWidth={2.5} />
                    </span>
                  ) : null}
                </span>
                <span
                  className={cn(
                    "text-center text-[0.8125rem] leading-tight text-muted-foreground",
                    selected && "font-medium text-foreground",
                  )}
                >
                  {artist.name}
                </span>
              </button>
            );
          })}
        </div>

        {favorite ? (
          <section className="mt-10 border-t pt-7">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-lg font-medium">فنانات تانيين</h2>
              <span className="text-xs text-muted-foreground">
                اختياري · {extras.length} من {MAX_EXTRAS}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {ARTISTS.filter((a) => a.id !== favorite).map((artist) => {
                const on = extras.includes(artist.id);
                return (
                  <button
                    key={artist.id}
                    type="button"
                    aria-pressed={on}
                    disabled={!on && extrasFull}
                    onClick={() => toggleExtraArtist(artist.id)}
                    className={cn(
                      "h-10 rounded-full border bg-card px-4 text-sm text-foreground/80 transition disabled:opacity-35",
                      on && "border-primary bg-primary text-primary-foreground",
                    )}
                  >
                    {artist.name}
                  </button>
                );
              })}
            </div>
          </section>
        ) : null}
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 bg-linear-to-t from-background from-60% to-transparent">
        <div className="pointer-events-auto mx-auto w-full max-w-[430px] px-6 pt-8 pb-safe">
          {favorite ? (
            <Link to="/waiting" className={primaryButton}>
              دوّر على فان
            </Link>
          ) : (
            <button type="button" disabled className={primaryButton}>
              دوّر على فان
            </button>
          )}
        </div>
      </div>
    </Screen>
  );
}
