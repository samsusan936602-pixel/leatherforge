'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import {
  marketingImageStyle,
  type MarketingImage,
} from '@/lib/data/marketingImages';

interface EditorialHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: MarketingImage;
  action?: ReactNode;
  overlayClassName?: string;
}

export default function EditorialHero({
  eyebrow,
  title,
  description,
  image,
  action,
  overlayClassName = 'from-dark-brown/95 via-dark-brown/70 to-dark-brown/30',
}: EditorialHeroProps) {
  return (
    <section className="relative min-h-[440px] overflow-hidden bg-dark-brown text-cream">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className="marketing-image object-cover"
        style={marketingImageStyle(image)}
      />
      <div className={`absolute inset-0 bg-gradient-to-r ${overlayClassName}`} />
      <div className="relative mx-auto flex min-h-[440px] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl"
        >
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brass-gold">
            {eyebrow}
          </p>
          <h1 className="mb-4 font-serif text-4xl font-bold md:text-5xl">{title}</h1>
          <p className="max-w-xl text-lg text-cream/75">{description}</p>
          {action && <div className="mt-7">{action}</div>}
        </motion.div>
      </div>
    </section>
  );
}
