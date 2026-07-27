'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import EditorialHero from '@/components/ui/EditorialHero';
import { marketingImages, marketingImageStyle } from '@/lib/data/marketingImages';

const INSPIRATION_TITLES = [
  'Handcrafted wallet study',
  'Tools and material palette',
  'Leather texture and detail',
  'Everyday carry inspiration',
  'Card holder construction',
  'Starter workbench layout',
  'Organized leather studio',
  'Pattern cutting workspace',
  'Awl and stitch precision',
  'Wallet assembly details',
  'Traditional hand stitching',
  'Belt-making craftsmanship',
];

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <EditorialHero
        eyebrow="Community"
        title={<>Maker <span className="text-brass-gold">Inspiration</span></>}
        description="Leathercraft details, traditional techniques, and considered workspaces selected to inspire your next project."
        image={marketingImages.community.hero}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {marketingImages.community.inspiration.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative group overflow-hidden rounded-lg break-inside-avoid"
              style={{ aspectRatio: `${image.width} / ${image.height}` }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="marketing-image object-cover transition-transform duration-500 group-hover:scale-105"
                style={marketingImageStyle(image)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/90 via-transparent to-transparent">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-sm font-medium text-cream">{INSPIRATION_TITLES[i]}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
