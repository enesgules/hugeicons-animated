import { LandingPageView } from '@/app/_components/landing-page';
import { landingByPath } from '@/lib/landings';
import { pageMetadata } from '@/lib/seo';

const page = landingByPath('/free-animated-react-icons')!;

export const metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
});

export default function Page() {
  return <LandingPageView page={page} />;
}
