import Hero from '@/components/home/Hero';
import FourCategories from '@/components/home/FourCategories';
import BestSellers from '@/components/home/BestSellers';
import ProcessTimeline from '@/components/home/ProcessTimeline';
import MakerGallery from '@/components/home/MakerGallery';
import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata.home;

export default function HomePage() {
  return (
    <>
      <Hero />
      <FourCategories />
      <BestSellers />
      <ProcessTimeline />
      <MakerGallery />
    </>
  );
}
