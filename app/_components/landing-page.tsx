import Link from 'next/link';
import { JsonLd } from '@/app/_components/json-ld';
import { MarketingShell, TextLink } from '@/app/_components/marketing-shell';
import { PUBLIC_ICONS } from '@/lib/icon-approval';
import type { LandingPage } from '@/lib/landings';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export function LandingPageView({ page }: { page: LandingPage }) {
  const icons = page.iconNames
    .map((name) => PUBLIC_ICONS.find((icon) => icon.name === name))
    .filter((icon) => icon !== undefined);

  return (
    <MarketingShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: page.h1,
              description: page.description,
              url: `${SITE_URL}${page.path}`,
            },
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: page.h1, path: page.path },
            ]),
            faqJsonLd(page.faqs),
          ],
        }}
      />
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#79BD3E]">
        {page.keyword}
      </p>
      <h1 className="mt-3 text-balance text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
        {page.h1}
      </h1>
      <p className="mt-4 text-pretty text-base font-medium leading-7 text-[#777C74]">
        {page.intro}
      </p>

      <ul className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {icons.map(({ name, Icon }) => (
          <li key={name}>
            <Link
              href={`/icons/${name}`}
              className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl bg-[#F5F5F4] hover:shadow-[0_8px_24px_rgba(20,24,18,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7A22]"
            >
              <Icon size={28} aria-hidden />
              <span className="max-w-full truncate px-2 font-mono text-[10px] text-[#696D6E]">
                {name}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-4">
        {page.points.map((point) => (
          <section key={point.title} className="rounded-2xl bg-[#F7F7F5] p-4 sm:p-5">
            <h2 className="text-lg font-bold">{point.title}</h2>
            <p className="mt-2 text-sm font-medium leading-6 text-[#696D6E]">{point.body}</p>
          </section>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-[-0.02em]">FAQ</h2>
        <dl className="mt-4 grid gap-4">
          {page.faqs.map((faq) => (
            <div key={faq.question}>
              <dt className="font-bold">{faq.question}</dt>
              <dd className="mt-1 text-sm font-medium leading-6 text-[#696D6E]">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-[-0.02em]">Keep reading</h2>
        <ul className="mt-4 grid gap-2 text-sm">
          {page.related.map((item) => (
            <li key={item.href}>
              <TextLink href={item.href}>{item.label}</TextLink>
            </li>
          ))}
          <li>
            <TextLink href="/">Browse the icon gallery</TextLink>
          </li>
        </ul>
      </section>
    </MarketingShell>
  );
}
