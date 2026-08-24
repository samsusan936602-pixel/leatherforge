import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata.search;

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}
