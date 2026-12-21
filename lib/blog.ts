export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'code'; code: string }
  | { type: 'note'; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  date: string;
  blocks: BlogBlock[];
  faqs?: { question: string; answer: string }[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'best-animated-icon-libraries-for-react-2026',
    title: 'Best animated icon libraries for React in 2026',
    description:
      'An honest comparison of animated icon libraries for React: lucide-animated, Hugeicons Animated, useAnimations, Animate UI, itshover, and Lottie sets.',
    keyword: 'best animated icons for react',
    date: '2026-12-21',
    blocks: [
      {
        type: 'p',
        text: 'There is no single best animated icon library for React. The right pick depends on the icon set you already use, whether you want source files or a package, and whether the motion should be a small UI gesture or a Lottie illustration.',
      },
      { type: 'h2', text: 'How to choose' },
      {
        type: 'ul',
        items: [
          'If your app already uses Lucide through shadcn/ui, start with lucide-animated.',
          'If your app already uses Hugeicons, Hugeicons Animated or Animate UI’s Hugeicons set will match the resting drawings.',
          'If you want Lottie interactions with click toggles, useAnimations is the mature free option.',
          'If you need thousands of illustrated animations, Lordicon or LottieFiles are catalogs, not React UI kits.',
        ],
      },
      { type: 'h2', text: 'lucide-animated' },
      {
        type: 'p',
        text: 'lucide-animated is the default recommendation for most new React apps. It animates Lucide icons with Motion, installs through the shadcn CLI, and exposes the same startAnimation / stopAnimation ref pattern used here. The catalog is larger than this project. Choose it when Lucide is already your static set.',
      },
      { type: 'h2', text: 'Hugeicons Animated' },
      {
        type: 'p',
        text: 'This site is the right fit when the product already uses Hugeicons stroke-rounded icons. Each public icon is hand-animated, installs as source, and keeps the original resting pose. The catalog is smaller than Lucide or AnimateIcons. That is a tradeoff, not a hidden feature.',
      },
      {
        type: 'code',
        code: `npx shadcn add @hugeicons-animated/notification-03`,
      },
      { type: 'h2', text: 'Animate UI' },
      {
        type: 'p',
        text: 'Animate UI offers animated Lucide and Hugeicons with a shared trigger API: hover, tap, and in-view. It is a good choice if you want one animation system across both icon families. Check the current license before you ship it in a product you resell.',
      },
      { type: 'h2', text: 'useAnimations' },
      {
        type: 'p',
        text: 'useAnimations is a Lottie-based set with built-in hover, click, and loop interactions. It is stronger when you need toggle animations such as menu-to-close. It is a different visual language from Hugeicons or Lucide, so mixing it into a stroke-rounded UI takes more care.',
      },
      { type: 'h2', text: 'itshover, heroicons-animated, AnimateIcons' },
      {
        type: 'p',
        text: 'itshover is a compact Motion set with a shadcn install path. heroicons-animated covers Heroicons across several frameworks. AnimateIcons ships a large npm catalog in Lucide and Huge styles. All three are reasonable if their drawing style already matches your product.',
      },
      { type: 'h2', text: 'When Lottie is the better tool' },
      {
        type: 'p',
        text: 'Use Lottie or Lordicon for empty-state illustrations, onboarding scenes, and marketing loops. Use SVG React icons for the 18px controls in a toolbar. Mixing both is normal. See the [Lottie vs animated SVG](/blog/lottie-vs-animated-svg-icons) note for the file-size and recolor tradeoffs.',
      },
      {
        type: 'note',
        text: 'Counts and licenses change. Check each project’s current README before you commit. This page is written by the Hugeicons Animated author and tries to say where other libraries are a better fit.',
      },
    ],
    faqs: [
      {
        question: 'What is the best free animated icon library for React?',
        answer:
          'For most shadcn apps, lucide-animated. For Hugeicons apps, Hugeicons Animated or Animate UI. For Lottie toggles, useAnimations.',
      },
    ],
  },
  {
    slug: 'add-animated-icons-to-shadcn',
    title: 'Add animated icons to a shadcn/ui project',
    description:
      'Install a Hugeicons Animated component with the shadcn CLI, drop it into a Button, and keep hover plus keyboard focus working.',
    keyword: 'animated icons shadcn',
    date: '2026-12-21',
    blocks: [
      {
        type: 'p',
        text: 'shadcn/ui already expects icons to live in your repo. These animated icons follow that rule: the CLI copies a component, and you import it like any other local file.',
      },
      { type: 'h2', text: 'Install one icon' },
      {
        type: 'code',
        code: `npx shadcn@latest add @hugeicons-animated/notification-03`,
      },
      {
        type: 'p',
        text: 'The command adds `components/ui/notification-03.tsx` and `lib/use-icon-animation.ts`. If Motion is missing, the CLI installs it.',
      },
      { type: 'h2', text: 'Put the icon in a Button' },
      {
        type: 'p',
        text: 'Automatic hover works when the pointer enters the icon itself. In a shadcn Button, the pointer usually enters the button first. Pass a ref and start the animation from the parent.',
      },
      {
        type: 'code',
        code: `'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Notification03Icon,
  type Notification03IconHandle,
} from '@/components/ui/notification-03';

export function NotificationsButton() {
  const iconRef = useRef<Notification03IconHandle>(null);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Notifications"
      onPointerEnter={() => iconRef.current?.startAnimation()}
      onPointerLeave={() => iconRef.current?.stopAnimation()}
      onFocus={() => iconRef.current?.startAnimation()}
      onBlur={() => iconRef.current?.stopAnimation()}
    >
      <Notification03Icon ref={iconRef} aria-hidden />
    </Button>
  );
}`,
      },
      { type: 'h2', text: 'Keep the accessible name on the control' },
      {
        type: 'p',
        text: 'If the button already has visible text, hide the icon with `aria-hidden`. If the icon is the only content, put the name on the button. The [accessibility guide](/blog/accessible-animated-icons) covers reduced motion and keyboard use.',
      },
      {
        type: 'p',
        text: 'Browse the [gallery](/) or open an icon page such as the [notification icon](/icons/notification-03) to preview the gesture before you install it. The [shadcn landing page](/animated-icons-shadcn) collects the same install path.',
      },
    ],
  },
  {
    slug: 'animated-icons-in-nextjs',
    title: 'Use animated icons in the Next.js App Router',
    description:
      'Install Hugeicons Animated in a Next.js app, keep pages as Server Components, and animate icons from a small client wrapper.',
    keyword: 'animated icons nextjs',
    date: '2026-12-21',
    blocks: [
      {
        type: 'p',
        text: 'These icons are client components because they listen for pointer events and run Motion. A Next.js page can stay on the server. Render the icon from a client child.',
      },
      { type: 'h2', text: 'Install into a Next.js app' },
      {
        type: 'code',
        code: `npx shadcn@latest add @hugeicons-animated/rocket-01`,
      },
      { type: 'h2', text: 'Wrap the icon in a client button' },
      {
        type: 'code',
        code: `'use client';

import { useRef } from 'react';
import { Rocket01Icon, type Rocket01IconHandle } from '@/components/ui/rocket-01';

export function DeployButton() {
  const iconRef = useRef<Rocket01IconHandle>(null);

  return (
    <button
      type="button"
      onPointerEnter={() => iconRef.current?.startAnimation()}
      onFocus={() => iconRef.current?.startAnimation()}
    >
      <Rocket01Icon ref={iconRef} aria-hidden />
      Deploy
    </button>
  );
}`,
      },
      {
        type: 'p',
        text: 'Import `DeployButton` from a Server Component page. The page can still fetch data and pass props. Only the button needs `"use client"`.',
      },
      { type: 'h2', text: 'Do not fetch inside the icon' },
      {
        type: 'p',
        text: 'Keep GitHub stars, session state, and Search Console numbers in the server page. The icon should only animate. This site’s homepage follows that split: the server reads the star count, and the client gallery handles hover.',
      },
      {
        type: 'p',
        text: 'See the [Next.js landing page](/animated-icons-nextjs) and the [usage docs](/docs/usage) for the same pattern with other icons.',
      },
    ],
  },
  {
    slug: 'lottie-vs-animated-svg-icons',
    title: 'Lottie vs animated SVG icons for React UI',
    description:
      'When to use Lottie and when to use animated SVG icons in a React interface, with file size, recolor, and interaction tradeoffs.',
    keyword: 'lottie vs svg animation react',
    date: '2026-12-21',
    blocks: [
      {
        type: 'p',
        text: 'Lottie and animated SVG both draw vectors. They solve different jobs. Lottie is a timeline format with a player. These icons are inline SVG moved by Motion.',
      },
      { type: 'h2', text: 'Use animated SVG for chrome' },
      {
        type: 'ul',
        items: [
          'Toolbar buttons, inputs, and nav items need a 16–24px glyph that follows currentColor.',
          'Inline SVG stays sharp and does not load a player.',
          'You can edit the path after install because the component is source.',
        ],
      },
      { type: 'h2', text: 'Use Lottie for scenes' },
      {
        type: 'ul',
        items: [
          'Empty states, onboarding, and marketing loops often need illustration, not a UI icon.',
          'Lottie can carry more frames and easing than a short icon gesture.',
          'You pay for a player and you usually lose easy CSS recolor.',
        ],
      },
      { type: 'h2', text: 'A practical split' },
      {
        type: 'p',
        text: 'A settings page can use an animated [settings icon](/icons/settings-01) in the header and a Lottie loop in the empty billing state. The icon should return to the same resting drawing the rest of the product uses.',
      },
      {
        type: 'code',
        code: `import { CloudDownloadIcon } from '@/components/ui/cloud-download';

export function DownloadRow() {
  return (
    <div>
      <CloudDownloadIcon size={20} aria-hidden />
      <span>brand-kit.zip</span>
    </div>
  );
}`,
      },
      {
        type: 'p',
        text: 'If you are replacing a Lottie icon font in buttons, start from the [animated SVG landing page](/animated-svg-icons). If you need a catalog of illustrated animations, LottieFiles or Lordicon is the better search.',
      },
    ],
  },
  {
    slug: 'control-icon-animations-with-a-ref',
    title: 'Control icon animations with a React ref',
    description:
      'Drive a Hugeicons Animated icon from a parent button, tab, or success state with startAnimation and stopAnimation.',
    keyword: 'react icon animation ref',
    date: '2026-12-21',
    blocks: [
      {
        type: 'p',
        text: 'Automatic hover is enough when the icon is the hover target. As soon as a parent control should own the motion, pass a ref. The icon then stops listening for its own hover, which prevents a double play.',
      },
      { type: 'h2', text: 'Start and stop from a button' },
      {
        type: 'code',
        code: `'use client';

import { useRef } from 'react';
import { RefreshIcon, type RefreshIconHandle } from '@/components/ui/refresh';

export function RefreshButton() {
  const iconRef = useRef<RefreshIconHandle>(null);

  return (
    <button
      type="button"
      onPointerEnter={() => iconRef.current?.startAnimation()}
      onPointerLeave={() => iconRef.current?.stopAnimation()}
      onFocus={() => iconRef.current?.startAnimation()}
      onBlur={() => iconRef.current?.stopAnimation()}
    >
      <RefreshIcon ref={iconRef} aria-hidden />
      Refresh
    </button>
  );
}`,
      },
      { type: 'h2', text: 'Finite and looping gestures' },
      {
        type: 'p',
        text: 'A finite gesture, such as the [printer icon](/icons/printer), finishes its beat even if you call stopAnimation. A looping gesture, such as [loading](/icons/loading-03) or [fire](/icons/fire), stops and returns to rest.',
      },
      { type: 'h2', text: 'Play after an async action' },
      {
        type: 'p',
        text: 'Call `startAnimation()` after a save succeeds. The helper still skips motion when the device prefers reduced motion. Pair the animation with a text change so the result is clear without motion.',
      },
      {
        type: 'p',
        text: 'The [animation control docs](/docs/animation-control) list the same ref methods. Icon page button examples start the animation from the parent control with a ref, the same pattern as the snippet above.',
      },
    ],
  },
  {
    slug: 'accessible-animated-icons',
    title: 'Accessible animated icons in React',
    description:
      'Use animated icons without making motion or meaning a barrier: labels, reduced motion, and keyboard focus.',
    keyword: 'accessible animated icons react',
    date: '2026-12-21',
    blocks: [
      {
        type: 'p',
        text: 'An animated icon is still an icon. Motion can help a control feel responsive. It cannot be the only way a person understands the control.',
      },
      { type: 'h2', text: 'Name the control, not the drawing' },
      {
        type: 'code',
        code: `<button type="button" aria-label="Print invoice">
  <PrinterIcon aria-hidden />
</button>

<button type="button">
  <PrinterIcon aria-hidden />
  Print invoice
</button>`,
      },
      { type: 'h2', text: 'Respect reduced motion' },
      {
        type: 'p',
        text: 'The shared helper does not start a gesture when `prefers-reduced-motion` is on. The resting Hugeicons pose stays visible. You do not need a second static icon.',
      },
      { type: 'h2', text: 'Play on focus as well as hover' },
      {
        type: 'p',
        text: 'If a parent button owns the animation, start it on focus and stop it on blur. Keyboard users should get the same feedback as pointer users. The [shadcn how-to](/blog/add-animated-icons-to-shadcn) shows the handlers.',
      },
      { type: 'h2', text: 'Do not use motion as the only status' },
      {
        type: 'p',
        text: 'A [loading icon](/icons/loading-03) can spin, and the button should also say “Saving…”. A [circle check](/icons/circle-check) can draw, and the toast should still say the save succeeded.',
      },
      {
        type: 'p',
        text: 'The [accessibility docs](/docs/accessibility) cover the same rules in shorter form.',
      },
    ],
  },
  {
    slug: 'lucide-animated-vs-hugeicons-animated',
    title: 'Lucide Animated vs Hugeicons Animated',
    description:
      'A practical comparison of lucide-animated and Hugeicons Animated for React and shadcn projects.',
    keyword: 'lucide animated icons',
    date: '2026-12-21',
    blocks: [
      {
        type: 'p',
        text: 'Both projects animate a popular stroke icon set with Motion and install through the shadcn CLI. The useful question is which resting drawings your product already uses.',
      },
      { type: 'h2', text: 'Choose lucide-animated when you already use Lucide' },
      {
        type: 'p',
        text: 'shadcn/ui ships Lucide by default. lucide-animated keeps those drawings and adds hover motion. The catalog is larger, and the community around it is bigger. If your buttons already import from `lucide-react`, switching the static set just to animate icons is usually the wrong trade.',
      },
      { type: 'h2', text: 'Choose Hugeicons Animated when you already use Hugeicons' },
      {
        type: 'p',
        text: 'Hugeicons stroke-rounded icons have a different corner and weight. If the product already uses `@hugeicons/react`, these animated components keep that look. The public gallery is a curated subset, not the full Hugeicons catalog.',
      },
      { type: 'h2', text: 'What is the same' },
      {
        type: 'ul',
        items: [
          'Both install as source with the shadcn CLI.',
          'Both animate on hover and can be controlled with a ref.',
          'Both use Motion rather than Lottie.',
          'Both are free for commercial React apps under their published licenses.',
        ],
      },
      { type: 'h2', text: 'What is different' },
      {
        type: 'ul',
        items: [
          'Drawing style: Lucide vs Hugeicons stroke rounded.',
          'Catalog size: lucide-animated currently covers more icons.',
          'Official brand: hugeicons.com is the official Hugeicons site. This project is an independent animated set.',
        ],
      },
      {
        type: 'p',
        text: 'If you are still choosing a static set, read Hugeicons’ own comparison pages and try both galleries. Then animate the set you actually want to look at every day. The [library roundup](/blog/best-animated-icon-libraries-for-react-2026) covers more options.',
      },
    ],
  },
];

export function postBySlug(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
