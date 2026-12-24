export type Artist = {
  id: string;
  name: string;
  /** Hue of the artist's monogram tint. */
  hue: number;
};

export const ARTISTS: readonly Artist[] = [
  { id: "elissa", name: "إليسا", hue: 18 },
  { id: "angham", name: "أنغام", hue: 300 },
  { id: "sherine", name: "شيرين", hue: 55 },
  { id: "nancy", name: "نانسي عجرم", hue: 350 },
  { id: "ahlam", name: "أحلام", hue: 85 },
  { id: "najwa", name: "نجوى كرم", hue: 150 },
  { id: "haifa", name: "هيفاء وهبي", hue: 330 },
  { id: "nawal", name: "نوال الزغبي", hue: 235 },
  { id: "cyrine", name: "سيرين عبد النور", hue: 195 },
  { id: "carole", name: "كارول سماحة", hue: 270 },
  { id: "nadine", name: "نادين نجيم", hue: 120 },
];

export function getArtist(id: string | null | undefined): Artist | undefined {
  return id ? ARTISTS.find((a) => a.id === id) : undefined;
}
