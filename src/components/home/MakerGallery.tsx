'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { marketingImages, marketingImageStyle } from '@/lib/data/marketingImages';

const INSPIRATION_LABELS = [
  'Wallet construction',
  'Workbench details',
  'Hand-finished leather',
  'Everyday carry',
  'Card holder details',
  'Tool selection',
  'Workshop organization',
  'Precision handwork',
];

export default function MakerGallery() {
  return (
    <section className="py-20 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-brass-gold text-sm font-medium tracking-[0.2em] uppercase mb-2">Community</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-forge-black">
            Maker <span className="text-saddle-brown">Gallery</span>
          </h2>
          <p className="text-warm-gray mt-3 max-w-xl mx-auto">
            Leathercraft details, workspaces, and finished pieces selected to inspire your next project.
          </p>
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {marketingImages.home.gallery.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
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
              <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/85 via-transparent to-transparent">
                <div className="absolute bottom-4 left-4">
                  <p className="text-sm font-medium text-cream">{INSPIRATION_LABELS[i]}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link href="/community" className="btn-brass px-8 py-3 rounded-lg text-sm inline-block">
            Explore Maker Inspiration
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
