'use client';

import { motion } from 'framer-motion';

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="bg-dark-brown text-cream py-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">Shipping Policy</h1>
            <p className="text-cream/60 text-sm mt-2">Last updated: July 2026</p>
          </motion.div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">1. Order Processing Time</h2>
            <p className="text-warm-gray leading-relaxed mb-2">Orders are processed Monday through Friday (excluding U.S. federal holidays):</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li><strong>Standard orders:</strong> Processed within 1-2 business days</li>
              <li><strong>Orders placed on weekends/holidays:</strong> Processed on the next business day</li>
              <li><strong>High-volume periods (Black Friday, holidays):</strong> May take up to 3 business days</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2">You will receive a confirmation email with tracking information once your order ships. If you do not receive a shipping confirmation within 3 business days, check your spam folder or contact support@christkoonce.com.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">2. Domestic Shipping (United States)</h2>
            <table className="w-full text-sm border border-warm-gray/20">
              <thead className="bg-cream">
                <tr className="border-b border-warm-gray/20">
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Method</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Estimated Delivery</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Cost</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Carrier</th>
                </tr>
              </thead>
              <tbody className="text-warm-gray">
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Standard</td><td className="p-3">3-7 business days</td><td className="p-3">$12.95 (FREE over $150)</td><td className="p-3">USPS / UPS</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Express</td><td className="p-3">2-3 business days</td><td className="p-3">$24.95</td><td className="p-3">UPS</td></tr>
                <tr><td className="p-3 font-medium">Overnight</td><td className="p-3">1 business day (order by 12pm MST)</td><td className="p-3">$39.95</td><td className="p-3">FedEx</td></tr>
              </tbody>
            </table>
            <p className="text-warm-gray leading-relaxed mt-3"><strong>Free shipping</strong> is automatically applied to orders of $150 or more (Standard shipping only). Free shipping applies to the contiguous 48 states only; additional charges may apply to Alaska, Hawaii, and U.S. territories.</p>
            <p className="text-warm-gray leading-relaxed mt-2"><strong>Shipping to Alaska/Hawaii:</strong> Add $10 surcharge. Delivery may take 5-10 business days.</p>
            <p className="text-warm-gray leading-relaxed mt-2"><strong>Shipping to U.S. Territories (PR, GU, VI):</strong> Add $15 surcharge. Delivery may take 7-14 business days.</p>
            <p className="text-warm-gray leading-relaxed mt-2"><strong>Military Addresses (APO/FPO/DPO):</strong> Standard shipping rates apply. Delivery may take 10-21 business days via USPS.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">3. International Shipping</h2>
            <p className="text-warm-gray leading-relaxed mb-2">We ship to the following international destinations:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li><strong>Canada:</strong> 5-10 business days, calculated at checkout</li>
              <li><strong>EU/UK:</strong> 7-14 business days, calculated at checkout</li>
              <li><strong>Australia/NZ:</strong> 10-21 business days, calculated at checkout</li>
              <li><strong>Other countries:</strong> Contact us for a shipping quote</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2"><strong>Customs, Duties, and Taxes:</strong> International orders may be subject to import duties, taxes, and customs fees imposed by the destination country. These charges are the responsibility of the recipient and are <strong>not included</strong> in the product price or shipping cost. We cannot predict these charges — check with your local customs office for estimates.</p>
            <p className="text-warm-gray leading-relaxed mt-2"><strong>Customs Delays:</strong> International shipments may be delayed by customs inspections. We are not responsible for customs-related delays.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">4. Order Tracking</h2>
            <p className="text-warm-gray leading-relaxed">Once your order ships, you will receive an email with a tracking number and carrier link. You can also find tracking information in your account under Order History. Tracking updates may take 24 hours to appear after shipment.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">5. Shipping Restrictions</h2>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>We do not ship to P.O. boxes for Express or Overnight delivery (physical address required)</li>
              <li>Some products may have shipping restrictions based on destination (e.g., hazmat, battery, size limits)</li>
              <li>We do not ship to countries under U.S. trade embargoes or sanctions</li>
              <li>Items containing flammable materials (e.g., leather dye, contact cement) may have ground-only shipping restrictions</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">6. Lost, Stolen, or Damaged Packages</h2>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>Lost in Transit:</strong> If tracking shows your package was never delivered:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Wait 3 business days after the estimated delivery date (carriers sometimes mark as delivered prematurely)</li>
              <li>Contact the carrier to open a lost package claim</li>
              <li>Contact us at support@christkoonce.com — we will assist with the claim process</li>
              <li>If the carrier confirms loss, we will send a replacement or issue a refund</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2 mb-2"><strong>Stolen After Delivery:</strong> We are not responsible for packages stolen after delivery confirmation. To protect your order:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Provide a secure delivery address</li>
              <li>Use carrier delivery instructions (e.g., &quot;leave at back door&quot;)</li>
              <li>Consider requiring a signature for delivery (additional fee)</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2 mb-2"><strong>Damaged on Arrival:</strong> If your package arrives damaged:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Take photos of the damaged packaging and product before opening</li>
              <li>Contact us within 48 hours at support@christkoonce.com with photos</li>
              <li>Keep all packaging materials for carrier inspection</li>
              <li>We will arrange a replacement or refund at no cost to you</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">7. Address Accuracy</h2>
            <p className="text-warm-gray leading-relaxed">You are responsible for providing an accurate and complete shipping address. If a package is returned to us due to an incorrect or insufficient address, we will contact you to arrange re-shipment. Additional shipping charges will apply for re-shipment. If you notice an address error after placing your order, contact us immediately at support@christkoonce.com — we can update the address if the order has not yet shipped.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">8. Contact</h2>
            <p className="text-warm-gray leading-relaxed">LeatherForge is operated by CHRISTKOONCE LLC.<br />Email: support@christkoonce.com<br />Mailing Address: 5152 N Edgewood Dr Ste 1000, Provo, UT 84604</p>
          </section>
        </div>
      </div>
    </div>
  );
}
