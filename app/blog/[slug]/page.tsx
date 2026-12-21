import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CopySnippet } from '@/app/_components/copy-snippet';
import { JsonLd } from '@/app/_components/json-ld';
import { MarketingShell, TextLink } from '@/app/_components/marketing-shell';
import { RichText } from '@/app/_components/rich-text';
import { BLOG_POSTS, postBySlug } from '@/lib/blog';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';
import { SITE_NAME, SITE_URL } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();

  return (
    <MarketingShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: post.title,
              description: post.description,
              datePublished: post.date,
              dateModified: post.date,
              author: { '@type': 'Person', name: 'enesgules' },
              publisher: { '@type': 'Organization', name: SITE_NAME },
              mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
              image: `${SITE_URL}/og-image.png`,
            },
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: post.title, path: `/blog/${post.slug}` },
            ]),
            ...(post.faqs ? [faqJsonLd(post.faqs)] : []),
          ],
        }}
      />
      <Link
        href="/blog"
        className="inline-flex min-h-10 items-center text-sm font-bold text-[#696D6E] hover:text-[#141812]"
      >
        ← Blog
      </Link>
      <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#79BD3E]">
        {post.date}
      </p>
      <h1 className="mt-3 text-balance text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
        {post.title}
      </h1>
      <p className="mt-4 text-pretty text-base font-medium leading-7 text-[#777C74]">
        {post.description}
      </p>
      <div className="mt-10 grid min-w-0 gap-5">
        {post.blocks.map((block, index) => {
          if (block.type === 'h2') {
            return (
              <h2 key={index} className="mt-4 text-2xl font-bold tracking-[-0.02em]">
                {block.text}
              </h2>
            );
          }
          if (block.type === 'p') {
            return (
              <p key={index} className="min-w-0 text-pretty text-base font-medium leading-7 text-[#3F443C]">
                <RichText text={block.text} />
              </p>
            );
          }
          if (block.type === 'ul') {
            return (
              <ul key={index} className="grid list-disc gap-2 pl-5 text-base font-medium leading-7 text-[#3F443C]">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          }
          if (block.type === 'code') {
            return <CopySnippet key={index} code={block.code} />;
          }
          return (
            <p
              key={index}
              className="rounded-2xl bg-[#F7F7F5] p-4 text-sm font-medium leading-6 text-[#696D6E]"
            >
              {block.text}
            </p>
          );
        })}
      </div>
      {post.faqs ? (
        <section className="mt-10">
          <h2 className="text-2xl font-bold tracking-[-0.02em]">FAQ</h2>
          <dl className="mt-4 grid gap-4">
            {post.faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-bold">{faq.question}</dt>
                <dd className="mt-1 text-sm font-medium leading-6 text-[#696D6E]">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      <p className="mt-10 text-sm font-medium text-[#777C74]">
        Next:{' '}
        <TextLink href="/">browse the gallery</TextLink>
        {' · '}
        <TextLink href="/docs">read the docs</TextLink>
      </p>
    </MarketingShell>
  );
}
