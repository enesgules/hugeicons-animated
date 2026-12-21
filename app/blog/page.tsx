import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/app/_components/json-ld';
import { MarketingShell } from '@/app/_components/marketing-shell';
import { BLOG_POSTS } from '@/lib/blog';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Blog',
  description:
    'How-tos and comparisons for animated React icons: shadcn installs, Next.js usage, Lottie tradeoffs, and library roundups.',
  path: '/blog',
});

export default function BlogIndexPage() {
  return (
    <MarketingShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Blog',
              name: 'Hugeicons Animated blog',
              url: `${SITE_URL}/blog`,
            },
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
            ]),
          ],
        }}
      />
      <h1 className="text-balance text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
        Blog
      </h1>
      <p className="mt-4 text-pretty text-base font-medium leading-7 text-[#777C74]">
        Practical notes on installing, controlling, and choosing animated icons for React.
      </p>
      <ul className="mt-10 grid gap-4">
        {BLOG_POSTS.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="block rounded-2xl border border-[#E5E5E3] p-4 hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7A22] sm:p-5"
            >
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#9DA19B]">
                {post.date}
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-[-0.02em]">{post.title}</h2>
              <p className="mt-2 text-sm font-medium leading-6 text-[#696D6E]">
                {post.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </MarketingShell>
  );
}
