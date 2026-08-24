'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const FAQS = [
  { q: "How do I track my order?", a: "Once your order ships, you'll receive an email with a tracking number. You can also find tracking info in your Account > Orders page. Tracking updates may take 24 hours to appear." },
  { q: "Can I change or cancel my order after placing it?", a: "Orders can be cancelled if requested within 2 hours of placement. Email support@christkoonce.com immediately. If the order has already shipped, you'll need to follow our return process (7-day window)." },
  { q: "What is your return policy?", a: "We offer a 7-day return window from the delivery date. Items must be unused and in original packaging. See our full Return & Refund Policy for details." },
  { q: "Do you ship internationally?", a: "Yes, we ship to Canada, EU/UK, Australia/NZ, and other select destinations. International shipping costs are calculated at checkout. Customs duties are the recipient's responsibility." },
  { q: "How long does shipping take?", a: "Standard shipping takes 3-7 business days within the US. Express (2-3 days) and Overnight (1 day) options are available. International shipping takes 5-21 business days depending on destination." },
  { q: "Do you offer free shipping?", a: "Yes, free Standard shipping is available on all US orders over $150. This applies to the contiguous 48 states." },
  { q: "Are your tools suitable for beginners?", a: "Absolutely! Our Starter Kits are designed specifically for beginners and include everything needed to start. We also have a Learn section with tutorials and guides." },
  { q: "What payment methods do you accept?", a: "Available payment methods are shown on the hosted payment page and depend on the configured payment provider. We do not advertise a method until it is enabled for checkout." },
  { q: "Is my payment information secure?", a: "Card details are entered on the payment provider's hosted page. LeatherForge does not collect or store card numbers or security codes in this storefront." },
  { q: "Do you offer warranties on your tools?", a: "Yes, most steel tools carry a 1-year warranty against manufacturing defects. See our Warranty Policy for product-specific coverage." },
  { q: "How should I care for my leather tools?", a: "Store in a dry environment, wipe steel tools with light oil after use, hone cutting tools on a strop, and condition leather storage products quarterly. See our Warranty Policy for a full care guide." },
  { q: "Can I share my creations on your site?", a: "Yes! Visit our Community page to share your leather projects in the Maker Gallery. We love seeing what our customers create." },
  { q: "Do you offer bulk or wholesale pricing?", a: "For bulk orders or wholesale inquiries, please contact us at support@christkoonce.com with your business details and product requirements." },
  { q: "How do I contact customer support?", a: "Email support@christkoonce.com. Our support team will reply by email." },
  { q: "What if my item arrives damaged?", a: "Contact support@christkoonce.com within 48 hours of delivery with photos. We'll send a prepaid return label and arrange a replacement or full refund at no cost to you." },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="bg-dark-brown text-cream py-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">Frequently Asked Questions</h1>
            <p className="text-cream/60 text-sm mt-2">Find quick answers to common questions</p>
          </motion.div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl p-5 shadow-sm"
            >
              <h3 className="font-serif font-bold text-forge-black mb-2 text-base">{faq.q}</h3>
              <p className="text-sm text-warm-gray leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 bg-dark-brown rounded-2xl p-8 text-center">
          <h2 className="font-serif text-xl font-bold text-cream mb-2">Still have questions?</h2>
          <p className="text-cream/60 text-sm mb-4">Our support team is here to help.</p>
          <Link href="mailto:support@christkoonce.com" className="btn-brass px-8 py-3 rounded-lg text-sm inline-block">Contact Support</Link>
        </div>
      </div>
    </div>
  );
}
