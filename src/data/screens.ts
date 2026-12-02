import type { ImageMetadata } from 'astro';
import home from '@/assets/screens/home.png';
import seasonal from '@/assets/screens/seasonal.png';
import detail from '@/assets/screens/detail.png';
import mangaInfo from '@/assets/screens/manga-info.png';
import bookmarks from '@/assets/screens/bookmarks.png';

export interface Screen {
  src: ImageMetadata;
  alt: string;
}

/** App screenshots (1080 × 2400). Each section picks the ones it shows and writes its own alt text if needed. */
export const screens = {
  home: { src: home, alt: 'AniManga home screen with Current Season, Top Airing and Top Ranking' },
  seasonal: { src: seasonal, alt: 'Seasonal screen listing Fall 2026 anime with air times' },
  detail: { src: detail, alt: 'Anime detail page with score, rank, genres and a Bookmark button' },
  mangaInfo: { src: mangaInfo, alt: 'Manga info tab with authors, serialization, themes and statistics' },
  bookmarks: { src: bookmarks, alt: 'Bookmark tab with saved anime grouped under Anime, Manga, Doujinshi and One-Shot' },
} as const satisfies Record<string, Screen>;
