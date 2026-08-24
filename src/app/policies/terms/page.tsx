'use client';

import { motion } from 'framer-motion';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="bg-dark-brown text-cream py-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">Terms of Service</h1>
            <p className="text-cream/60 text-sm mt-2">Last updated: July 2026</p>
          </motion.div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">1. Acceptance of Terms</h2>
            <p className="text-warm-gray leading-relaxed">LeatherForge (&quot;the Site&quot;) is operated by CHRISTKOONCE LLC. By accessing and using christkoonce.com, you accept and agree to be bound by these Terms of Service and our <a href="/policies/privacy" className="text-brass-gold hover:underline">Privacy Policy</a>. If you do not agree, please do not use our website. These terms apply to all visitors, users, and customers.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">2. Account Registration</h2>
            <p className="text-warm-gray leading-relaxed mb-2">To access certain features (ordering, order history, saved addresses), you must create an account. You agree to:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain the security of your password and account</li>
              <li>Promptly update any changes to your account information</li>
              <li>Accept responsibility for all activities under your account</li>
              <li>Not share your account credentials with others</li>
              <li>Be at least 18 years old or have parent/guardian permission</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2">We reserve the right to suspend or terminate accounts that violate these terms.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">3. Use of Website</h2>
            <p className="text-warm-gray leading-relaxed mb-2">You agree to use this website only for lawful purposes. You must not:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Use the site in any way that violates applicable federal, state, or international laws</li>
              <li>Attempt to gain unauthorized access to any part of the site, server, or database</li>
              <li>Introduce viruses, malware, or other malicious code</li>
              <li>Scrape, copy, or harvest content without our written permission</li>
              <li>Use automated systems (bots, crawlers) to access the site without authorization</li>
              <li>Impersonate another person or entity</li>
              <li>Interfere with other users&apos; access to the site</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">4. Products and Pricing</h2>
            <p className="text-warm-gray leading-relaxed mb-2">All products are sold as craft supplies and leather working tools. We reserve the right to:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Modify or discontinue any product without notice</li>
              <li>Change prices at any time without prior notice</li>
              <li>Limit quantities per order or per customer</li>
              <li>Refuse or cancel any order at our discretion</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2">Prices displayed on the Site are in U.S. Dollars (USD). We are not responsible for typographical errors in pricing. If an item is incorrectly priced, we may cancel your order and offer to re-place it at the correct price.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">5. Orders and Payment</h2>
            <p className="text-warm-gray leading-relaxed">When you place an order, you agree to provide accurate billing and shipping information. We accept Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, Google Pay, and Shop Pay. Payment must be received before order processing begins. By submitting payment, you authorize us to charge the designated payment method for the total amount of your order, including shipping and applicable taxes.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">6. Product Safety and Warranties</h2>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>CPSC Compliance:</strong> Our crafting tools comply with U.S. Consumer Product Safety Commission (CPSC) regulations.</p>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>Safety Warning:</strong> Leather crafting tools contain sharp edges and points. Misuse may result in serious injury. Always:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Keep tools away from children and pets</li>
              <li>Use appropriate safety equipment (cut-resistant gloves, eye protection)</li>
              <li>Store tools in provided cases or rolls when not in use</li>
              <li>Follow all included instructions and safety guidelines</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2 mb-2"><strong>Warranty Disclaimer:</strong> Products are provided &quot;as is&quot; without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. See our <a href="/policies/warranty" className="text-brass-gold hover:underline">Warranty Policy</a> for product-specific warranty information.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">7. User-Generated Content</h2>
            <p className="text-warm-gray leading-relaxed mb-2">If you submit content to our site (e.g., Maker Gallery, reviews, comments), you grant LeatherForge a non-exclusive, royalty-free, worldwide, perpetual license to use, display, reproduce, and distribute that content. You represent that you own or have the right to submit the content and that it does not violate any third-party rights.</p>
            <p className="text-warm-gray leading-relaxed">We reserve the right to remove any user-generated content that we deem inappropriate, offensive, or in violation of these terms.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">8. Intellectual Property</h2>
            <p className="text-warm-gray leading-relaxed">All content on this website, including text, graphics, logos, images, product designs, and software, is the property of CHRISTKOONCE LLC and is protected by U.S. and international copyright, trademark, and intellectual property laws. You may not reproduce, distribute, or create derivative works without our written consent.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">9. Limitation of Liability</h2>
            <p className="text-warm-gray leading-relaxed mb-2">To the maximum extent permitted by law, CHRISTKOONCE LLC shall not be liable for:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Indirect, incidental, special, or consequential damages</li>
              <li>Injuries or damages resulting from misuse of our tools</li>
              <li>Loss of profits, data, or business opportunities</li>
              <li>Website downtime, errors, or data loss</li>
              <li>Third-party product or service failures</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2">Our total liability for any claim shall not exceed the amount you paid for the product(s) giving rise to the claim.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">10. Indemnification</h2>
            <p className="text-warm-gray leading-relaxed">You agree to indemnify, defend, and hold harmless CHRISTKOONCE LLC, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, costs, and expenses (including attorney fees) arising from your use of the Site, your violation of these Terms, your violation of any third-party rights, or your submission of user-generated content.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">11. Dispute Resolution and Arbitration</h2>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>Binding Arbitration:</strong> Any dispute, claim, or controversy arising from or relating to these Terms, your use of the Site, or any purchase shall be resolved by binding arbitration administered by the American Arbitration Association (AAA) in Utah County, Utah, under its Consumer Arbitration Rules. Judgment on the arbitration award may be entered in any court of competent jurisdiction.</p>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>Class Action Waiver:</strong> You and LeatherForge agree that each party may bring claims against the other only on an individual basis, and not as a plaintiff or class member in any purported class, consolidated, or representative proceeding.</p>
            <p className="text-warm-gray leading-relaxed"><strong>Opt-Out:</strong> You may opt out of arbitration by sending written notice to support@christkoonce.com within 30 days of your first purchase. The notice must include your name, address, and statement of intent to opt out.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">12. Force Majeure</h2>
            <p className="text-warm-gray leading-relaxed">CHRISTKOONCE LLC shall not be liable for any failure or delay in performance due to causes beyond our reasonable control, including but not limited to natural disasters, pandemics, war, terrorism, civil unrest, government actions, labor disputes, power outages, internet or telecommunications failures, or supply chain disruptions.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">13. Governing Law</h2>
            <p className="text-warm-gray leading-relaxed">These terms shall be governed by and construed in accordance with the laws of the State of Utah, USA, without regard to conflict of law principles. Any disputes outside of arbitration shall be resolved in the state or federal courts located in Utah County, Utah.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">14. Modifications to Terms</h2>
            <p className="text-warm-gray leading-relaxed">We reserve the right to modify these Terms at any time. Material changes will be posted on the Site with an updated &quot;Last updated&quot; date. Your continued use of the Site after any changes constitutes acceptance of the modified Terms.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">15. Termination</h2>
            <p className="text-warm-gray leading-relaxed">We may terminate or suspend your account and access to the Site at our sole discretion, without notice, for any reason including violation of these Terms. Upon termination, all licenses and rights granted to you cease immediately. Provisions that by their nature should survive termination (including liability, indemnification, and dispute resolution) shall remain in effect.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">16. Contact</h2>
            <p className="text-warm-gray leading-relaxed">LeatherForge is operated by CHRISTKOONCE LLC<br />5152 N Edgewood Dr Ste 1000, Provo, UT 84604<br />Email: support@christkoonce.com</p>
          </section>
        </div>
      </div>
    </div>
  );
}
