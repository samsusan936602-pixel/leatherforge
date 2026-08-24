import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata.about;

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
