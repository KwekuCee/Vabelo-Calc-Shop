import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="bg-card rounded-2xl p-8 border border-border">
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">Privacy Policy</h1>
            <p className="text-sm text-muted-foreground mb-8">Last updated: January 21, 2026</p>

            <div className="space-y-8 text-muted-foreground">
              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">1. Introduction</h2>
                <p>Vabelo ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">2. Information We Collect</h2>
                <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Personal Data:</strong> Name, email address, phone number, delivery address, and order preferences</li>
                  <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, browser type, operating system, referral source, pages visited, and the time and date of your visit</li>
                  <li><strong>Order Data:</strong> Information related to your orders including product selection, delivery address, and payment method preferences</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">3. Use of Your Information</h2>
                <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Process your transactions and send related information</li>
                  <li>Email regarding your order status and delivery updates</li>
                  <li>Fulfill and manage purchases, orders, payments, and other transactions related to the Site</li>
                  <li>Generate a personal profile about you to make future visits to the Site easier</li>
                  <li>Increase the efficiency and operation of the Site</li>
                  <li>Deliver targeted advertising, coupons, newsletters, and promotional offers based on your interests</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">4. Disclosure of Your Information</h2>
                <p>We may share your information in the following situations:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>By Law or to Protect Rights:</strong> If we believe the release of information is necessary to comply with the law</li>
                  <li><strong>Third-Party Service Providers:</strong> We may share your information with parties who provide services for our Site, including payment processors, delivery partners, and customer support services</li>
                  <li><strong>Business Transfers:</strong> Your information may be transferred as part of our business assets if we merge, are acquired, or go bankrupt</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">5. Security of Your Information</h2>
                <p>We use administrative, technical, and physical security measures to protect your personal information. However, no method of transmission over the Internet or method of electronic storage is 100% secure. We cannot guarantee its absolute security.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">6. Contact Us Regarding Your Information</h2>
                <p>If you have questions or comments about this Privacy Policy, please contact us at:</p>
                <div className="bg-secondary/30 p-4 rounded-lg space-y-2">
                  <p><strong>Phone:</strong> <a href="tel:0242631446" className="text-accent hover:underline">0242631446</a></p>
                  <p><strong>Phone:</strong> <a href="tel:0256242494" className="text-accent hover:underline">0256242494</a></p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">7. Changes to This Privacy Policy</h2>
                <p>We may update this Privacy Policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal, or regulatory reasons. We will notify you of any changes by updating the "Last updated" date of this Privacy Policy.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">8. Cookies and Tracking Technologies</h2>
                <p>We may use cookies and similar tracking technologies to track activity on our Site and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">9. California Privacy Rights</h2>
                <p>California Civil Code Section 1798.100 et seq., known as the California Consumer Privacy Act (CCPA), grants California residents additional rights regarding their personal information.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">10. GDPR Compliance</h2>
                <p>For users in the European Union, we comply with the General Data Protection Regulation (GDPR). You have the right to access, correct, or delete your personal data.</p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
