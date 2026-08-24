'use client';

import { motion } from 'framer-motion';

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="bg-dark-brown text-cream py-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">Return &amp; Refund Policy</h1>
            <p className="text-cream/60 text-sm mt-2">Last updated: July 2026</p>
          </motion.div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-brass-gold/10 border border-brass-gold/30 rounded-xl p-6 mb-8 text-center">
          <p className="text-forge-black font-medium">
            <span className="text-3xl font-serif font-bold text-saddle-brown">7-Day</span> Return Window
          </p>
          <p className="text-warm-gray text-sm mt-2">All returns must be initiated within 7 calendar days of delivery.</p>
          <p className="text-xs text-warm-gray mt-3">Final sale items and opened starter kits are non-returnable.</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">1. Return Eligibility</h2>
            <p className="text-warm-gray leading-relaxed mb-2">You may return most items within <strong>7 calendar days</strong> of the delivery date, provided:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>The item is unused, unworn, and in its original condition</li>
              <li>All original packaging, accessories, and instruction manuals are included</li>
              <li>The item is not marked as &quot;Final Sale&quot; or &quot;Non-Returnable&quot;</li>
              <li>Starter kits must be unopened and with all components sealed</li>
              <li>You have the original order number or proof of purchase</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2"><strong>Non-Returnable Items:</strong></p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Opened or used starter kits (hygiene reasons)</li>
              <li>Consumable supplies (thread, dye, edge paint, beeswax, cement) once opened</li>
              <li>Custom or personalized items</li>
              <li>Gift cards</li>
              <li>Items damaged through misuse or improper care</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">2. How to Initiate a Return</h2>
            <ol className="list-decimal pl-6 text-warm-gray space-y-2">
              <li><strong>Email</strong> support@christkoonce.com with your order number and &quot;Return Request&quot; in the subject line within 7 days of delivery.</li>
              <li><strong>Include</strong> in the email: the item(s) you wish to return, the reason for return, and photos if the item arrived damaged or defective.</li>
              <li><strong>Receive</strong> a Return Authorization (RA) number and return shipping address within 1-2 business days. Returns without an RA number will not be accepted.</li>
              <li><strong>Package</strong> the item(s) securely in original packaging if possible. Write the RA number clearly on the outside of the package.</li>
              <li><strong>Ship</strong> the package using a trackable shipping method (USPS, UPS, or FedEx). We are not responsible for packages lost in transit without tracking.</li>
              <li><strong>Confirmation:</strong> You will receive an email confirmation when we receive and inspect your return.</li>
            </ol>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">3. Refund Process</h2>
            <p className="text-warm-gray leading-relaxed mb-2">Once we receive and inspect your returned item:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li><strong>Approved returns:</strong> A refund will be processed to the original payment method within 5-7 business days.</li>
              <li><strong>Partial refunds:</strong> Items returned with missing components or damaged packaging may receive a partial refund (up to 50% restocking fee).</li>
              <li><strong>Denied returns:</strong> If the return does not meet eligibility criteria, the item will be shipped back to you at your expense.</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2"><strong>Original shipping charges</strong> are non-refundable unless the return is due to our error (wrong item shipped, defective product).</p>
            <p className="text-warm-gray leading-relaxed mt-2"><strong>Refund timing</strong> depends on your payment processor: Credit card (3-5 business days), PayPal (1-2 business days), Apple/Google Pay (3-5 business days).</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">4. Damaged, Defective, or Wrong Items</h2>
            <p className="text-warm-gray leading-relaxed mb-2">If you receive a damaged, defective, or incorrect item:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Contact us within <strong>48 hours</strong> of delivery at support@christkoonce.com</li>
              <li>Include photos of the damage/defect and the shipping label</li>
              <li>We will provide a prepaid return label at no cost to you</li>
              <li>We will send a replacement or issue a full refund (including original shipping) within 3 business days of receiving the return</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">5. Return Shipping Costs</h2>
            <table className="w-full text-sm border border-warm-gray/20">
              <thead className="bg-cream">
                <tr className="border-b border-warm-gray/20">
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Return Reason</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Shipping Cost</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Restocking Fee</th>
                </tr>
              </thead>
              <tbody className="text-warm-gray">
                <tr className="border-b border-warm-gray/10"><td className="p-3">Our error (wrong/defective item)</td><td className="p-3">We pay (prepaid label)</td><td className="p-3">None</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3">Changed mind / no longer needed</td><td className="p-3">Customer pays</td><td className="p-3">None (within 7 days)</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3">Missing components or damaged packaging</td><td className="p-3">Customer pays</td><td className="p-3">Up to 50%</td></tr>
                <tr><td className="p-3">Return after 7-day window</td><td className="p-3">Not accepted</td><td className="p-3">N/A</td></tr>
              </tbody>
            </table>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">6. Exchanges</h2>
            <p className="text-warm-gray leading-relaxed">We do not offer direct exchanges. To get a different product, size, or variant:</p>
            <ol className="list-decimal pl-6 text-warm-gray space-y-1">
              <li>Return the original item for a full refund (within 7 days)</li>
              <li>Place a new order for the desired product on our website</li>
              <li>The refund and new order are processed independently</li>
            </ol>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">7. Order Cancellation</h2>
            <p className="text-warm-gray leading-relaxed">Orders can be cancelled free of charge if requested before shipping. To cancel:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Email support@christkoonce.com with your order number within 2 hours of placing the order</li>
              <li>If the order has already shipped, it cannot be cancelled — you must follow the return process</li>
              <li>Refunds for cancelled orders are processed within 3-5 business days</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">8. Restocking Fees</h2>
            <p className="text-warm-gray leading-relaxed">There is no restocking fee for returns within the 7-day window that meet all eligibility criteria. Restocking fees of up to 50% may apply to returns with:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Missing or damaged original packaging</li>
              <li>Missing accessories or instruction manuals</li>
              <li>Signs of use or wear</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">9. Contact</h2>
            <p className="text-warm-gray leading-relaxed">LeatherForge is operated by CHRISTKOONCE LLC.<br />Email: support@christkoonce.com<br />Response time: Within 1 business day</p>
          </section>
        </div>
      </div>
    </div>
  );
}
