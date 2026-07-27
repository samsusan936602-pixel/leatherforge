'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Heart, Users, Globe } from 'lucide-react';
import EditorialHero from '@/components/ui/EditorialHero';
import { marketingImages, marketingImageStyle } from '@/lib/data/marketingImages';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <EditorialHero
        eyebrow="Our Story"
        title={<>Craft With Your <span className="text-brass-gold">Hands</span></>}
        description="LeatherForge was born from a passion for handmade craftsmanship. We provide professional tools, kits, and accessories for leather craft enthusiasts."
        image={marketingImages.about.hero}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-bold text-forge-black mb-4">Our Mission</h2>
            <p className="text-warm-gray leading-relaxed mb-4">
              We believe everyone has the potential to create something beautiful with their hands. LeatherForge exists to equip makers — from curious beginners to seasoned artisans — with professional-grade tools and materials that make leather crafting accessible, enjoyable, and rewarding.
            </p>
            <p className="text-warm-gray leading-relaxed">
              Based in Colorado, USA, we carefully curate our selection of cutting tools, punching irons, stitching equipment, edge finishing tools, and starter kits. Every product we offer has been selected to meet the standards of the making community.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-dark-brown shadow-xl">
            <Image
              src={marketingImages.about.mission.src}
              alt={marketingImages.about.mission.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="marketing-image object-cover"
              style={marketingImageStyle(marketingImages.about.mission)}
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { Icon: Heart, title: 'Passion-Driven', desc: 'We are makers ourselves, testing every tool before offering it to you.' },
            { Icon: Users, title: 'Community First', desc: 'We support a growing community of leather crafters through education and inspiration.' },
            { Icon: Globe, title: 'Quality Worldwide', desc: 'Professional-grade tools shipped to makers around the globe.' },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-xl p-6 shadow-sm text-center">
              <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
                <item.Icon className="text-brass-gold" size={24} />
              </div>
              <h3 className="font-serif text-lg font-bold text-forge-black mb-2">{item.title}</h3>
              <p className="text-sm text-warm-gray">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="bg-dark-brown rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-cream mb-4">Join the Maker Movement</h2>
          <p className="text-cream/60 mb-6 max-w-xl mx-auto">Start your leather crafting journey today with professional tools and kits from LeatherForge.</p>
          <a href="/shop" className="btn-brass px-8 py-3 rounded-lg text-sm inline-block">Shop Tools & Kits</a>
        </motion.div>
      </div>
    </div>
  );
}
