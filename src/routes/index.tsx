import { createFileRoute, Link } from "@tanstack/react-router";
import { Screen, primaryButton } from "@/components/Screen";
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
    <div className="glow">
      <Screen className="px-7 pt-safe pb-safe">
        <main className="flex flex-1 flex-col items-center justify-center text-center">
          <h1 dir="ltr" className="font-latin text-[5.5rem] italic leading-none tracking-tight">
            Fanly
          </h1>
          <span className="mt-7 block h-px w-10 bg-rose" />
          <p className="mt-7 max-w-[17rem] font-display text-[1.75rem] leading-snug text-foreground/85">
            اختار فنانتك، ودردش مع فان بيحبها زيّك.
          </p>
        </main>
        <div className="flex flex-col items-center gap-4 pb-4">
          <Link to="/pick" className={primaryButton}>
            ابدأ
          </Link>
          {hasChats ? (
            <Link to="/chats" className="py-2 text-sm text-muted-foreground">
              الدردشات
            </Link>
          ) : null}
        </div>
      </Screen>
    </div>
  );
}
