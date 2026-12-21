export type ExampleKind =
  | 'button'
  | 'iconButton'
  | 'nav'
  | 'input'
  | 'row'
  | 'status'
  | 'badge'
  | 'card'
  | 'menu'
  | 'accordion'
  | 'toggle'
  | 'banner'
  | 'picker'
  | 'stepper'
  | 'media';

export type IconExample = {
  kind: ExampleKind;
  title: string;
  label: string;
  hint?: string;
  meta?: string;
  progress?: number;
};

const ex = (
  kind: ExampleKind,
  title: string,
  label: string,
  hint?: string,
  meta?: string,
  progress?: number
): IconExample => ({ kind, title, label, hint, meta, progress });

/** Realistic UI contexts for every public icon. Copy is unique even when the template is shared. */
export const ICON_EXAMPLES: Record<string, IconExample[]> = {
  'add-circle': [
    ex('button', 'Create a project', 'New project', 'Starts a blank workspace'),
    ex('row', 'Invite from a people list', 'Add teammate', 'No seat assigned yet'),
  ],
  'add-square': [
    ex('button', 'Add a board tile', 'New board'),
    ex('card', 'Empty workspace card', 'Create workspace', 'Nothing here yet'),
  ],
  'airplane-take-off-01': [
    ex('card', 'Upcoming departure', 'LIS → JFK', 'Boarding 18:40'),
    ex('status', 'Shipment in transit', 'Departed warehouse', 'ETA Thursday'),
  ],
  'alarm-clock': [
    ex('row', 'Morning reminder', 'Stand-up', 'Weekdays · 09:30'),
    ex('toggle', 'Enable the reminder', 'Alarm on'),
  ],
  'alert-02': [
    ex('banner', 'Unsaved changes warning', 'You have unsaved edits', 'Leave without saving?'),
    ex('status', 'Billing needs attention', 'Card expires this month'),
  ],
  'alert-circle': [
    ex('banner', 'Form error', 'Email is already in use'),
    ex('input', 'Invalid field', 'Work email', 'Enter a company address'),
  ],
  'archive-02': [
    ex('button', 'Archive a thread', 'Archive conversation'),
    ex('menu', 'Inbox overflow action', 'Archive', 'Moves the thread out of Inbox'),
  ],
  'arrow-down-01': [
    ex('button', 'Jump to the next section', 'See pricing'),
    ex('accordion', 'Open a details panel', 'Shipping details', 'Arrives in 3–5 days'),
  ],
  'arrow-down-02': [
    ex('row', 'Download from a file row', 'Q4-report.pdf', '2.4 MB'),
    ex('button', 'Load more results', 'Show more'),
  ],
  'arrow-down-double': [
    ex('button', 'Skip to the end of a feed', 'Jump to latest'),
    ex('iconButton', 'Scroll a long log', 'Bottom'),
  ],
  'arrow-down-left-01': [
    ex('button', 'Reply in a thread', 'Reply'),
    ex('menu', 'Return a nested item', 'Move back to Inbox'),
  ],
  'arrow-down-right-01': [
    ex('row', 'Open a nested file', 'Brand / Logos', '12 items'),
    ex('button', 'Export a child record', 'Export selection'),
  ],
  'arrow-left-01': [
    ex('button', 'Go back a step', 'Back'),
    ex('nav', 'Return to the previous page', 'All invoices'),
  ],
  'arrow-left-02': [
    ex('media', 'Previous search result', 'Previous result'),
    ex('button', 'Return to the conversation list', 'Back to inbox'),
  ],
  'arrow-right-01': [
    ex('button', 'Continue a wizard', 'Continue'),
    ex('nav', 'Open the next onboarding step', 'Connect billing'),
  ],
  'arrow-right-02': [
    ex('row', 'Open the next lesson', 'Lesson 4 · Layout', '8 min'),
    ex('button', 'Advance a review queue', 'Next item'),
  ],
  'arrow-up-01': [
    ex('button', 'Collapse a long panel', 'Show less'),
    ex('iconButton', 'Back to top', 'Top'),
  ],
  'arrow-up-02': [
    ex('row', 'Move a task higher', 'Launch checklist', 'Priority'),
    ex('button', 'Upload a replacement', 'Replace file'),
  ],
  'arrow-up-double': [
    ex('button', 'Return to the top of docs', 'Back to top'),
    ex('iconButton', 'Jump to the first comment', 'First'),
  ],
  'arrow-up-left-01': [
    ex('nav', 'Leave a nested settings page', 'Workspace'),
    ex('button', 'Exit a thread', 'Back to channel'),
  ],
  'arrow-up-right-01': [
    ex('button', 'Open a related doc', 'View changelog'),
    ex('row', 'Follow an outbound link', 'Status page', 'Opens in a new tab'),
  ],
  'battery-charging-01': [
    ex('status', 'Device charging', 'MacBook Pro', 'Charging · 64%'),
    ex('badge', 'Power badge', 'Charging'),
  ],
  'battery-full': [
    ex('status', 'Device ready', 'iPhone', '100% · Full'),
    ex('card', 'Hardware health', 'Battery healthy', 'Last charged today'),
  ],
  bluetooth: [
    ex('row', 'Pair a nearby device', 'Studio headphones', 'Available'),
    ex('button', 'Connect audio', 'Pair device'),
  ],
  'bookmark-01': [
    ex('iconButton', 'Save an article', 'Save'),
    ex('row', 'Reading list item', 'Motion guidelines', 'Saved yesterday'),
  ],
  'bookmark-02': [
    ex('button', 'Save a lesson', 'Save lesson'),
    ex('nav', 'Open saved docs', 'Saved'),
  ],
  'bookmark-add-01': [
    ex('button', 'Add the page to a list', 'Add to reading list'),
    ex('menu', 'Save from a card menu', 'Save for later'),
  ],
  'bug-01': [
    ex('button', 'File an issue', 'Report bug'),
    ex('row', 'Issue tracker row', 'Icon hover misses on Safari', 'Open'),
  ],
  bulb: [
    ex('banner', 'Product tip', 'Tip: hover a parent button to play the icon'),
    ex('card', 'Suggested improvement', 'Try compact density', 'Fits more rows on mobile'),
  ],
  'calendar-add-01': [
    ex('button', 'Schedule a meeting', 'Add event'),
    ex('row', 'Empty calendar slot', 'Thursday 14:00', 'Available'),
  ],
  'call-02': [
    ex('button', 'Call a contact', 'Call Ada'),
    ex('row', 'Support line', 'Customer success', '+1 415 555 0148'),
  ],
  'call-end-01': [
    ex('button', 'Hang up', 'End call'),
    ex('status', 'Call in progress', 'On a call with Ada', '12:04'),
  ],
  'call-incoming-01': [
    ex('banner', 'Incoming call', 'Ada is calling', 'Accept or decline'),
    ex('status', 'Ringing state', 'Incoming voice call'),
  ],
  'call-outgoing-01': [
    ex('status', 'Dialing out', 'Calling Ada…', 'Ringing'),
    ex('row', 'Recent outbound call', 'Ada Lovelace', 'Outgoing · 2 min ago'),
  ],
  call: [
    ex('button', 'Place a phone call', 'Call support'),
    ex('card', 'Contact card', 'Phone', '+1 415 555 0100'),
  ],
  'camera-01': [
    ex('button', 'Update an avatar', 'Take photo'),
    ex('card', 'Empty media slot', 'Add a cover image'),
  ],
  'cancel-01': [
    ex('iconButton', 'Close a dialog', 'Close'),
    ex('button', 'Discard a draft', 'Cancel'),
  ],
  'cancel-02': [
    ex('badge', 'Remove a filter chip', 'Status: Open'),
    ex('iconButton', 'Dismiss a toast', 'Dismiss'),
  ],
  'cancel-circle': [
    ex('row', 'Remove a selected file', 'invoice-1842.pdf', 'Remove'),
    ex('iconButton', 'Clear a search', 'Clear'),
  ],
  'chart-increase': [
    ex('card', 'Growth metric', 'Weekly installs', '+18% vs last week'),
    ex('status', 'Analytics summary', 'Organic clicks recovering'),
  ],
  'checkmark-badge-01': [
    ex('badge', 'Verified account', 'Verified'),
    ex('row', 'Approved review', 'Ada Lovelace', 'Identity confirmed'),
  ],
  'checkmark-circle-02': [
    ex('status', 'Save succeeded', 'Changes saved'),
    ex('row', 'Completed task', 'Publish changelog', 'Done'),
  ],
  'checkmark-square-02': [
    ex('row', 'Checked setting', 'Email me about deploys', 'On'),
    ex('toggle', 'Enable a preference', 'Weekly digest'),
  ],
  'chevron-down': [
    ex('accordion', 'Open an FAQ', 'How do installs work?', 'The CLI copies source into your repo.'),
    ex('picker', 'Open a select', 'Sort by', 'Newest'),
  ],
  'chevron-left': [
    ex('media', 'Previous slide', 'Previous'),
    ex('nav', 'Pagination back', 'Page 2'),
  ],
  'chevron-right': [
    ex('media', 'Next slide', 'Next'),
    ex('row', 'Open a settings drill-in', 'Notifications', 'Email and push'),
  ],
  'chevron-up': [
    ex('accordion', 'Collapse an open section', 'Hide advanced options'),
    ex('button', 'Close a dropdown', 'Close menu'),
  ],
  'circle-check': [
    ex('status', 'Checkout complete', 'Payment received'),
    ex('banner', 'Success toast', 'Invite sent to 3 people'),
  ],
  'circle-x': [
    ex('status', 'Payment failed', 'Card was declined'),
    ex('banner', 'Failed deploy', 'Build failed on typecheck'),
  ],
  'clipboard-paste': [
    ex('button', 'Paste into a field', 'Paste'),
    ex('menu', 'Editor paste action', 'Paste from clipboard'),
  ],
  clipboard: [
    ex('button', 'Copy an invite link', 'Copy link'),
    ex('row', 'Copy a workspace ID', 'ws_1842', 'Click to copy'),
  ],
  'clock-01': [
    ex('row', 'Recent activity', 'Edited homepage', '12 min ago'),
    ex('status', 'Timestamp', 'Last synced 4 minutes ago'),
  ],
  'clock-02': [
    ex('status', 'Waiting on review', 'Pending approval', 'Submitted 2h ago'),
    ex('row', 'Scheduled publish', 'Release notes', 'Friday 10:00'),
  ],
  'cloud-download': [
    ex('row', 'File download with progress', 'brand-kit.zip', 'Downloading · 64%', undefined, 64),
    ex('button', 'Download from storage', 'Download from cloud'),
  ],
  'cloud-lightning': [
    ex('banner', 'Severe weather', 'Thunderstorm warning until 18:00'),
    ex('card', 'Weather widget', 'Lisbon', 'Storms this evening'),
  ],
  'cloud-rain': [
    ex('card', 'Rain forecast', 'Lisbon', 'Rain after 16:00'),
    ex('status', 'Outdoor event', 'Move standup inside'),
  ],
  'cloud-upload': [
    ex('row', 'Upload with progress', 'hero.mov', 'Uploading · 38%', undefined, 38),
    ex('button', 'Send a file to storage', 'Upload to cloud'),
  ],
  cloud: [
    ex('status', 'Sync status', 'All files synced'),
    ex('nav', 'Open cloud storage', 'Storage'),
  ],
  'coffee-02': [
    ex('banner', 'Break reminder', 'You have been in focus mode for 90 minutes'),
    ex('card', 'Office perk', 'Kitchen', 'Fresh coffee until 16:00'),
  ],
  command: [
    ex('input', 'Command palette hint', 'Search commands', '⌘K'),
    ex('badge', 'Shortcut chip', '⌘K'),
  ],
  compass: [
    ex('nav', 'Explore tab', 'Explore'),
    ex('card', 'Discover destinations', 'Browse templates', 'Start from a community kit'),
  ],
  'copy-01': [
    ex('button', 'Copy a snippet', 'Copy code'),
    ex('row', 'Copy an API key prefix', 'pk_live_…1842', 'Copy'),
  ],
  'copy-02': [
    ex('menu', 'Duplicate a record', 'Duplicate invoice'),
    ex('button', 'Clone a template', 'Duplicate'),
  ],
  'credit-card': [
    ex('row', 'Saved payment method', 'Visa ending 4242', 'Expires 09/28'),
    ex('button', 'Open checkout', 'Pay $24'),
  ],
  'cursor-pointer-01': [
    ex('banner', 'Walkthrough hint', 'Click any icon to copy its install command'),
    ex('card', 'Interactive demo', 'Try the gallery', 'Hover to preview motion'),
  ],
  'dashboard-square-01': [
    ex('nav', 'Dashboard tab', 'Dashboard'),
    ex('card', 'Overview tile', 'This week', '55 homepage clicks'),
  ],
  'delete-01': [
    ex('button', 'Delete a draft', 'Delete draft'),
    ex('menu', 'Destructive row action', 'Delete file'),
  ],
  'delete-02': [
    ex('row', 'Remove a list item', 'Old staging key', 'Delete'),
    ex('iconButton', 'Delete a comment', 'Delete'),
  ],
  'delete-03': [
    ex('button', 'Empty the trash', 'Delete forever'),
    ex('banner', 'Confirm a destructive action', 'This cannot be undone'),
  ],
  'diamond-02': [
    ex('badge', 'Premium plan', 'Pro'),
    ex('card', 'Upgrade card', 'Unlock team seats', 'A premium marker for paid plans'),
  ],
  'document-attachment': [
    ex('row', 'Ticket attachment', 'repro-steps.pdf', 'Attached to #482'),
    ex('button', 'Attach a file', 'Add attachment'),
  ],
  'download-01': [
    ex('button', 'Download an invoice', 'Download PDF'),
    ex('row', 'Asset download', 'og-image.png', '1200×630'),
  ],
  earth: [
    ex('picker', 'Language and region', 'Language', 'English (US)'),
    ex('nav', 'Locale switcher', 'Region'),
  ],
  'external-link': [
    ex('button', 'Open the docs', 'Read the docs'),
    ex('row', 'Third-party resource', 'Hugeicons license', 'Opens hugeicons.com'),
  ],
  'eye-off': [
    ex('input', 'Hide a password', 'Password', 'correct-horse'),
    ex('toggle', 'Hide a sensitive column', 'Hide API keys'),
  ],
  eye: [
    ex('input', 'Show a password', 'Password', 'correct-horse'),
    ex('button', 'Preview a draft', 'Preview page'),
  ],
  favourite: [
    ex('iconButton', 'Like a post', 'Like'),
    ex('row', 'Liked playlist', 'Launch week', '24 tracks'),
  ],
  'file-01': [
    ex('row', 'Document in a library', 'animation-guidelines.md', 'Updated today'),
    ex('nav', 'Files tab', 'Files'),
  ],
  'file-add': [
    ex('button', 'Create a document', 'New file'),
    ex('row', 'Attach a new spec', 'Add spec', 'Markdown or PDF'),
  ],
  'file-download': [
    ex('row', 'Download a document', 'invoice-1842.pdf', 'Download'),
    ex('button', 'Export a report', 'Download report'),
  ],
  'file-edit': [
    ex('button', 'Rename a document', 'Rename'),
    ex('row', 'Editable spec', 'launch-plan.md', 'Draft'),
  ],
  'file-search': [
    ex('input', 'Search a document library', 'Search files', 'invoice'),
    ex('row', 'Search hit', 'invoice-1842.pdf', 'Matched “invoice”'),
  ],
  'file-upload': [
    ex('button', 'Upload a document', 'Upload file'),
    ex('card', 'Drop zone', 'Drop a PDF here', 'or browse files'),
  ],
  fire: [
    ex('badge', 'Trending badge', 'Trending'),
    ex('card', 'Streak card', '12-day streak', 'You shipped every weekday'),
    ex('row', 'Hot post', 'Animated fire icon', 'Most previewed today'),
  ],
  flash: [
    ex('badge', 'Lightning deal', 'Deal'),
    ex('button', 'Boost a listing', 'Boost post'),
  ],
  'folder-01': [
    ex('row', 'Folder in a browser', 'Brand assets', '18 files'),
    ex('nav', 'Folder sidebar item', 'Assets'),
  ],
  'folder-add': [
    ex('button', 'Create a folder', 'New folder'),
    ex('row', 'Empty directory', 'Add a folder', 'Keep invoices together'),
  ],
  'full-screen': [
    ex('iconButton', 'Expand a video', 'Full screen'),
    ex('media', 'Map viewer control', 'Enter full screen'),
  ],
  ghost: [
    ex('card', 'Empty state', 'No icons match', 'Try a shorter search'),
    ex('status', 'Missing page', 'This page wandered off'),
  ],
  github: [
    ex('button', 'Open the repository', 'View on GitHub'),
    ex('row', 'Source file link', 'icons/fire.tsx', 'enesgules/hugeicons-animated'),
  ],
  'grid-view': [
    ex('toggle', 'Switch to grid', 'Grid view'),
    ex('nav', 'Gallery layout', 'Grid'),
  ],
  'headphone-off': [
    ex('status', 'Audio disconnected', 'Headphones disconnected'),
    ex('toggle', 'Leave a listening session', 'Stop listening'),
  ],
  'help-circle': [
    ex('iconButton', 'Open help', 'Help'),
    ex('nav', 'Support entry', 'Help center'),
  ],
  'help-square': [
    ex('card', 'FAQ tile', 'How do I install an icon?', 'Use the shadcn CLI'),
    ex('button', 'Open contextual help', 'What is this?'),
  ],
  history: [
    ex('row', 'Recently viewed', 'Animated Fire icon', 'Viewed 8 min ago'),
    ex('nav', 'Audit log', 'History'),
  ],
  hourglass: [
    ex('status', 'Processing state', 'Processing payout…', 'Usually under a minute'),
    ex('banner', 'Countdown', 'Offer ends in 02:14:08'),
  ],
  'information-circle': [
    ex('banner', 'Inline explanation', 'Icons install as source you can edit'),
    ex('iconButton', 'Info tooltip', 'More info'),
  ],
  'information-square': [
    ex('card', 'Docs callout', 'Reduced motion', 'Animations stay still when requested'),
    ex('banner', 'Release note', 'Icon pages now include live examples'),
  ],
  'layers-01': [
    ex('nav', 'Layers panel', 'Layers'),
    ex('row', 'Layer row', 'Hero icons', 'Visible'),
  ],
  'link-01': [
    ex('button', 'Copy a page link', 'Copy link'),
    ex('input', 'Insert a URL', 'Link', 'https://'),
  ],
  'link-square-02': [
    ex('row', 'Linked resource', 'Installation guide', '/docs/installation'),
    ex('button', 'Open a linked doc', 'Open guide'),
  ],
  'list-view': [
    ex('toggle', 'Switch to list', 'List view'),
    ex('nav', 'Directory layout', 'List'),
  ],
  'loading-03': [
    ex('status', 'Saving changes', 'Saving…'),
    ex('button', 'Pending submit', 'Publishing'),
  ],
  'location-add-01': [
    ex('button', 'Add a delivery address', 'Add address'),
    ex('row', 'New store location', 'Add pickup point', 'Lisbon'),
  ],
  'login-01': [
    ex('button', 'Sign in', 'Sign in'),
    ex('card', 'Account gate', 'Welcome back', 'Sign in to copy private registries'),
  ],
  'login-02': [
    ex('button', 'Enter a workspace', 'Continue to workspace'),
    ex('nav', 'Admin sign-in', 'Admin'),
  ],
  'logout-01': [
    ex('menu', 'Account menu', 'Sign out'),
    ex('button', 'End the session', 'Log out'),
  ],
  'logout-02': [
    ex('button', 'Leave a shared workspace', 'Leave workspace'),
    ex('menu', 'Switch accounts', 'Sign out of Acme'),
  ],
  'magic-wand-01': [
    ex('button', 'Generate with AI', 'Generate draft'),
    ex('card', 'Autofill suggestion', 'Enhance this icon page', 'Add a usage example'),
  ],
  'mail-01': [
    ex('button', 'Email a receipt', 'Email invoice'),
    ex('nav', 'Inbox', 'Mail'),
  ],
  'mail-add-01': [
    ex('button', 'Compose a message', 'New message'),
    ex('row', 'Start a thread', 'Write to support', 'Usually replies today'),
  ],
  'mail-open': [
    ex('row', 'Read message', 'Your icon was approved', 'Opened'),
    ex('status', 'Inbox zero', 'All caught up'),
  ],
  'maximize-screen': [
    ex('iconButton', 'Maximize a panel', 'Maximize'),
    ex('media', 'Editor chrome', 'Maximize preview'),
  ],
  'menu-01': [
    ex('iconButton', 'Open mobile navigation', 'Menu'),
    ex('nav', 'Drawer trigger', 'Menu'),
  ],
  'minimize-screen': [
    ex('iconButton', 'Exit maximized view', 'Minimize'),
    ex('media', 'Leave full preview', 'Restore size'),
  ],
  'minus-sign-circle': [
    ex('stepper', 'Decrease quantity', 'Seats', '3'),
    ex('iconButton', 'Remove one license', 'Decrease'),
  ],
  'minus-sign-square': [
    ex('stepper', 'Cart quantity', 'Qty', '2'),
    ex('row', 'Remove a table row', 'Staging environment', 'Remove'),
  ],
  'minus-sign': [
    ex('accordion', 'Collapse a section', 'Hide filters'),
    ex('stepper', 'Decrease a value', 'Columns', '4'),
  ],
  'moon-02': [
    ex('toggle', 'Switch to dark mode', 'Dark mode'),
    ex('menu', 'Theme menu', 'Use dark theme'),
  ],
  'more-horizontal': [
    ex('iconButton', 'Open a card menu', 'More'),
    ex('menu', 'Overflow actions', 'More actions', 'Rename, duplicate, delete'),
  ],
  'more-vertical': [
    ex('iconButton', 'Row overflow', 'More'),
    ex('menu', 'Table row menu', 'Row actions'),
  ],
  next: [
    ex('media', 'Next track', 'Next'),
    ex('button', 'Next wizard step', 'Next'),
  ],
  'notification-01': [
    ex('iconButton', 'Open alerts', 'Notifications'),
    ex('row', 'Unread alert', 'Preview build ready', '2 min ago'),
  ],
  'notification-02': [
    ex('nav', 'Notification center', 'Alerts'),
    ex('status', 'Unread count', '3 unread notifications'),
  ],
  'notification-03': [
    ex('iconButton', 'Header bell', 'Notifications'),
    ex('row', 'Bell menu item', 'Search Console dip', 'Mobile position moved'),
    ex('button', 'Enable alerts', 'Notify me'),
  ],
  'notification-off-01': [
    ex('toggle', 'Mute alerts', 'Do not disturb'),
    ex('status', 'Muted inbox', 'Notifications paused until 09:00'),
  ],
  'panel-left': [
    ex('iconButton', 'Toggle the sidebar', 'Sidebar'),
    ex('nav', 'Collapse navigation', 'Hide panel'),
  ],
  party: [
    ex('banner', 'Milestone celebration', 'First 100 GitHub stars'),
    ex('card', 'Launch moment', 'v1 is live', 'Share the gallery'),
  ],
  'pause-circle': [
    ex('media', 'Pause a player', 'Pause'),
    ex('status', 'Paused job', 'Import paused'),
  ],
  pause: [
    ex('media', 'Pause playback', 'Pause'),
    ex('button', 'Pause a sync', 'Pause sync'),
  ],
  pin: [
    ex('iconButton', 'Pin a message', 'Pin'),
    ex('row', 'Pinned note', 'Ship the SEO PR', 'Pinned'),
  ],
  'play-circle': [
    ex('media', 'Play a preview', 'Play preview'),
    ex('card', 'Video card', 'Launch film', '0:18'),
  ],
  play: [
    ex('media', 'Play audio', 'Play'),
    ex('button', 'Start a walkthrough', 'Play demo'),
  ],
  'plus-sign': [
    ex('button', 'Add a tag', 'Add tag'),
    ex('row', 'Invite field', 'Add email', 'Press enter to invite'),
  ],
  previous: [
    ex('media', 'Previous track', 'Previous'),
    ex('button', 'Previous wizard step', 'Previous'),
  ],
  printer: [
    ex('button', 'Print an invoice', 'Print invoice'),
    ex('menu', 'Document actions', 'Print', 'Invoice #1842'),
    ex('status', 'Print queue', 'Printing invoice.pdf', 'Tray 1'),
  ],
  'qr-code-01': [
    ex('card', 'Scan to open', 'Scan to install', 'Opens the gallery on your phone'),
    ex('button', 'Show a payment code', 'Show QR code'),
  ],
  'redo-02': [
    ex('iconButton', 'Redo an edit', 'Redo'),
    ex('menu', 'Editor history', 'Redo rename'),
  ],
  redo: [
    ex('button', 'Redo the last action', 'Redo'),
    ex('iconButton', 'Toolbar redo', 'Redo'),
  ],
  refresh: [
    ex('button', 'Reload data', 'Refresh'),
    ex('status', 'Retry a request', 'Could not load stars', 'Retry'),
  ],
  'robot-01': [
    ex('card', 'AI assistant', 'Ask the docs bot', 'How do refs work?'),
    ex('nav', 'Agents tab', 'Assistant'),
  ],
  'rocket-01': [
    ex('button', 'Deploy to production', 'Deploy'),
    ex('status', 'Launch state', 'Publishing preview…'),
  ],
  'search-01': [
    ex('input', 'Site search', 'Search icons', 'fire'),
    ex('nav', 'Search page', 'Search'),
  ],
  'search-02': [
    ex('input', 'Filter a table', 'Filter invoices', '1842'),
    ex('row', 'Directory search', 'Find a teammate', 'Name or email'),
  ],
  sent: [
    ex('status', 'Message sent', 'Invite sent'),
    ex('row', 'Outbox item', 'Launch note', 'Sent · just now'),
  ],
  'settings-01': [
    ex('nav', 'Preferences', 'Settings'),
    ex('iconButton', 'Open settings', 'Settings'),
  ],
  'settings-02': [
    ex('nav', 'Workspace configuration', 'Workspace settings'),
    ex('row', 'Account configuration', 'Billing', 'Visa ending 4242'),
  ],
  'share-08': [
    ex('button', 'Share a page', 'Share'),
    ex('menu', 'Share sheet', 'Copy share link'),
  ],
  'shield-02': [
    ex('status', 'Security status', '2FA is on'),
    ex('card', 'Privacy card', 'Private registry', 'Only your team can install'),
  ],
  'shopping-bag-01': [
    ex('nav', 'Saved bag', 'Bag'),
    ex('row', 'Saved product', 'Studio lamp', 'Saved for later'),
  ],
  'shopping-cart-01': [
    ex('nav', 'Cart', 'Cart'),
    ex('status', 'Cart total', '3 items · $72'),
  ],
  'shopping-cart-add-01': [
    ex('button', 'Add a product', 'Add to cart'),
    ex('card', 'Product tile', 'Desk mat', '$28'),
  ],
  sleeping: [
    ex('status', 'Away presence', 'Ada is away'),
    ex('badge', 'Idle badge', 'Idle'),
  ],
  'sliders-horizontal': [
    ex('button', 'Open filters', 'Filters'),
    ex('row', 'Adjustable preference', 'Motion intensity', 'Default'),
  ],
  'smart-phone-01': [
    ex('card', 'Mobile preview', '390px preview', 'Check the icon page on a phone'),
    ex('row', 'Phone number', 'Mobile', '+1 415 555 0199'),
  ],
  'sort-by-down-01': [
    ex('button', 'Sort high to low', 'Sort: high to low'),
    ex('picker', 'Table sort', 'Installs', 'High to low'),
  ],
  'sort-by-up-01': [
    ex('button', 'Sort low to high', 'Sort: low to high'),
    ex('picker', 'Price sort', 'Price', 'Low to high'),
  ],
  'square-lock-01': [
    ex('status', 'Locked resource', 'This registry is private'),
    ex('row', 'Private file', 'payroll.csv', 'Locked'),
  ],
  star: [
    ex('iconButton', 'Star a thread', 'Star'),
    ex('card', 'Rating', '4.9 average', 'From 128 reviews'),
  ],
  'sun-03': [
    ex('toggle', 'Switch to light mode', 'Light mode'),
    ex('menu', 'Theme menu', 'Use light theme'),
  ],
  'tag-01': [
    ex('badge', 'Topic chip', 'SEO'),
    ex('row', 'Label a ticket', 'Add label', 'Docs, Icons, Motion'),
  ],
  'target-01': [
    ex('card', 'Goal card', 'Recover mobile rankings', 'Position 30 → top 10'),
    ex('row', 'Focused task', 'Ship icon examples', 'Today'),
  ],
  'tick-01': [
    ex('status', 'Simple confirmation', 'Copied'),
    ex('row', 'Selected option', 'MIT license', 'Selected'),
  ],
  'tick-02': [
    ex('row', 'Checklist item', 'Publish changelog', 'Done'),
    ex('status', 'Task complete', 'Sitemap updated'),
  ],
  'tick-double-01': [
    ex('status', 'Read receipt', 'Seen by Ada'),
    ex('row', 'Double-checked review', 'Animation approved', 'Two reviewers'),
  ],
  umbrella: [
    ex('card', 'Weather coverage', 'Lisbon', 'Take an umbrella after 16:00'),
    ex('status', 'Protection plan', 'Covered through 2027'),
  ],
  'undo-02': [
    ex('iconButton', 'Undo a change', 'Undo'),
    ex('banner', 'Undo toast', 'File archived', 'Undo'),
  ],
  undo: [
    ex('button', 'Undo the last edit', 'Undo'),
    ex('iconButton', 'Toolbar undo', 'Undo'),
  ],
  'upload-01': [
    ex('button', 'Upload an image', 'Upload'),
    ex('card', 'Drop zone', 'Drop an SVG or PNG', 'Max 5 MB'),
  ],
  'user-add-01': [
    ex('button', 'Invite a teammate', 'Invite'),
    ex('row', 'Pending invite', 'ada@example.com', 'Invite sent'),
  ],
  'user-check-01': [
    ex('row', 'Approved member', 'Ada Lovelace', 'Admin'),
    ex('status', 'Verified person', 'Identity checked'),
  ],
  'user-circle': [
    ex('nav', 'Profile menu', 'Account'),
    ex('iconButton', 'Open profile', 'Profile'),
  ],
  'user-group': [
    ex('nav', 'Team page', 'Team'),
    ex('card', 'Workspace members', 'Design', '6 people'),
  ],
  'user-multiple-02': [
    ex('row', 'Collaborator count', 'Launch crew', '8 collaborators'),
    ex('badge', 'Member count', '8'),
  ],
  'user-remove-01': [
    ex('menu', 'Remove a member', 'Remove from team'),
    ex('row', 'Revoke access', 'Sam Rivera', 'Remove'),
  ],
  user: [
    ex('nav', 'People directory', 'People'),
    ex('row', 'Account row', 'Enes Güleş', 'Owner'),
  ],
  'video-01': [
    ex('button', 'Start a video call', 'Join call'),
    ex('card', 'Recording', 'Launch review', '18 min'),
  ],
  'view-off': [
    ex('toggle', 'Hide a preview', 'Hide preview'),
    ex('iconButton', 'Hide a column', 'Hide'),
  ],
  view: [
    ex('button', 'Preview a draft', 'View draft'),
    ex('row', 'Open a file preview', 'homepage.tsx', 'Preview'),
  ],
  'volume-high': [
    ex('media', 'Loud playback', 'Volume high'),
    ex('status', 'Player volume', 'Volume 90%'),
  ],
  'volume-low': [
    ex('media', 'Quiet playback', 'Volume low'),
    ex('status', 'Night mode audio', 'Volume 20%'),
  ],
  'volume-mute-01': [
    ex('media', 'Mute a call', 'Mute'),
    ex('toggle', 'Mute the player', 'Muted'),
  ],
  'volume-off': [
    ex('status', 'Audio off', 'Sound is off'),
    ex('media', 'Unmute prompt', 'Turn sound on'),
  ],
  'wallet-01': [
    ex('card', 'Balance', 'Available', '$1,248.20'),
    ex('nav', 'Payouts', 'Wallet'),
  ],
  'wifi-01': [
    ex('status', 'Network status', 'Connected to Studio'),
    ex('row', 'Available network', 'Guest Wi-Fi', 'Open'),
  ],
  'zoom-in-area': [
    ex('iconButton', 'Zoom into a canvas', 'Zoom in'),
    ex('media', 'Map control', 'Zoom in'),
  ],
  'zoom-out-area': [
    ex('iconButton', 'Zoom out of a canvas', 'Zoom out'),
    ex('media', 'Image viewer', 'Zoom out'),
  ],
};

export function examplesFor(name: string): IconExample[] {
  return ICON_EXAMPLES[name] ?? [
    ex('button', `Use the ${name} icon`, iconFallbackLabel(name)),
    ex('row', `${name} in a list`, name, 'Common UI context'),
  ];
}

function iconFallbackLabel(name: string) {
  return name
    .split('-')
    .filter((part) => !/^\d+$/.test(part))
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}
