import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata.returns;

export default function ReturnsPolicyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
