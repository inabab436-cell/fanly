import { createFileRoute, Link } from "@tanstack/react-router";
import { Share } from "lucide-react";
import { Monogram } from "@/components/Monogram";
import { Screen, Wordmark, primaryButton } from "@/components/Screen";
import { getArtist } from "@/lib/artists";
import { useFanly } from "@/lib/fanly-store";

export const Route = createFileRoute("/chats")({
  head: () => ({
    meta: [
      { title: "الدردشات — Fanly" },
      { name: "description", content: "كل دردشاتك مع الفانز في مكان واحد." },
      { property: "og:title", content: "الدردشات — Fanly" },
      { property: "og:description", content: "كل دردشاتك مع الفانز في مكان واحد." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Chats,
});

const timeFormat = new Intl.DateTimeFormat("ar-EG-u-nu-latn", { hour: "numeric", minute: "2-digit" });

function Chats() {
  const { ready, favorite, chats } = useFanly();
  const visible = chats.filter((c) => !c.blocked);

  return (
    <Screen>
      <header className="flex items-center justify-between px-6 pt-safe">
        <Wordmark />
        <Link
          to="/share"
          aria-label="كارت المشاركة"
          className="inline-flex size-10 items-center justify-center rounded-full text-foreground/70 transition active:bg-muted"
        >
          <Share className="size-5" strokeWidth={1.75} />
        </Link>
      </header>

      <main className="flex-1 px-6 pb-36 pt-8">
        <h1 className="font-display text-[1.625rem] font-medium leading-snug">الدردشات</h1>

        {ready && visible.length === 0 ? (
          <p className="mt-16 text-center text-sm leading-relaxed text-muted-foreground">
            لسه مفيش دردشات.
            <br />
            ابدأ دردشة جديدة وهتلاقيها هنا.
          </p>
        ) : (
          <ul className="mt-5 divide-y">
            {visible.map((chat) => {
              const artist = getArtist(chat.artistId);
              if (!artist) return null;
              const last = chat.messages.at(-1);
              return (
                <li key={chat.id}>
                  <Link
                    to="/chat/$chatId"
                    params={{ chatId: chat.id }}
                    className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 py-4 transition active:opacity-60"
                  >
                    <Monogram artist={artist} className="size-12 text-lg" />
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-[0.9375rem] font-medium">{chat.alias}</span>
                        <span className="shrink-0 rounded-full bg-rose-soft px-2 py-0.5 text-[0.6875rem] text-foreground/75">
                          {artist.name}
                        </span>
                      </span>
                      <span className="mt-1 block truncate text-sm text-muted-foreground">
                        {last ? (last.from === "me" ? `إنت: ${last.text}` : last.text) : "لسه مفيش رسايل"}
                      </span>
                    </span>
                    <span dir="ltr" className="self-start pt-1 text-xs tabular-nums text-muted-foreground">
                      {timeFormat.format(last?.at ?? chat.createdAt)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 bg-linear-to-t from-background from-60% to-transparent">
        <div className="pointer-events-auto mx-auto w-full max-w-[430px] px-6 pt-8 pb-safe">
          {favorite ? (
            <Link to="/waiting" className={primaryButton}>
              دردشة جديدة
            </Link>
          ) : (
            <Link to="/pick" className={primaryButton}>
              دردشة جديدة
            </Link>
          )}
        </div>
      </div>
    </Screen>
  );
}
