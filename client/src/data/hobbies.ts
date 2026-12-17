/**
 * ============================================================================
 * ENTERTAINMENT & HOBBIES CONFIGURATION (READY FOR YOU TO COMPLETE)
 * ============================================================================
 * This section is intentionally structured so you can personalize it anytime
 * without touching layout code.
 *
 * HOW TO EDIT:
 * 1. Replace `description` and `items` with your real favorites.
 * 2. Change `isPlaceholder: true` to `isPlaceholder: false` on any card you
 *    finish — that automatically removes the "Template · Ready to Edit" tag!
 * 3. Add optional `linkUrl` / `linkLabel` (e.g., Letterboxd, Goodreads, Spotify)
 *    to any card if you want visitors to click through.
 * 4. Add or remove cards freely — the responsive grid adapts automatically.
 */

export type HobbyIconName = "film" | "trophy" | "book" | "music" | "gamepad" | "compass";

export interface HobbyCard {
  id: string;
  index: string;
  category: string;
  title: string;
  icon: HobbyIconName;
  description: string;
  items: string[];
  isPlaceholder: boolean;
  linkUrl?: string;
  linkLabel?: string;
}

export const HOBBIES_SECTION = {
  eyebrow: "05 / OFF-DUTY",
  heading: "Entertainment & Hobbies",
  intro:
    "A personal corner outside commits, theses, and system logs—reserved for films, football, books, music, and things I enjoy exploring in my free time.",
};

export const HOBBIES: HobbyCard[] = [
  {
    id: "cinema",
    index: "H—01",
    category: "Cinema",
    title: "Favorite Films",
    icon: "film",
    description:
      "Character-driven stories, layered craft, and films that stay with you long after the credits roll.",
    items: [
      "Cinema Paradiso — Giuseppe Tornatore",
      "The Prestige — Christopher Nolan",
      "The Lives of Others — Florian Henckel von Donnersmarck",
    ],
    isPlaceholder: false,
    // Optional: linkUrl: "https://letterboxd.com/your-handle",
    // Optional: linkLabel: "Letterboxd Profile",
  },
  {
    id: "football",
    index: "H—02",
    category: "Football",
    title: "Football & Match Classics",
    icon: "trophy",
    description:
      "Following expressive attacking football, playmaking vision, and the analytics behind creating high-quality chances.",
    items: [
      "Arsenal FC",
      "Mesut Özil",
      "FIFA World Cup 2010 — Best Tournament",
    ],
    isPlaceholder: false,
  },
  {
    id: "reading",
    index: "H—03",
    category: "Literature",
    title: "Favorite Books",
    icon: "book",
    description:
      "Novels and novellas that stayed with me—from biting dark historical fiction to stark psychological classics.",
    items: [
      "Eat Him If You Like (Mangez-le si vous voulez) — Jean Teulé",
      "Hollywood — Charles Bukowski",
      "The Devil (Дьявол / Dyavol) — Leo Tolstoy",
    ],
    isPlaceholder: false,
  },
  {
    id: "music",
    index: "H—04",
    category: "Music",
    title: "Music, Lyrics & DJing",
    icon: "music",
    description:
      "From classic and new-wave Persian hip-hop to nostalgic Persian records—plus writing Persian rap verses and practicing DJ sets on the side.",
    items: [
      "Persian Hip-Hop — Old-School Classics & New-Wave",
      "Nostalgic Persian Music & Timeless Classics",
      "Writing Persian Rap Lyrics",
      "DJing Practice & Mixing Exercises",
    ],
    isPlaceholder: false,
  },
  {
    id: "games-curiosities",
    index: "H—05",
    category: "Games",
    title: "Favorite Games",
    icon: "gamepad",
    description:
      "Story-driven worlds with sharp atmosphere, memorable characters, and cinematic pacing.",
    items: [
      "Alan Wake 2",
      "Spider-Man Trilogy",
      "Mafia",
    ],
    isPlaceholder: false,
  },
];
