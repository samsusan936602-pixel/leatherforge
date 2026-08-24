'use client';

import { motion } from 'framer-motion';

export default function WarrantyPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="bg-dark-brown text-cream py-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">Warranty Policy</h1>
            <p className="text-cream/60 text-sm mt-2">Last updated: July 2026</p>
          </motion.div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">1. Warranty Overview</h2>
            <p className="text-warm-gray leading-relaxed">LeatherForge, operated by CHRISTKOONCE LLC, stands behind the quality of our products. We offer the following warranty coverage on our tools and products, in addition to our <a href="/policies/returns" className="text-brass-gold hover:underline">7-day return policy</a>.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">2. Warranty Coverage by Product Type</h2>
            <table className="w-full text-sm border border-warm-gray/20">
              <thead className="bg-cream">
                <tr className="border-b border-warm-gray/20">
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Product Type</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Warranty Period</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Coverage</th>
                </tr>
              </thead>
              <tbody className="text-warm-gray">
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Steel Tools (knives, punches, irons)</td><td className="p-3">1 year</td><td className="p-3">Manufacturing defects, blade breakage</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Hardwood Tools (stitching pony, slickers)</td><td className="p-3">90 days</td><td className="p-3">Cracking, joint failure</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Storage (tool rolls, organizers)</td><td className="p-3">90 days</td><td className="p-3">Stitching failure, hardware breakage</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Kits</td><td className="p-3">30 days</td><td className="p-3">Missing components, defective materials</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Consumables (thread, dye, wax)</td><td className="p-3">N/A</td><td className="p-3">No warranty — use-by-date only</td></tr>
                <tr><td className="p-3 font-medium">Electronics (lamps, microscopes)</td><td className="p-3">1 year</td><td className="p-3">Manufacturer warranty</td></tr>
              </tbody>
            </table>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">3. What Is Covered</h2>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Manufacturing defects in materials and workmanship</li>
              <li>Blade or tip breakage under normal use</li>
              <li>Hardware failure (snaps, buckles, clasps)</li>
              <li>Stitching or seam failure on storage products</li>
              <li>Missing components in sealed kits</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">4. What Is NOT Covered</h2>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Normal wear and tear (edge dulling, surface scratches, patina)</li>
              <li>Damage from misuse, abuse, or improper maintenance</li>
              <li>Damage from dropping, bending, or using tools for unintended purposes</li>
              <li>Rust or corrosion from improper storage (store in dry environment)</li>
              <li>Modifications or alterations made by the customer</li>
              <li>Products purchased from unauthorized resellers</li>
              <li>Consumable items (thread, dye, wax, edge paint) after opening</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">5. How to File a Warranty Claim</h2>
            <ol className="list-decimal pl-6 text-warm-gray space-y-2">
              <li>Email support@christkoonce.com with your order number and &quot;Warranty Claim&quot; in the subject</li>
              <li>Include photos of the defect and the product</li>
              <li>Describe how the defect occurred and when it was discovered</li>
              <li>We will review your claim within 3 business days</li>
              <li>If approved, we will send a prepaid return label for the defective item</li>
              <li>Upon inspection, we will repair, replace, or refund at our discretion</li>
            </ol>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">6. Tool Care Guide</h2>
            <p className="text-warm-gray leading-relaxed mb-2">To maximize the lifespan of your tools and maintain warranty validity:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li><strong>Cutting tools:</strong> Hone regularly on a leather strop; store in provided sheaths</li>
              <li><strong>Punching tools:</strong> Use on cutting mats only, never on hard surfaces; clean after use</li>
              <li><strong>Hardwood tools:</strong> Keep dry; oil periodically with food-grade mineral oil</li>
              <li><strong>Storage products:</strong> Condition leather rolls quarterly with leather conditioner</li>
              <li><strong>Steel tools:</strong> Wipe with light oil after use to prevent rust; store in dry environment</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">7. Contact</h2>
            <p className="text-warm-gray leading-relaxed">LeatherForge is operated by CHRISTKOONCE LLC.<br />Email: support@christkoonce.com</p>
          </section>
        </div>
      </div>
    </div>
  );
}
