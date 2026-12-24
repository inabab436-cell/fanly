// Demo data layer: everything lives in the browser until the real backend is connected.
import { useSyncExternalStore } from "react";
import { getArtist } from "./artists";
import {
  setFavorite as applyFavorite,
  toggleExtra as applyExtra,
  type Selection,
} from "./selection";

export type Message = { id: string; from: "me" | "them"; text: string; at: number };

export type Chat = {
  id: string;
  artistId: string;
  alias: string;
  createdAt: number;
  messages: Message[];
  blocked: boolean;
  reported: boolean;
};

type State = Selection & {
  ready: boolean;
  chats: Chat[];
  /** Chat ids where the other fan is typing. Not saved. */
  typing: string[];
};

const KEY = "fanly:v1";
const INITIAL: State = { ready: false, favorite: null, extras: [], chats: [], typing: [] };

let state: State = INITIAL;
const listeners = new Set<() => void>();

function set(patch: Partial<State>, save = true) {
  state = { ...state, ...patch };
  if (save) {
    try {
      const { favorite, extras, chats } = state;
      localStorage.setItem(KEY, JSON.stringify({ favorite, extras, chats }));
    } catch {
      // Storage unavailable: keep working in memory.
    }
  }
  listeners.forEach((l) => l());
}

function load() {
  if (state.ready || typeof window === "undefined") return;
  let saved: Partial<Pick<State, "favorite" | "extras" | "chats">> = {};
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) saved = JSON.parse(raw) as typeof saved;
  } catch {
    saved = {};
  }
  state = {
    ready: true,
    favorite: typeof saved.favorite === "string" ? saved.favorite : null,
    extras: Array.isArray(saved.extras) ? saved.extras : [],
    chats: Array.isArray(saved.chats) ? saved.chats : [],
    typing: [],
  };
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useFanly(): State {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL,
  );
}

const newId = () => crypto.randomUUID();

export function chooseFavorite(id: string) {
  set(applyFavorite(state, id));
}

export function toggleExtraArtist(id: string) {
  set(applyExtra(state, id));
}

export function startChat(artistId: string): string {
  const chat: Chat = {
    id: newId(),
    artistId,
    alias: `فان ${100 + Math.floor(Math.random() * 900)}`,
    createdAt: Date.now(),
    messages: [],
    blocked: false,
    reported: false,
  };
  set({ chats: [chat, ...state.chats] });
  return chat.id;
}

function updateChat(id: string, change: (chat: Chat) => Chat) {
  set({ chats: state.chats.map((c) => (c.id === id ? change(c) : c)) });
}

export function reportChat(id: string) {
  updateChat(id, (c) => ({ ...c, reported: true }));
}

export function blockChat(id: string) {
  updateChat(id, (c) => ({ ...c, blocked: true }));
}

// Automatic replies from a pretend fan, for trying the chat before real matching exists.
const REPLIES = [
  "أنا كمان والله",
  "بجد؟ أنا بسمع {a} كل يوم تقريبًا",
  "آخر ألبوم ليها كان حاجة تانية خالص",
  "أكتر أغنية بتحبها ليها إيه؟",
  "ده نفس رأيي بالظبط",
  "حضرت لها حفلة قبل كده؟",
  "هههه صح",
  "{a} مالهاش زي بصراحة",
  "أنا فان من زمان أوي",
  "طب بدأت تسمعها إمتى؟",
];

export function sendMessage(chatId: string, text: string) {
  const body = text.trim();
  if (!body) return;
  updateChat(chatId, (c) => ({
    ...c,
    messages: [...c.messages, { id: newId(), from: "me", text: body, at: Date.now() }],
  }));

  const typingDelay = 500;
  const replyDelay = typingDelay + 900 + Math.random() * 1200;
  setTimeout(() => {
    if (!state.typing.includes(chatId)) set({ typing: [...state.typing, chatId] }, false);
  }, typingDelay);
  setTimeout(() => {
    set({ typing: state.typing.filter((t) => t !== chatId) }, false);
    const chat = state.chats.find((c) => c.id === chatId);
    if (!chat || chat.blocked) return;
    const sent = chat.messages.filter((m) => m.from === "them").length;
    const template = REPLIES[(chat.createdAt + sent) % REPLIES.length] ?? "أنا كمان";
    const reply = template.replace("{a}", getArtist(chat.artistId)?.name ?? "");
    updateChat(chatId, (c) => ({
      ...c,
      messages: [...c.messages, { id: newId(), from: "them", text: reply, at: Date.now() }],
    }));
  }, replyDelay);
}
