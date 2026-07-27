'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import EditorialHero from '@/components/ui/EditorialHero';
import { marketingImages, marketingImageStyle } from '@/lib/data/marketingImages';

const ARTICLES = [
  { slug: 'leather-craft-for-beginners', title: 'Leather Craft For Beginners: Complete Guide', excerpt: 'Everything you need to know to start your leather crafting journey.', level: 'Beginner', readTime: 10 },
  { slug: 'best-leather-tools-to-start', title: 'Best Leather Tools To Start With', excerpt: 'A comprehensive guide to essential leather crafting tools for beginners.', level: 'Beginner', readTime: 8 },
  { slug: 'how-to-make-a-leather-wallet', title: 'How To Make A Leather Wallet', excerpt: 'Step-by-step tutorial to craft your first leather wallet from scratch.', level: 'Beginner', readTime: 15 },
  { slug: 'best-leather-punch-tools', title: 'Best Leather Punch Tools Reviewed', excerpt: 'Compare diamond pricking irons, round punches, and rotary punches.', level: 'Advanced', readTime: 12 },
  { slug: 'leather-edge-finishing-guide', title: 'Leather Edge Finishing Guide', excerpt: 'Master the art of beveling, burnishing, and painting leather edges.', level: 'Advanced', readTime: 14 },
  { slug: 'setup-leather-workshop', title: 'How To Setup A Leather Workshop', excerpt: 'Build the ultimate leather crafting workspace on any budget.', level: 'Intermediate', readTime: 11 },
];

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <EditorialHero
        eyebrow="Learn"
        title={<>Master Your <span className="text-brass-gold">Craft</span></>}
        description="Guides, tutorials, and projects for leather crafters of all levels."
        image={marketingImages.learn.hero}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((article, i) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/learn/${article.slug}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm card-hover">
                <div className="relative aspect-video overflow-hidden bg-cream">
                  <Image
                    src={marketingImages.learn.articles[i].src}
                    alt={marketingImages.learn.articles[i].alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="marketing-image object-cover transition-transform duration-500 group-hover:scale-105"
                    style={marketingImageStyle(marketingImages.learn.articles[i])}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-medium ${article.level === 'Beginner' ? 'text-green-600' : article.level === 'Intermediate' ? 'text-brass-gold' : 'text-saddle-brown'}`}>
                      {article.level}
                    </span>
                    <span className="text-xs text-warm-gray">•</span>
                    <span className="text-xs text-warm-gray">{article.readTime} min read</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-forge-black mb-2 group-hover:text-saddle-brown transition-colors">{article.title}</h3>
                  <p className="text-sm text-warm-gray line-clamp-2">{article.excerpt}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
