'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="bg-dark-brown text-cream py-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">Privacy Policy</h1>
            <p className="text-cream/60 text-sm mt-2">Last updated: July 2026</p>
          </motion.div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">1. Introduction</h2>
            <p className="text-warm-gray leading-relaxed">LeatherForge (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is operated by CHRISTKOONCE LLC, a company registered in Utah, USA on August 7, 2026. We are committed to protecting your privacy and complying with the California Consumer Privacy Act (CCPA), the General Data Protection Regulation (GDPR), and the Children&apos;s Online Privacy Protection Act (COPPA). This Privacy Policy explains how we collect, use, share, and safeguard your personal information when you visit christkoonce.com (&quot;the Site&quot;).</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">2. Information We Collect</h2>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>Personal Information:</strong> When you create an account, place an order, or subscribe to our newsletter, we collect:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Name, email address, phone number, shipping/billing address</li>
              <li>Order history and product preferences</li>
              <li>Account credentials (encrypted password hash)</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2 mb-2"><strong>Payment Information:</strong> Credit card details are processed by PCI-DSS compliant payment processors (Stripe, PayPal, Apple Pay, Google Pay, Shop Pay). We <strong>do not</strong> store full card numbers on our servers.</p>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>Automatically Collected Data:</strong></p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>IP address, browser type, device information</li>
              <li>Pages visited, time spent, click patterns</li>
              <li>Referring URLs and geographic region (derived from IP)</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2 mb-2"><strong>Cookie Data:</strong> See our <Link href="/policies/cookie" className="text-brass-gold hover:underline">Cookie Policy</Link> for details.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>To process, fulfill, and ship your orders</li>
              <li>To communicate about orders, returns, and account matters</li>
              <li>To provide customer support and respond to inquiries</li>
              <li>To send marketing emails (only with your explicit opt-in consent)</li>
              <li>To improve our website, products, and services through analytics</li>
              <li>To detect, prevent, and address fraud, security issues, and technical problems</li>
              <li>To comply with legal obligations and protect our rights</li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">4. How We Share Your Information</h2>
            <p className="text-warm-gray leading-relaxed mb-2">We share your information only with the following categories of third parties:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li><strong>Payment Processors:</strong> Stripe, PayPal, Apple Pay, Google Pay, Shop Pay — for processing payments</li>
              <li><strong>Shipping Carriers:</strong> USPS, UPS, FedEx — for fulfilling orders</li>
              <li><strong>Analytics:</strong> Google Analytics — for website usage analytics (anonymized)</li>
              <li><strong>Email Service:</strong> For transactional and marketing emails</li>
              <li><strong>Legal Compliance:</strong> When required by law, court order, or government regulation</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2">We <strong>do not sell</strong> your personal information to any third party.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">5. Data Retention</h2>
            <p className="text-warm-gray leading-relaxed">We retain your personal information for as long as your account is active or as necessary to provide our services. Order data is retained for 7 years for tax and legal compliance. You may request deletion of your account and personal data at any time by contacting support@christkoonce.com. Certain data may be retained if required by law.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">6. Your Privacy Rights</h2>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>California Residents (CCPA):</strong> You have the right to:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Know what personal information we collect and how it is used</li>
              <li>Request deletion of your personal information</li>
              <li>Opt-out of the sale or sharing of your personal information</li>
              <li>Access the specific pieces of personal information we have about you</li>
              <li>Non-discrimination for exercising any of these rights</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2 mb-2"><strong>EU/EEA/UK Residents (GDPR):</strong> You have the right to:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>Access — request a copy of your personal data</li>
              <li>Rectification — request correction of inaccurate data</li>
              <li>Erasure — request deletion of your data (&quot;right to be forgotten&quot;)</li>
              <li>Restriction — request we limit processing of your data</li>
              <li>Data Portability — receive your data in a structured, machine-readable format</li>
              <li>Object — object to processing based on legitimate interests</li>
              <li>Withdraw Consent — withdraw consent for marketing at any time</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2"><strong>Other U.S. States:</strong> Residents of states with applicable privacy laws have similar rights. Contact us to exercise any privacy right.</p>
            <p className="text-warm-gray leading-relaxed mt-2">To exercise any right, email support@christkoonce.com. We will respond within 30 days.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">7. Children&apos;s Online Privacy Protection (COPPA)</h2>
            <p className="text-warm-gray leading-relaxed">Our website is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us immediately at support@christkoonce.com, and we will take steps to delete such information.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">8. Do Not Track Signals</h2>
            <p className="text-warm-gray leading-relaxed">Some browsers offer a &quot;Do Not Track&quot; (DNT) feature. At this time, we do not respond to DNT signals. We use cookies for analytics and site functionality. You can manage cookies through your browser settings or our cookie consent banner. See our <Link href="/policies/cookie" className="text-brass-gold hover:underline">Cookie Policy</Link> for details.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">9. Data Security</h2>
            <p className="text-warm-gray leading-relaxed mb-2">We implement industry-standard security measures to protect your data:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li>SSL/TLS encryption for all data transmissions</li>
              <li>PCI-DSS compliant payment processing (we never store card numbers)</li>
              <li>Regular security audits and vulnerability assessments</li>
              <li>Access controls and employee training on data privacy</li>
              <li>Encrypted password storage using bcrypt hashing</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2">No method of transmission over the internet is 100% secure. We cannot guarantee absolute security but strive to use commercially acceptable means to protect your information.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">10. Third-Party Links</h2>
            <p className="text-warm-gray leading-relaxed">Our website may contain links to third-party websites (e.g., social media, payment processors). We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">11. Policy Updates</h2>
            <p className="text-warm-gray leading-relaxed">We may update this Privacy Policy from time to time. Material changes will be communicated via email or a prominent notice on the Site. The &quot;Last updated&quot; date at the top of this page indicates when the policy was last revised. Continued use of the Site after changes constitutes acceptance of the updated policy.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">12. Contact Us</h2>
            <p className="text-warm-gray leading-relaxed">LeatherForge is operated by CHRISTKOONCE LLC<br />5152 N Edgewood Dr Ste 1000, Provo, UT 84604<br />Email: support@christkoonce.com</p>
          </section>
        </div>
      </div>
    </div>
  );
}
