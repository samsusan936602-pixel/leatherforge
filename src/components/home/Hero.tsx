'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { marketingImages, marketingImageStyle } from '@/lib/data/marketingImages';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-dark-brown">
      <Image
        src={marketingImages.home.hero.src}
        alt={marketingImages.home.hero.alt}
        fill
        priority
        sizes="100vw"
        className="marketing-image object-cover"
        style={marketingImageStyle(marketingImages.home.hero)}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/95 via-dark-brown/70 to-dark-brown/20" />

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-brass-gold/30 rounded-full"
          style={{
            left: `${(i * 8.3) % 100}%`,
            top: `${(i * 13.7) % 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 3 + i * 0.3,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-brass-gold text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-4"
        >
          Tools For Makers
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-6"
        >
          Create Handmade
          <br />
          <span className="text-gradient-gold">Leather Goods</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-10 max-w-2xl text-lg text-cream/75 md:text-xl"
        >
          Professional Tools, Kits & Accessories
          <br />
          For Leather Craft Enthusiasts
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/shop"
            className="btn-brass px-10 py-4 rounded-lg text-base inline-flex items-center justify-center gap-2"
          >
            Start Crafting
            <ChevronDown className="rotate-[-90deg]" size={20} />
          </Link>
          <Link
            href="/learn"
            className="btn-outline px-10 py-4 rounded-lg text-base inline-flex items-center justify-center"
          >
            Learn More
          </Link>
        </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-cream/50 text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="text-cream/50" size={20} />
        </motion.div>
      </motion.div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-brown to-transparent" />
    </section>
  );
}
