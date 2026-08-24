'use client';

import { motion } from 'framer-motion';

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="bg-dark-brown text-cream py-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">Cookie Policy</h1>
            <p className="text-cream/60 text-sm mt-2">Last updated: July 2026</p>
          </motion.div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">1. What Are Cookies?</h2>
            <p className="text-warm-gray leading-relaxed">Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work more efficiently and to provide information to site owners. LeatherForge uses cookies to enhance your shopping experience, analyze site traffic, and personalize content.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">2. Types of Cookies We Use</h2>
            <table className="w-full text-sm border border-warm-gray/20">
              <thead className="bg-cream">
                <tr className="border-b border-warm-gray/20">
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Category</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Purpose</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Duration</th>
                  <th className="text-left p-3 font-serif font-bold text-forge-black">Consent</th>
                </tr>
              </thead>
              <tbody className="text-warm-gray">
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Essential</td><td className="p-3">Shopping cart, checkout, account login, security</td><td className="p-3">Session</td><td className="p-3">Required</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Functional</td><td className="p-3">Language preference, recently viewed products</td><td className="p-3">30 days</td><td className="p-3">Optional</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Analytics</td><td className="p-3">Google Analytics — page views, user behavior</td><td className="p-3">2 years</td><td className="p-3">Optional</td></tr>
                <tr className="border-b border-warm-gray/10"><td className="p-3 font-medium">Marketing</td><td className="p-3">Retargeting ads, email tracking, social media pixels</td><td className="p-3">90 days</td><td className="p-3">Optional</td></tr>
                <tr><td className="p-3 font-medium">Third-Party</td><td className="p-3">Payment processors, shipping carriers, social media</td><td className="p-3">Varies</td><td className="p-3">Varies</td></tr>
              </tbody>
            </table>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">3. Managing Cookies</h2>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>Cookie Consent Banner:</strong> When you first visit our site, a cookie consent banner appears. You can choose to accept all cookies or decline non-essential cookies. You can change your preference at any time by clicking the cookie icon in the footer.</p>
            <p className="text-warm-gray leading-relaxed mb-2"><strong>Browser Settings:</strong> You can also manage cookies through your browser settings:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li><strong>Chrome:</strong> Settings &gt; Privacy and security &gt; Cookies</li>
              <li><strong>Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies</li>
              <li><strong>Safari:</strong> Preferences &gt; Privacy &gt; Cookies</li>
              <li><strong>Edge:</strong> Settings &gt; Cookies and site permissions</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2">Disabling essential cookies may affect website functionality (e.g., shopping cart, checkout).</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">4. Third-Party Cookies</h2>
            <p className="text-warm-gray leading-relaxed mb-2">We use the following third-party services that may set cookies:</p>
            <ul className="list-disc pl-6 text-warm-gray space-y-1">
              <li><strong>Google Analytics:</strong> Website analytics (anonymized IP)</li>
              <li><strong>Stripe / PayPal / Apple Pay / Google Pay / Shop Pay:</strong> Payment processing</li>
              <li><strong>Facebook / Instagram / Pinterest:</strong> Social media pixels (marketing)</li>
              <li><strong>USPS / UPS / FedEx:</strong> Shipping tracking</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-2">Each third party has its own privacy and cookie policies. We encourage you to review them.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">5. Do Not Track (DNT)</h2>
            <p className="text-warm-gray leading-relaxed">Some browsers offer a &quot;Do Not Track&quot; feature. Our site does not currently respond to DNT signals. However, you can manage cookies through our consent banner or your browser settings as described above.</p>
          </section>
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold text-forge-black mb-3">6. Cookie Policy Updates</h2>
            <p className="text-warm-gray leading-relaxed">We may update this Cookie Policy as we add new features or change third-party services. Material changes will be communicated via our cookie consent banner.</p>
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
