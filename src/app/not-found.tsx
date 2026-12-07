import type { Metadata } from 'next';
import { NotFoundExperience } from '@/components/common/not-found-experience';

export const metadata: Metadata = {
  title: '404 — Page or Part Not Found',
  description:
    'The requested page or industrial spare part URL could not be found. Browse verified OEM categories, supported brands, or contact our sourcing desk on OEMeasy.com.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return <NotFoundExperience />;
}
