/** Theme = a seed palette (color) × a scheme (light/dark), both set as attributes on <html>. */

// Its own key: fizcode.dev and this site are different origins, so they never share a saved theme anyway
export const THEME_STORAGE_KEY = 'animanga-theme';

/** Indigo first: it is the app's own color. `lobes` gives each swatch its shape when picked. */
export const SEEDS = [
  { seed: 'indigo', lobes: 4 },
  { seed: 'violet', lobes: 5 },
  { seed: 'green', lobes: 9 },
  { seed: 'rose', lobes: 6 },
  { seed: 'orange', lobes: 8 },
] as const;

export type Seed = (typeof SEEDS)[number]['seed'];
export type Scheme = 'light' | 'dark';

export const DEFAULT_SEED: Seed = 'indigo';
