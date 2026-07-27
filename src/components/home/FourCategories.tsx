'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { marketingImages, marketingImageStyle } from '@/lib/data/marketingImages';

const CATEGORIES = [
  {
    title: 'Starter Kits',
    desc: 'Everything you need to begin your leathercraft journey',
    href: '/shop/starter-kits',
  },
  {
    title: 'Precision Tools',
    desc: 'Professional-grade cutting, punching & stitching tools',
    href: '/shop/tools',
  },
  {
    title: 'Workspace',
    desc: 'Build your ultimate leather crafting workstation',
    href: '/shop/workspace',
  },
  {
    title: 'Storage',
    desc: 'Keep your tools organized with premium tool rolls & organizers',
    href: '/shop/storage',
  },
];

export default function FourCategories() {
  return (
    <section className="py-20 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-brass-gold text-sm font-medium tracking-[0.2em] uppercase mb-2">Explore</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-forge-black">
            Find Your <span className="text-saddle-brown">Crafting Path</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, i) => {
            const image = marketingImages.home.categories[i];
            return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={cat.href} className="group block">
                <div className="relative h-72 overflow-hidden rounded-xl bg-dark-brown card-hover">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="marketing-image object-cover transition-transform duration-700 group-hover:scale-105"
                    style={marketingImageStyle(image)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/95 via-dark-brown/25 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-serif text-xl font-bold text-cream mb-2">{cat.title}</h3>
                    <p className="text-cream/70 text-sm mb-3">{cat.desc}</p>
                    <span className="inline-flex items-center gap-1 text-brass-gold text-sm font-medium group-hover:gap-2 transition-all">
                      Shop Now
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>

                  {/* Hover border */}
                  <div className="absolute inset-0 border-2 border-brass-gold/0 group-hover:border-brass-gold/50 rounded-xl transition-all duration-300" />
                </div>
              </Link>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
