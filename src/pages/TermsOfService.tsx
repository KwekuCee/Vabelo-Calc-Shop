import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const TermsOfService = () => {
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
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">Terms of Service</h1>
            <p className="text-sm text-muted-foreground mb-8">Last updated: January 21, 2026</p>

            <div className="space-y-8 text-muted-foreground">
              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">1. Acceptance of Terms</h2>
                <p>By accessing and using this website (Vabelo), you accept and agree to be bound by the terms of service outlined in this agreement. If you do not agree to abide by the above, please do not use this service.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">2. Use License</h2>
                <p>Permission is granted to temporarily download one copy of the materials (information or software) on Vabelo for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose or for any public display</li>
                  <li>Attempt to decompile or reverse engineer any software on the site</li>
                  <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                  <li>Remove any copyright or other proprietary notations from the materials</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">3. Disclaimer</h2>
                <p>The materials on Vabelo are provided on an "as is" basis. Vabelo makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">4. Limitations</h2>
                <p>In no event shall Vabelo or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Vabelo, even if Vabelo or an authorized representative has been notified orally or in writing of the possibility of such damage.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">5. Accuracy of Materials</h2>
                <p>The materials appearing on Vabelo could include technical, typographical, or photographic errors. Vabelo does not warrant that any of the materials on its website are accurate, complete, or current. Vabelo may make changes to the materials contained on its website at any time without notice.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">6. Links</h2>
                <p>Vabelo has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Vabelo of the site. Use of any such linked website is at the user's own risk.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">7. Modifications</h2>
                <p>Vabelo may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">8. Governing Law</h2>
                <p>These terms and conditions are governed by and construed in accordance with the laws of Ghana, and you irrevocably submit to the exclusive jurisdiction of the courts located in Accra, Ghana.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">9. Product Information</h2>
                <p>All product descriptions, pricing, and availability information on Vabelo are subject to change without notice. We reserve the right to limit quantities and discontinue any product at any time.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">10. Payment Terms</h2>
                <p>Payment can be made in two ways: Full Payment (pay the complete amount including delivery when placing your order) or Payment on Delivery (pay only the product price at checkout, delivery cost settled upon delivery). All orders are processed upon successful submission and confirmation email.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">11. User Accounts</h2>
                <p>If you create an account on our website, you are responsible for maintaining the confidentiality of your account information and password. You agree to accept responsibility for all activities that occur under your account.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">12. Contact Information</h2>
                <p>For any questions regarding these terms of service, please contact us:</p>
                <div className="bg-secondary/30 p-4 rounded-lg space-y-2">
                  <p><strong>Phone:</strong> <a href="tel:0242631446" className="text-accent hover:underline">0242631446</a></p>
                  <p><strong>Phone:</strong> <a href="tel:0256242494" className="text-accent hover:underline">0256242494</a></p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;
