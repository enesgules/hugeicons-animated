export type LandingFaq = { question: string; answer: string };

export type LandingPage = {
  path: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  points: { title: string; body: string }[];
  iconNames: string[];
  faqs: LandingFaq[];
  related: { href: string; label: string }[];
};

export const LANDING_PAGES: LandingPage[] = [
  {
    path: '/animated-icons-react',
    keyword: 'animated icons react',
    title: 'Animated Icons for React',
    description:
      'Free animated React icons built from Hugeicons and Motion. Hover to preview each glyph, then install the component as source with the shadcn CLI.',
    h1: 'Animated icons for React',
    intro:
      'Hugeicons Animated is a free set of React icons that move on hover. Each glyph keeps the original Hugeicons drawing, adds a short Motion gesture, and installs as a file in your repo.',
    points: [
      {
        title: 'Hover by default',
        body: 'Render the component and the icon plays when the pointer enters. Pass a ref when a parent button should own the motion.',
      },
      {
        title: 'Source, not a runtime package',
        body: 'The shadcn CLI copies the icon and a small animation helper into your project. You can edit the gesture after install.',
      },
      {
        title: 'Reduced motion is respected',
        body: 'If the device asks for less motion, the icon stays in its resting Hugeicons pose.',
      },
    ],
    iconNames: ['notification-03', 'fire', 'search-01', 'rocket-01', 'refresh', 'printer'],
    faqs: [
      {
        question: 'Are these animated React icons free?',
        answer:
          'Yes. The collection is MIT licensed. Icon shapes come from the free Hugeicons set.',
      },
      {
        question: 'Do I need Framer Motion?',
        answer:
          'The icons use Motion, the library formerly published as Framer Motion. The CLI adds it if your project does not already have it.',
      },
    ],
    related: [
      { href: '/free-animated-react-icons', label: 'Free animated React icons' },
      { href: '/blog/best-animated-icon-libraries-for-react-2026', label: 'Best animated icon libraries for React' },
      { href: '/docs/installation', label: 'Installation docs' },
    ],
  },
  {
    path: '/free-animated-react-icons',
    keyword: 'react animated icons free',
    title: 'Free Animated React Icons',
    description:
      'A free MIT collection of animated React icons. Preview Hugeicons motion, copy an install command, and keep the component source in your app.',
    h1: 'Free animated React icons',
    intro:
      'You can use every public icon on this site without a paid plan. Install one icon at a time, keep the source, and skip a locked runtime package.',
    points: [
      {
        title: 'No seat or credit meter',
        body: 'The gallery, docs, and registry are free. There is no watermark and no attribution requirement.',
      },
      {
        title: 'Install only what you use',
        body: 'Each command adds one component. Your bundle does not pull the whole catalog.',
      },
      {
        title: 'Works in commercial apps',
        body: 'MIT covers personal and commercial products. Check Hugeicons’ own terms if you also use their Pro set.',
      },
    ],
    iconNames: ['star', 'favourite', 'circle-check', 'download-01', 'github', 'party'],
    faqs: [
      {
        question: 'Is Hugeicons Animated the official Hugeicons site?',
        answer:
          'No. hugeicons.com is the official Hugeicons catalog. This project animates a curated subset of the free Hugeicons for React.',
      },
      {
        question: 'Can I edit the animation after install?',
        answer:
          'Yes. The CLI writes a local component file. Change the Motion variants the same way you would edit any other source file.',
      },
    ],
    related: [
      { href: '/animated-icons-react', label: 'Animated icons for React' },
      { href: '/icons/fire', label: 'Animated fire icon' },
      { href: '/blog/lucide-animated-vs-hugeicons-animated', label: 'Lucide Animated vs Hugeicons Animated' },
    ],
  },
  {
    path: '/animated-icons-shadcn',
    keyword: 'animated icons shadcn',
    title: 'Animated Icons for shadcn/ui',
    description:
      'Add animated icons to a shadcn/ui project with one CLI command. Each Hugeicons component lands in your repo and follows your existing aliases.',
    h1: 'Animated icons for shadcn/ui',
    intro:
      'If your app already uses the shadcn CLI, these icons install the same way as any other registry item. The component lands in your ui folder and uses your import alias.',
    points: [
      {
        title: 'One command per icon',
        body: 'Run npx shadcn add @hugeicons-animated/notification-03. The CLI writes the component and the shared animation helper.',
      },
      {
        title: 'Fits shadcn buttons',
        body: 'Put the icon inside a Button, drive it with a ref on hover and focus, and keep the accessible name on the button.',
      },
      {
        title: 'Theme with currentColor',
        body: 'The SVG stroke follows text color, so text-foreground and dark mode work without extra icon props.',
      },
    ],
    iconNames: ['settings-01', 'search-01', 'menu-01', 'user-circle', 'moon-02', 'sun-03'],
    faqs: [
      {
        question: 'Do I need a custom registry URL?',
        answer:
          'The namespaced command @hugeicons-animated/icon-name is enough. You can also add the registry to components.json if you prefer.',
      },
      {
        question: 'Where does the file go?',
        answer:
          'The default path is components/ui/<icon>.tsx, plus lib/use-icon-animation.ts. Your shadcn aliases can change that path.',
      },
    ],
    related: [
      { href: '/blog/add-animated-icons-to-shadcn', label: 'Add animated icons to shadcn' },
      { href: '/docs/installation', label: 'Installation docs' },
      { href: '/animated-icons-react', label: 'Animated icons for React' },
    ],
  },
  {
    path: '/animated-icons-nextjs',
    keyword: 'animated icons nextjs',
    title: 'Animated Icons for Next.js',
    description:
      'Use animated Hugeicons in the Next.js App Router. The components are client icons, so import them into client files or isolate them behind a small wrapper.',
    h1: 'Animated icons for Next.js',
    intro:
      'These icons work in Next.js because each component is a client module. Keep pages as Server Components and render the icon inside a client child, the same pattern this site uses.',
    points: [
      {
        title: 'App Router friendly',
        body: 'Install with the shadcn CLI, then import the local component. No dynamic import is required for the icon itself.',
      },
      {
        title: 'Keep the server page thin',
        body: 'Fetch data in the server page. Pass labels and state into a client button that owns the icon ref.',
      },
      {
        title: 'Preview before you install',
        body: 'Every icon page on this site shows the live gesture plus copyable usage for buttons, inputs, and status rows.',
      },
    ],
    iconNames: ['rocket-01', 'loading-03', 'cloud-upload', 'earth', 'command', 'panel-left'],
    faqs: [
      {
        question: 'Can a Server Component import the icon?',
        answer:
          'Import the icon from a Client Component. A Server Component can render that client child, but it should not call the animation ref itself.',
      },
      {
        question: 'Does this work with Next.js 16?',
        answer:
          'Yes. This site is a Next.js App Router app. The icons are ordinary client components with Motion.',
      },
    ],
    related: [
      { href: '/blog/animated-icons-in-nextjs', label: 'Animated icons in Next.js' },
      { href: '/docs/usage', label: 'Usage docs' },
      { href: '/animated-icons-shadcn', label: 'Animated icons for shadcn' },
    ],
  },
  {
    path: '/motion-icons-react',
    keyword: 'motion icons react',
    title: 'Motion Icons for React',
    description:
      'Hand-animated React icons built with Motion. Each Hugeicons glyph has a short gesture, a resting pose, and optional ref controls.',
    h1: 'Motion icons for React',
    intro:
      'Motion is the animation library behind these icons. Each component ships a resting pose and an animate pose, then returns to the original Hugeicons drawing.',
    points: [
      {
        title: 'Gestures follow the drawing',
        body: 'A bell swings, a flame licks, a printer feeds paper. The motion explains the action instead of applying one generic bounce.',
      },
      {
        title: 'Finite and looping gestures',
        body: 'Most icons finish their beat even if the pointer leaves. Looping icons, such as loading and fire, stop and return to rest.',
      },
      {
        title: 'Control from a parent',
        body: 'Pass a ref and call startAnimation or stopAnimation from a button, tab, or async success state.',
      },
    ],
    iconNames: ['notification-03', 'fire', 'loading-03', 'hourglass', 'refresh', 'magic-wand-01'],
    faqs: [
      {
        question: 'Is this the same as Framer Motion icons?',
        answer:
          'People still search for Framer Motion. The current package name is Motion. These icons import from motion/react.',
      },
      {
        question: 'Can I change the duration?',
        answer:
          'Yes. After install, edit the variants in the local component file. Keep the resting pose identical to the original icon.',
      },
    ],
    related: [
      { href: '/blog/control-icon-animations-with-a-ref', label: 'Control animations with a ref' },
      { href: '/docs/animation-control', label: 'Animation control docs' },
      { href: '/animated-svg-icons', label: 'Animated SVG icons' },
    ],
  },
  {
    path: '/animated-svg-icons',
    keyword: 'animated svg icons react',
    title: 'Animated SVG Icons for React',
    description:
      'Animated SVG icons for React, drawn as inline Hugeicons and moved with Motion. Recolor them with currentColor and install only the icons you need.',
    h1: 'Animated SVG icons for React',
    intro:
      'Each icon is inline SVG, not a GIF or Lottie file. That keeps the glyph sharp, recolorable, and small enough for buttons, inputs, and status rows.',
    points: [
      {
        title: 'Inline SVG, not a player',
        body: 'There is no Lottie runtime. Motion animates the same paths and shapes that draw the resting icon.',
      },
      {
        title: 'Recolor with CSS',
        body: 'The stroke uses currentColor. Set a text color on the wrapper and the icon follows.',
      },
      {
        title: 'A Lottie alternative for UI chrome',
        body: 'Use Lottie for illustrated scenes. Use these SVG icons for the small controls that sit in toolbars and forms.',
      },
    ],
    iconNames: ['cloud-download', 'eye', 'compass', 'printer', 'wifi-01', 'qr-code-01'],
    faqs: [
      {
        question: 'Can I download a static SVG?',
        answer:
          'The product is a React component. The resting pose matches the original Hugeicons SVG, and the motion lives in the component.',
      },
      {
        question: 'Will the icon stay sharp on retina screens?',
        answer:
          'Yes. Inline SVG scales with the size prop and stays crisp at 16px and 96px.',
      },
    ],
    related: [
      { href: '/blog/lottie-vs-animated-svg-icons', label: 'Lottie vs animated SVG icons' },
      { href: '/icons/cloud-download', label: 'Animated cloud download icon' },
      { href: '/motion-icons-react', label: 'Motion icons for React' },
    ],
  },
];

export function landingByPath(path: string) {
  return LANDING_PAGES.find((page) => page.path === path);
}
