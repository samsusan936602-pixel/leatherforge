'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { marketingImages, marketingImageStyle } from '@/lib/data/marketingImages';

const STEPS = [
  { num: '01', title: 'Cut', desc: 'Precision cut your leather with professional knives and mats', image: marketingImages.home.process[0] },
  { num: '02', title: 'Punch', desc: 'Create perfect stitching holes with pricking irons and punches', image: marketingImages.home.process[1] },
  { num: '03', title: 'Stitch', desc: 'Hand-stitch with quality thread, needles, and stitching ponies', image: marketingImages.home.process[2] },
  { num: '04', title: 'Finish', desc: 'Bevel and burnish edges for a polished, professional look', image: marketingImages.home.process[3] },
  { num: '05', title: 'Create', desc: 'Complete your handmade leather masterpiece', image: marketingImages.home.process[4] },
];

export default function ProcessTimeline() {
  return (
    <section className="py-20 bg-dark-brown relative overflow-hidden">
      <div className="absolute inset-0 leather-bg opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-brass-gold text-sm font-medium tracking-[0.2em] uppercase mb-2">The Process</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-cream">
            From <span className="text-brass-gold">Raw Leather</span> to Masterpiece
          </h2>
        </motion.div>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:flex items-start justify-between relative">
          {/* Connecting line */}
          <div className="absolute top-[4.5rem] left-[10%] right-[10%] h-0.5 bg-saddle-brown/30" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute top-[4.5rem] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brass-gold via-leather-tan to-brass-gold origin-left"
          />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex-1 flex flex-col items-center text-center px-4 relative z-10"
            >
              <div className="relative mb-6 h-36 w-full overflow-hidden rounded-xl bg-charcoal ring-1 ring-brass-gold/25">
                <Image
                  src={step.image.src}
                  alt={step.image.alt}
                  fill
                  sizes="20vw"
                  className="marketing-image object-cover transition-transform duration-500 hover:scale-105"
                  style={marketingImageStyle(step.image)}
                />
              </div>
              <span className="text-brass-gold/50 font-mono text-sm mb-1">{step.num}</span>
              <h3 className="font-serif text-xl font-bold text-cream mb-2">{step.title}</h3>
              <p className="text-cream/60 text-sm max-w-[180px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden space-y-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 items-start"
            >
              <div className="relative h-24 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-charcoal">
                <Image
                  src={step.image.src}
                  alt={step.image.alt}
                  fill
                  sizes="112px"
                  className="marketing-image object-cover"
                  style={marketingImageStyle(step.image)}
                />
              </div>
              <div className="flex-1 pt-2">
                <span className="text-brass-gold/50 font-mono text-xs">{step.num}</span>
                <h3 className="font-serif text-lg font-bold text-cream">{step.title}</h3>
                <p className="text-cream/60 text-sm">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
