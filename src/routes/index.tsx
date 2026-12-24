import { createFileRoute, Link } from "@tanstack/react-router";
import { Screen, Wordmark, primaryButton } from "@/components/Screen";
import { useFanly } from "@/lib/fanly-store";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fanly — دردشة الفانز" },
      { name: "description", content: "اختار فنانتك ودردش مع فان بيحبها زيّك." },
      { property: "og:title", content: "Fanly — دردشة الفانز" },
      { property: "og:description", content: "اختار فنانتك ودردش مع فان بيحبها زيّك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { chats } = useFanly();
  const hasChats = chats.some((c) => !c.blocked);

  return (
    <Screen className="px-7 pt-safe pb-safe">
      <header className="flex items-center justify-between">
        <Wordmark />
        {hasChats ? (
          <Link to="/chats" className="py-2 text-sm text-muted-foreground">
            الدردشات
          </Link>
        ) : null}
      </header>

      <main className="flex flex-1 flex-col items-center justify-center text-center">
        <MatchMark />
        <h1 className="mt-10 max-w-[16rem] font-display text-[1.375rem] font-medium leading-relaxed">
          اختار فنانتك، ودردش مع فان بيحبها زيّك.
        </h1>
      </main>

      <div className="pb-4">
        <Link to="/pick" className={primaryButton}>
          ابدأ
        </Link>
      </div>
    </Screen>
  );
}

/** Two fans, one shared artist: the idea of Fanly as a small diagram. */
function MatchMark() {
  return (
    <svg viewBox="0 0 300 172" className="w-full max-w-[17.5rem]" role="img" aria-label="إنت وفان تاني بتحبوا نفس الفنانة">
      <defs>
        <clipPath id="match-overlap">
          <circle cx="190" cy="86" r="80" />
        </clipPath>
      </defs>
      <circle cx="110" cy="86" r="80" className="fill-card" />
      <circle cx="190" cy="86" r="80" className="fill-card" />
      <circle cx="110" cy="86" r="80" clipPath="url(#match-overlap)" className="fill-rose-soft" />
      <circle cx="110" cy="86" r="80" fill="none" strokeWidth="1" className="stroke-foreground/25" />
      <circle cx="190" cy="86" r="80" fill="none" strokeWidth="1" className="stroke-foreground/25" />
      <g textAnchor="middle" className="font-sans" fontSize="13">
        <text x="232" y="91" className="fill-muted-foreground">
          إنت
        </text>
        <text x="68" y="91" className="fill-muted-foreground">
          فان تاني
        </text>
        <text x="150" y="91" fontSize="12.5" fontWeight="500" className="fill-foreground">
          فنانتكم
        </text>
      </g>
    </svg>
  );
}
