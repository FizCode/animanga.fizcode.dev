/**
 * Facts of the privacy policy that repeat a shape: the summary cards, the data table and the services.
 * Keep them true to the app: check the app's build files and manifest before changing anything here,
 * and change `lastUpdated` whenever what the app does with data changes.
 */
import type { IconName } from './icons';

export const lastUpdated = '2 December 2026';

export const summary: readonly { icon: IconName; title: string; text: string; tone: 'primary' | 'secondary' | 'tertiary' }[] = [
  { icon: 'no-account', title: 'No account, no ads', text: "There's nothing to sign up for, and no advertising in the app.", tone: 'primary' },
  { icon: 'server-off', title: 'Nothing sent to me', text: "The app never talks to a server of mine, so I don't receive anything about you.", tone: 'secondary' },
  { icon: 'phone', title: 'Stays on your phone', text: 'Your bookmarks and settings are saved only on your device.', tone: 'tertiary' },
];

export interface DataRow {
  data: string;
  sentToMe: boolean;
  note: string;
}

export const dataRows: readonly DataRow[] = [
  { data: 'Name, email, account', sentToMe: false, note: 'There is no sign-up' },
  { data: 'Searches and titles you open', sentToMe: false, note: 'Sent to MyAnimeList and AniList to load results, never to me' },
  { data: 'Bookmarks and settings', sentToMe: false, note: 'Stored only on your phone' },
  { data: 'Usage and taps', sentToMe: false, note: 'No analytics in the app' },
  { data: 'Crash reports', sentToMe: false, note: 'No crash reporting in the app' },
  { data: 'Advertising ID', sentToMe: false, note: 'No ads and no ad SDKs' },
  { data: 'Location, contacts, photos, camera, microphone, files', sentToMe: false, note: 'The app only has permission to use the internet' },
];

export const services: readonly { name: string; use: string; policy: { label: string; href: string } }[] = [
  {
    name: 'MyAnimeList',
    use: 'Seasons, rankings, search, details and cover images',
    policy: { label: 'Privacy policy', href: 'https://myanimelist.net/about/privacy_policy' },
  },
  {
    name: 'AniList',
    use: 'Extra details, cast, staff and characters',
    policy: { label: 'Terms & privacy', href: 'https://anilist.co/terms' },
  },
];

/** "On this page", in page order. `id` is the section's element id. */
export const sections = [
  { id: 'who', label: 'Who I am' },
  { id: 'collect', label: 'What I collect' },
  { id: 'data', label: 'Data at a glance' },
  { id: 'device', label: 'What stays on your phone' },
  { id: 'services', label: 'Services the app talks to' },
  { id: 'sharing', label: 'Sharing' },
  { id: 'adult', label: 'Adult content and age' },
  { id: 'delete', label: 'Keeping and deleting' },
  { id: 'website', label: 'This website' },
  { id: 'changes', label: 'Changes and contact' },
] as const;

export type SectionId = (typeof sections)[number]['id'];
