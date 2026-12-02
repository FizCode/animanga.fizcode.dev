/** Inline stroke icons on a 24 × 24 grid. Add a name here and it becomes valid in Icon.astro. */
export const icons = {
  'home': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  'grid': '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  'play': '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
  'help': '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7"/><path d="M12 17h.01"/>',
  'moon': '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  'phone': '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18.5h2"/>',
  'server-off': '<rect x="3" y="4" width="18" height="7" rx="2"/><path d="M3 15v3a2 2 0 0 0 2 2h14"/><path d="M7 7.5h.01M7 17.5h.01"/><path d="M3 3l18 18"/>',
  'download': '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>',
  'chevron-down': '<path d="M6 9l6 6 6-6"/>',
  'share': '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
  'palette': '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
  'search': '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  'layers': '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  'translate': '<path d="M3 18l5-12 5 12"/><path d="M5 14h6"/><circle cx="17.5" cy="15" r="3"/><path d="M20.5 12v6"/>',
  'contrast': '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
  'eye-off': '<path d="M3 3l18 18"/><path d="M10.6 6.1A10 10 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.6 3.2"/><path d="M6.5 7.6C4.2 9.2 3 12 3 12s4 6 9 6a9 9 0 0 0 3.4-.7"/><path d="M9.9 10a3 3 0 0 0 4.1 4.1"/>',
  'external': '<path d="M9 6H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4"/><path d="M14 4h6v6"/><path d="M20 4l-9 9"/>',
  'no-account': '<circle cx="10" cy="8" r="4"/><path d="M3 21c0-4 3-6 7-6 1.3 0 2.5.2 3.5.6"/><path d="M16 16l5 5M21 16l-5 5"/>',
  'no-ads': '<path d="M3 10v4h4l6 4V6L7 10z"/><path d="M17 9l4 6M21 9l-4 6"/>',
  'no-tracking': '<path d="M4 20V10M10 20V4M16 20v-6"/><path d="M3 3l18 18"/>',
} as const;

export type IconName = keyof typeof icons;
