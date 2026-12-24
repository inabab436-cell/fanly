import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Monogram } from "@/components/Monogram";
import { Screen } from "@/components/Screen";
import { getArtist } from "@/lib/artists";
import { startChat, useFanly } from "@/lib/fanly-store";

export const Route = createFileRoute("/waiting")({
  head: () => ({
    meta: [
      { title: "بندوّر على فان — Fanly" },
      { name: "description", content: "ثواني ونوصّلك بفان بيحب نفس فنانتك." },
      { property: "og:title", content: "بندوّر على فان — Fanly" },
      { property: "og:description", content: "ثواني ونوصّلك بفان بيحب نفس فنانتك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Waiting,
});

const LINES = [
  "بندوّر على حد حافظ كل الأغاني زيّك…",
  "ثواني… في فان بيعيد نفس الأغنية للمرة العاشرة.",
  "الفانز الحقيقيين بياخدوا وقت شوية.",
  "بنقلّب في الكاسيتات… لحظة.",
];

/** Demo timing: a pretend fan is found after this many seconds. */
const MATCH_AFTER = 6;
const MATCH_AFTER_WIDE = 2;

function Waiting() {
  const { ready, favorite, extras } = useFanly();
  const navigate = useNavigate();
  const [elapsed, setElapsed] = useState(0);
  const [wide, setWide] = useState(false);
  const [line, setLine] = useState<string | null>(null);
  const matchAt = useRef(MATCH_AFTER);
  const done = useRef(false);

  useEffect(() => {
    setLine(LINES[Math.floor(Math.random() * LINES.length)] ?? null);
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!ready || done.current) return;
    if (!favorite) {
      done.current = true;
      void navigate({ to: "/pick", replace: true });
      return;
    }
    if (elapsed < matchAt.current) return;
    done.current = true;
    const pool = wide ? [favorite, ...extras] : [favorite];
    const artistId = pool[Math.floor(Math.random() * pool.length)] ?? favorite;
    const chatId = startChat(artistId);
    void navigate({ to: "/chat/$chatId", params: { chatId }, replace: true });
  }, [ready, favorite, extras, elapsed, wide, navigate]);

  const artist = getArtist(favorite);
  const extraNames = extras.map((id) => getArtist(id)?.name).filter(Boolean);
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  function widen() {
    setWide(true);
    matchAt.current = Math.min(matchAt.current, elapsed + MATCH_AFTER_WIDE);
  }

  return (
    <div className="glow">
      <Screen className="px-7 pt-safe pb-safe">
        <main className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="relative flex size-64 items-center justify-center">
            <span className="animate-ripple absolute inset-0 rounded-full border border-rose" />
            <span className="animate-ripple absolute inset-0 rounded-full border border-rose [animation-delay:1.6s]" />
            {artist ? <Monogram artist={artist} className="size-24 text-4xl shadow-soft" /> : null}
          </div>

          <p
            dir="ltr"
            role="timer"
            aria-label="وقت الانتظار"
            className="mt-2 text-5xl font-light tabular-nums tracking-tight"
          >
            {mm}:{ss}
          </p>

          <p className="mt-5 min-h-14 max-w-[18rem] font-display text-lg leading-relaxed text-foreground/85">
            {line}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            {wide && extraNames.length > 0
              ? `البحث دلوقتي يشمل ${[artist?.name, ...extraNames].join("، ")}`
              : artist
                ? `بندوّر بين فانز ${artist.name}`
                : null}
          </p>
        </main>

        <div className="flex flex-col items-center gap-2 pb-4">
          {extras.length > 0 ? (
            <button
              type="button"
              onClick={widen}
              disabled={wide}
              className="inline-flex h-12 items-center justify-center rounded-full border bg-card px-7 text-sm font-medium transition active:scale-[0.98] disabled:opacity-50"
            >
              وسّع البحث
            </button>
          ) : (
            <Link
              to="/pick"
              className="inline-flex h-12 items-center justify-center rounded-full border bg-card px-7 text-sm font-medium transition active:scale-[0.98]"
            >
              وسّع البحث
            </Link>
          )}
          <p className="text-xs text-muted-foreground">
            {extras.length > 0
              ? "ندوّر كمان بين فانز فناناتك التانيين"
              : "ضيف فنانات تانيين عشان نلاقيلك فان أسرع"}
          </p>
          <Link to="/chats" className="mt-2 py-2 text-sm text-muted-foreground">
            إلغاء
          </Link>
        </div>
      </Screen>
    </div>
  );
}
