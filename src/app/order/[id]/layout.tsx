import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata.order;

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
