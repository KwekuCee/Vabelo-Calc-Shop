import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ReturnsRefunds = () => {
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
            <h1 className="font-display text-3xl font-bold text-foreground mb-8">Returns & Refunds Policy</h1>

            <div className="space-y-8 text-muted-foreground">
              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Return Eligibility</h2>
                <p>We want you to be completely satisfied with your purchase. We accept returns within 14 days of delivery for the following reasons:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Product arrived damaged or defective</li>
                  <li>Wrong product received</li>
                  <li>Product does not match description</li>
                  <li>Changed mind (unused condition with packaging)</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Return Process</h2>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Contact us within 14 days of delivery with your order ID and reason for return</li>
                  <li>Our team will provide return instructions and a return address</li>
                  <li>Ship the item back to us in its original packaging</li>
                  <li>We will inspect the item upon receipt</li>
                  <li>Once approved, a refund will be processed</li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Refund Timeline</h2>
                <p>Refunds are processed as follows:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Inspection: 2-3 business days after receipt</li>
                  <li>Approval: 1 business day</li>
                  <li>Refund Processing: 5-10 business days to your original payment method</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Refund Deductions</h2>
                <p>The following may be deducted from refunds:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Return shipping costs (unless item was defective)</li>
                  <li>Restocking fee: 10% for non-defective items</li>
                  <li>Delivery charges (cannot be refunded)</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Warranty</h2>
                <p>All Casio calculators come with a 1-year manufacturer's warranty covering:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Manufacturing defects</li>
                  <li>Hardware malfunction</li>
                  <li>Display issues</li>
                </ul>
                <p className="pt-2">Warranty does not cover: accidental damage, normal wear and tear, water damage, or user error.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Damaged on Delivery</h2>
                <p>If your calculator arrives damaged:</p>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Do not accept the delivery</li>
                  <li>Contact us immediately with photos of the damage</li>
                  <li>We will arrange a replacement or full refund</li>
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Return Shipping Address</h2>
                <p>Returns must be shipped to the address provided by our team after return approval. Please note that your return address will be provided upon contacting us.</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Contact Us</h2>
                <p>For returns or refund inquiries:</p>
                <div className="bg-secondary/30 p-4 rounded-lg space-y-2">
                  <p><strong>Phone:</strong> <a href="tel:0242631446" className="text-accent hover:underline">0242631446</a></p>
                  <p><strong>Phone:</strong> <a href="tel:0256242494" className="text-accent hover:underline">0256242494</a></p>
                  <p><strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM</p>
                </div>
              </section>

              <section className="space-y-4 bg-secondary/10 p-4 rounded-lg border border-border">
                <h2 className="font-display text-lg font-semibold text-foreground">Note</h2>
                <p>We are committed to customer satisfaction. If you have any issues with your purchase, please reach out to us immediately. We'll work with you to find a suitable solution.</p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ReturnsRefunds;
