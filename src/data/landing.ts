/** Copy of the landing page sections that repeat a shape: tour stops, features, privacy points, FAQ. */
import type { IconName } from './icons';
import { screens, type Screen } from './screens';

export type Tone = 'primary' | 'secondary' | 'tertiary';

export interface TourStop {
  eyebrow: string;
  title: string;
  text: string;
  tags: readonly string[];
  /** Background of the stop: the plain container or the tonal (secondary) one */
  tone: 'surface' | 'secondary';
  /** Color of the morphing shape behind the phones */
  backdrop: 'primary' | 'surface' | 'tertiary';
  /** One or two phones; the second sits lower and hides on phones */
  phones: readonly Screen[];
  /** Small glass note over the artwork */
  note?: { icon: IconName; text: string };
}

export const tourStops: readonly TourStop[] = [
  {
    eyebrow: '01 · Discover',
    title: 'This season, at a glance',
    text: 'Current season, top airing and top ranked anime on one screen. Jump to any season and year to see what aired, and when.',
    tags: ['Current season', 'Top airing', 'Top ranking', 'Season & year'],
    tone: 'surface',
    backdrop: 'primary',
    phones: [
      { ...screens.home, alt: 'Home with Current Season, Top Airing and Top Ranking rows' },
      { ...screens.seasonal, alt: 'Seasonal screen with Winter, Spring, Summer and Fall tabs' },
    ],
  },
  {
    eyebrow: '02 · Go deep',
    title: 'Everything about a title, one tap away',
    text: 'Synopsis, stats, songs, cast and staff on every page. Related titles like sequels and prequels are right there to jump to next.',
    tags: ['Synopsis', 'Stats', 'Songs', 'Cast & staff', 'Related titles'],
    tone: 'secondary',
    backdrop: 'surface',
    phones: [
      { ...screens.detail, alt: 'Anime detail page with rank, popularity, members, score and synopsis' },
      screens.mangaInfo,
    ],
  },
  {
    eyebrow: '03 · Keep your list',
    title: 'Bookmark it, find it, share it',
    text: 'Save anime and manga to bookmarks, grouped by type, with their own search. Share any title as a link that opens right in the app.',
    tags: ['Grouped by type', 'Bookmark search', 'Share links'],
    tone: 'surface',
    backdrop: 'tertiary',
    phones: [screens.bookmarks],
    note: { icon: 'share', text: 'Links open in the app' },
  },
];

export interface Feature {
  icon: IconName;
  title: string;
  text: string;
  tone: Tone;
}

/** The small feature cards; the wide "Your colors" card is its own component. */
export const features: readonly Feature[] = [
  { icon: 'search', title: 'Search that shows its work', text: 'Search anime and manga by title. Matching words are highlighted in the full lists.', tone: 'primary' },
  { icon: 'layers', title: 'Manga by type', text: 'Top manga, filtered by type: manga, doujinshi, one-shots and more, with sorting.', tone: 'tertiary' },
  { icon: 'translate', title: 'Four title styles', text: 'Show titles the way you know them. Pick from four title languages in Settings.', tone: 'secondary' },
  { icon: 'contrast', title: 'Light, dark or system', text: "Follow your phone's theme, or choose one and stick with it.", tone: 'primary' },
  { icon: 'eye-off', title: 'Content filter', text: 'Hide mature titles from lists and search with one setting.', tone: 'tertiary' },
  { icon: 'external', title: 'Sequels, one tap', text: 'Hop between related titles, like sequels and prequels, without searching again.', tone: 'secondary' },
];

export const privacyPoints: readonly { icon: IconName; text: string; tone: Tone }[] = [
  { icon: 'no-account', text: 'No sign-up, ever', tone: 'primary' },
  { icon: 'no-ads', text: 'Zero ads', tone: 'tertiary' },
  { icon: 'no-tracking', text: 'No usage tracking', tone: 'secondary' },
];

export const techStack = ['Kotlin', 'Jetpack Compose', 'Koin', 'Ktor', 'Navigation 3', 'Material 3'] as const;

export const faqs: readonly { q: string; a: string }[] = [
  { q: 'Do I need an account?', a: 'No. There is no sign-up. Open the app and start browsing.' },
  {
    q: 'Does the app collect any data?',
    a: 'Only crash reports. If the app crashes, Firebase Crashlytics sends me what went wrong plus basic device details like the phone model and Android version, so I can fix it. There is no usage tracking and no ads, and nothing about what you search or bookmark is sent. Your bookmarks are stored on your phone.',
  },
  {
    q: 'Where does the data come from?',
    a: 'Titles, scores, rankings and details come from MyAnimeList and AniList. When you search or open a title, the request goes to them to get the data, not to me.',
  },
  { q: 'Is AniManga Info affiliated with MyAnimeList or AniList?', a: 'No. It is an independent app made by FizCode that shows their data.' },
  {
    q: 'Why is the app rated 18+?',
    a: 'Some anime and manga listings include mature themes, so the app is rated 18+ on Google Play. You can hide mature titles with the content filter in Settings.',
  },
  {
    q: 'Can I change how titles and colors look?',
    a: 'Yes. Choose one of four title styles, pick light, dark or system theme, and on Android 12 and up the colors follow your wallpaper.',
  },
];
