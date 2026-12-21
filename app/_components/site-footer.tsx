import Link from 'next/link';
import { GITHUB_URL } from '@/lib/site';

const textLink =
  'rounded-sm text-[#141812] no-underline decoration-[#79BD3E] decoration-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7A22]';

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <div
        aria-hidden
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#E5E5E3] to-transparent"
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-sm font-medium text-[#9DA19B]">
          Hand-animated Hugeicons for React.
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            <li>
              <Link href="/blog" className={textLink}>
                Blog
              </Link>
            </li>
            <li>
              <a href="/docs" className={textLink}>
                Docs
              </a>
            </li>
            <li>
              <a href={GITHUB_URL} className={textLink}>
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
