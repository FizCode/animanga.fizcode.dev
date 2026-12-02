/** Facts about the site and the app, used by the layout, the SEO tags and every section. */
export const site = {
  name: 'AniManga',
  appName: 'AniManga Info',
  url: 'https://animanga.fizcode.dev',
  description:
    'AniManga Info is an Android app for seasonal anime, top rankings and manga, with bookmarks. No account, no ads, no usage tracking.',
  packageName: 'dev.fizcode.animanga',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.fizcode.animanga',
  privacyUrl: '/privacy/',
  /**
   * Path of the links the app's share button makes, e.g. /details/tv/5114 (MyAnimeList media type and id).
   * With the app installed Android opens them in the app; without it they reach this site, which has
   * no such page, so the 404 page shows the "get the app" version for them (see SharedLink.astro).
   */
  sharedLinkPath: '^/details/[^/]+/\\d+/?$',
  caseStudyUrl: 'https://fizcode.dev/projects/animanga/',
  developer: {
    name: 'FizCode',
    url: 'https://fizcode.dev',
    email: 'fizcode@outlook.com',
    github: 'https://github.com/fizcode',
  },
} as const;

/** The round button beside the dock */
export interface DockAction {
  href: string;
  label: string;
  newTab?: boolean;
}

export interface NavItem {
  target: string;
  icon: 'home' | 'play' | 'grid' | 'help';
  label: string;
}

/** Sections in the bottom dock, in page order. `target` is the element id on the page. */
export const dockItems: readonly NavItem[] = [
  { target: 'top', icon: 'home', label: 'Home' },
  { target: 'tour', icon: 'play', label: 'Tour' },
  { target: 'features', icon: 'grid', label: 'Features' },
  { target: 'faq', icon: 'help', label: 'FAQ' },
];

/** Links in the header (hidden on narrow screens, where the dock takes over). */
export const headerLinks: readonly { target: string; label: string }[] = [
  { target: 'tour', label: 'Tour' },
  { target: 'features', label: 'Features' },
  { target: 'privacy', label: 'Privacy' },
  { target: 'faq', label: 'FAQ' },
];
