import { PUBLIC_ICONS } from '@/lib/icon-approval';

export function iconWords(name: string) {
  return name
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1));
}

export function iconTitle(name: string) {
  return iconWords(name).join(' ');
}

export function iconComponentName(name: string) {
  return `${name
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('')}Icon`;
}

const USE_CASES: Record<string, string> = {
  'add-circle': 'adding an item from a circular plus control',
  'add-square': 'creating a new tile, board, or workspace',
  'airplane-take-off-01': 'departures, trips, and shipping that is on the way',
  'alarm-clock': 'reminders and scheduled alerts',
  'alert-02': 'warnings that need attention before continuing',
  'alert-circle': 'inline errors and caution states',
  'archive-02': 'moving finished threads or files out of the inbox',
  'arrow-down-01': 'expanding content or jumping to the next section',
  'arrow-down-02': 'download-style downward actions and “see more” links',
  'arrow-down-double': 'skipping to the bottom of a list or feed',
  'arrow-down-left-01': 'replying, returning, or moving content inward',
  'arrow-down-right-01': 'opening a nested item or exporting downward',
  'arrow-left-01': 'going back to the previous page or step',
  'arrow-left-02': 'returning to a previous result or conversation',
  'arrow-right-01': 'continuing to the next page or step',
  'arrow-right-02': 'opening the next item in a sequence',
  'arrow-up-01': 'collapsing a panel or returning to the top',
  'arrow-up-02': 'uploading or moving an item higher in a list',
  'arrow-up-double': 'jumping back to the top of a long page',
  'arrow-up-left-01': 'undoing a nested navigation or leaving a thread',
  'arrow-up-right-01': 'opening a related page in a new context',
  'battery-charging-01': 'showing a device that is currently charging',
  'battery-full': 'showing a device with a full charge',
  bluetooth: 'pairing headphones, keyboards, and other nearby devices',
  'bookmark-01': 'saving an article or page for later',
  'bookmark-02': 'marking a lesson, doc, or product as saved',
  'bookmark-add-01': 'adding the current page to a reading list',
  'bug-01': 'filing or tracking a software issue',
  bulb: 'tips, ideas, and suggested improvements',
  'calendar-add-01': 'scheduling a new event or meeting',
  'call-02': 'starting a voice call from a contact card',
  'call-end-01': 'hanging up an active call',
  'call-incoming-01': 'showing an incoming call banner',
  'call-outgoing-01': 'showing that a call is ringing out',
  call: 'placing a phone call from a profile or support page',
  'camera-01': 'taking a photo or updating an avatar',
  'cancel-01': 'closing a dialog or clearing a selection',
  'cancel-02': 'dismissing a chip, toast, or filter',
  'cancel-circle': 'removing an item with a circular close control',
  'chart-increase': 'growth metrics and analytics summaries',
  'checkmark-badge-01': 'verified accounts and approved reviews',
  'checkmark-circle-02': 'completed tasks and successful saves',
  'checkmark-square-02': 'checked options in a settings list',
  'chevron-down': 'opening an accordion, select, or dropdown',
  'chevron-left': 'moving to the previous slide or page',
  'chevron-right': 'moving to the next slide or page',
  'chevron-up': 'collapsing an open accordion or menu',
  'circle-check': 'confirming a successful action',
  'circle-x': 'showing a failed or rejected action',
  'clipboard-paste': 'pasting copied content into a field',
  clipboard: 'copying a value to the clipboard',
  'clock-01': 'recent activity and timestamps',
  'clock-02': 'scheduled times and pending reviews',
  'cloud-download': 'downloading a file from cloud storage',
  'cloud-lightning': 'storm warnings and severe weather',
  'cloud-rain': 'rain forecasts and weather widgets',
  'cloud-upload': 'uploading a file to cloud storage',
  cloud: 'sync status and cloud storage',
  'coffee-02': 'break reminders and cafe or workspace perks',
  command: 'opening a command palette or shortcut hint',
  compass: 'explore, discover, and browse destinations',
  'copy-01': 'copying a link, ID, or code snippet',
  'copy-02': 'duplicating a record or template',
  'credit-card': 'checkout, billing, and saved payment methods',
  'cursor-pointer-01': 'click hints and interactive walkthroughs',
  'dashboard-square-01': 'dashboard navigation and overview screens',
  'delete-01': 'deleting a row, file, or message',
  'delete-02': 'removing an item from a list',
  'delete-03': 'destructive actions in a toolbar',
  'diamond-02': 'premium plans, upgrades, and featured items',
  'document-attachment': 'files attached to a message or ticket',
  'download-01': 'downloading a report, invoice, or asset',
  earth: 'language, region, and locale pickers',
  'external-link': 'opening documentation or a third-party page',
  'eye-off': 'hiding a password or sensitive value',
  eye: 'revealing a password or previewing hidden content',
  favourite: 'liking a post, product, or playlist',
  'file-01': 'generic documents in a file list',
  'file-add': 'creating or attaching a new file',
  'file-download': 'downloading a specific document',
  'file-edit': 'renaming or editing a document',
  'file-search': 'searching inside a document library',
  'file-upload': 'uploading a document from disk',
  fire: 'trending posts, streaks, and hot items',
  flash: 'boosts, deals, and instant actions',
  'folder-01': 'folders in a file browser',
  'folder-add': 'creating a new folder',
  'full-screen': 'expanding a video, map, or editor',
  ghost: 'empty states and missing content',
  github: 'linking to a repository or source file',
  'grid-view': 'switching a gallery to a grid layout',
  'headphone-off': 'muted listening or disconnected audio',
  'help-circle': 'help menus and support entry points',
  'help-square': 'FAQ tiles and contextual help',
  history: 'recently viewed items and audit logs',
  hourglass: 'processing, waiting, and countdown states',
  'information-circle': 'inline explanations and info tooltips',
  'information-square': 'info cards and documentation callouts',
  'layers-01': 'layer panels in design or map tools',
  'link-01': 'copying or inserting a hyperlink',
  'link-square-02': 'opening a linked resource',
  'list-view': 'switching a gallery to a list layout',
  'loading-03': 'in-progress requests and pending saves',
  'location-add-01': 'adding a place, store, or delivery address',
  'login-01': 'signing in to an account',
  'login-02': 'entering a workspace or admin area',
  'logout-01': 'signing out of an account',
  'logout-02': 'leaving a shared workspace',
  'magic-wand-01': 'AI generate, autofill, and enhance actions',
  'mail-01': 'inbox, contact, and email actions',
  'mail-add-01': 'composing a new message',
  'mail-open': 'marking a message as read',
  'maximize-screen': 'maximizing a panel or media player',
  'menu-01': 'opening a mobile navigation drawer',
  'minimize-screen': 'exiting a maximized view',
  'minus-sign-circle': 'decreasing a quantity with a circular control',
  'minus-sign-square': 'removing a row or decreasing a stepper',
  'minus-sign': 'collapsing a section or decreasing a value',
  'moon-02': 'switching an interface to dark mode',
  'more-horizontal': 'opening a horizontal overflow menu',
  'more-vertical': 'opening a vertical overflow menu',
  next: 'advancing a carousel, wizard, or playlist',
  'notification-01': 'alert inboxes and unread activity',
  'notification-02': 'notification centers in a product header',
  'notification-03': 'bell menus for new alerts',
  'notification-off-01': 'muted notifications and do-not-disturb',
  'panel-left': 'collapsing or opening a sidebar',
  party: 'celebrations, launches, and completed milestones',
  'pause-circle': 'pausing media with a circular control',
  pause: 'pausing audio, video, or a live process',
  pin: 'pinning a message, note, or location',
  'play-circle': 'starting media from a circular play control',
  play: 'playing audio, video, or a preview',
  'plus-sign': 'adding a row, tag, or invite',
  previous: 'returning to the previous slide or step',
  printer: 'printing invoices, tickets, and reports',
  'qr-code-01': 'scanning a code to open a link or pay',
  'redo-02': 'reapplying an undone edit',
  redo: 'redoing the last editor action',
  refresh: 'reloading data or retrying a request',
  'robot-01': 'AI assistants and automated agents',
  'rocket-01': 'deploy, publish, and launch actions',
  'search-01': 'site search and command search fields',
  'search-02': 'filtering a table or directory',
  sent: 'confirming that a message was sent',
  'settings-01': 'opening preferences',
  'settings-02': 'account or workspace configuration',
  'share-08': 'sharing a page, file, or invite',
  'shield-02': 'security, privacy, and protection status',
  'shopping-bag-01': 'saved items and a shopping bag',
  'shopping-cart-01': 'cart totals and checkout entry',
  'shopping-cart-add-01': 'adding a product to the cart',
  sleeping: 'away, idle, or do-not-disturb presence',
  'sliders-horizontal': 'filters and adjustable preferences',
  'smart-phone-01': 'mobile device previews and phone numbers',
  'sort-by-down-01': 'sorting a table from high to low',
  'sort-by-up-01': 'sorting a table from low to high',
  'square-lock-01': 'locked content and private resources',
  star: 'ratings, featured items, and starred threads',
  'sun-03': 'switching an interface to light mode',
  'tag-01': 'labels, categories, and topic chips',
  'target-01': 'goals, OKRs, and focused tasks',
  'tick-01': 'simple confirmation and selected states',
  'tick-02': 'completed checklist items',
  'tick-double-01': 'read receipts and double-checked work',
  umbrella: 'weather coverage and insurance-style protection',
  'undo-02': 'reverting the last change',
  undo: 'undoing an editor action',
  'upload-01': 'uploading a file or image',
  'user-add-01': 'inviting a teammate',
  'user-check-01': 'approved members and verified people',
  'user-circle': 'profile menus and account avatars',
  'user-group': 'teams and shared workspaces',
  'user-multiple-02': 'member lists and collaborator counts',
  'user-remove-01': 'removing a member from a team',
  user: 'account pages and people directories',
  'video-01': 'video calls, recordings, and media libraries',
  'view-off': 'hiding a preview or sensitive column',
  view: 'previewing a page, file, or draft',
  'volume-high': 'loud playback and volume controls',
  'volume-low': 'quiet playback',
  'volume-mute-01': 'muting a call or player',
  'volume-off': 'audio that is fully off',
  'wallet-01': 'balances, payouts, and stored value',
  'wifi-01': 'network status and connectivity',
  'zoom-in-area': 'zooming into a map, image, or canvas',
  'zoom-out-area': 'zooming out of a map, image, or canvas',
};

export function iconUseCase(name: string) {
  return USE_CASES[name] ?? `common ${iconTitle(name).toLowerCase()} actions in a React interface`;
}

export function iconMetaTitle(name: string) {
  return `Animated ${iconTitle(name)} Icon for React`;
}

export function iconDescription(name: string) {
  const title = iconTitle(name);
  const useCase = iconUseCase(name);
  let text = `Animated ${title} icon for React. Use it for ${useCase}.`;
  const extras = [
    ' Hover to preview the motion.',
    ' Install the source with the shadcn CLI.',
    ' Free MIT React component.',
    ' Copy the install command.',
    ' Preview it live.',
    ' MIT licensed.',
  ];
  for (const extra of extras) {
    if (text.length >= 140) break;
    if (text.length + extra.length <= 160) text += extra;
  }
  if (text.length > 160) {
    const clipped = text.slice(0, 159);
    const lastSpace = clipped.lastIndexOf(' ');
    text = `${clipped.slice(0, lastSpace).replace(/[.,;:]$/, '')}.`;
  }
  return text;
}

function familyKey(name: string) {
  const parts = name.split('-');
  if (parts[0] === 'arrow' || parts[0] === 'chevron') return parts.slice(0, 2).join('-');
  if (
    [
      'user',
      'mail',
      'file',
      'folder',
      'cloud',
      'call',
      'notification',
      'volume',
      'shopping',
      'login',
      'logout',
      'search',
      'settings',
      'bookmark',
      'delete',
      'copy',
      'tick',
      'checkmark',
      'cancel',
      'minus',
      'sort',
      'zoom',
      'view',
      'eye',
      'play',
      'pause',
      'clock',
      'alert',
      'help',
      'information',
      'battery',
      'link',
      'more',
    ].includes(parts[0])
  ) {
    return parts[0];
  }
  return name.replace(/-\d+$/, '');
}

export function relatedIcons(name: string, limit = 8) {
  const index = PUBLIC_ICONS.findIndex((icon) => icon.name === name);
  if (index === -1) return [];
  const family = familyKey(name);
  const sameFamily = PUBLIC_ICONS.filter(
    (icon) => icon.name !== name && familyKey(icon.name) === family
  );
  const nearby = [-3, -2, -1, 1, 2, 3, 4, 5].map(
    (offset) =>
      PUBLIC_ICONS[(index + offset + PUBLIC_ICONS.length) % PUBLIC_ICONS.length]
  );
  const seen = new Set<string>();
  const related = [];
  for (const icon of [...sameFamily, ...nearby]) {
    if (icon.name === name || seen.has(icon.name)) continue;
    seen.add(icon.name);
    related.push(icon);
    if (related.length === limit) break;
  }
  return related;
}
