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
    category: "Cinema & Series",
    title: "Favorite Films & Watchlist",
    icon: "film",
    description:
      "Space reserved for my all-time favorite directors, standout cinema picks, and series worth revisiting.",
    items: [
      "Add your favorite film #1",
      "Add your favorite film #2",
      "Add a series you recommend",
    ],
    isPlaceholder: true,
    // Optional: linkUrl: "https://letterboxd.com/your-handle",
    // Optional: linkLabel: "Letterboxd Profile",
  },
  {
    id: "football",
    index: "H—02",
    category: "Sports & Tactics",
    title: "Football & Match Analytics",
    icon: "trophy",
    description:
      "Following football tactics, memorable matches, and the analytics behind how teams create quality chances.",
    items: [
      "Add your favorite club / national team",
      "Add a memorable match or player",
      "Add a favorite tactical note or sport",
    ],
    isPlaceholder: true,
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
    category: "Soundtrack",
    title: "Music & Focus Playlists",
    icon: "music",
    description:
      "Albums, instrumental soundtracks, and artists that keep me company during deep research and coding sessions.",
    items: [
      "Add a favorite album or artist",
      "Add a go-to coding playlist",
      "Add a live performance or genre",
    ],
    isPlaceholder: true,
  },
  {
    id: "games-curiosities",
    index: "H—05",
    category: "Play & Curiosities",
    title: "Games & Weekend Tinkering",
    icon: "gamepad",
    description:
      "Strategy games, creative side hobbies, travel spots around Ontario, or anything else I want to share here.",
    items: [
      "Add a favorite video or board game",
      "Add a weekend hobby or activity",
      "Add a place or curiosity you love",
    ],
    isPlaceholder: true,
  },
];
