import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ShippingInfo = () => {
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
            <h1 className="font-display text-3xl font-bold text-foreground mb-8">Shipping Information</h1>

            <div className="space-y-8 text-muted-foreground">
              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Delivery Areas</h2>
                <p>We deliver scientific calculators to all regions across Ghana. Our network ensures fast and reliable delivery to your doorstep.</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Greater Accra Region - 15 GHS delivery fee</li>
                  <li>Other Regions - Delivery cost to be communicated by our delivery agent</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Delivery Timeline</h2>
                <p>We aim to process and deliver your orders within 24 hours of payment confirmation. However, delivery times may vary depending on:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Payment method used</li>
                  <li>Your location within Ghana</li>
                  <li>Weekend or public holidays</li>
                  <li>Weather conditions</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Shipping Methods</h2>
                <p>We offer two convenient payment options:</p>
                <div className="space-y-3">
                  <div className="bg-secondary/30 p-4 rounded-lg">
                    <h3 className="font-semibold text-foreground mb-2">Full Payment</h3>
                    <p>Pay the complete amount upfront including delivery costs. Accra customers pay a flat 15 GHS delivery fee.</p>
                  </div>
                  <div className="bg-secondary/30 p-4 rounded-lg">
                    <h3 className="font-semibold text-foreground mb-2">Payment on Delivery</h3>
                    <p>Pay for the calculator now and settle the delivery cost when our agent delivers to you. This applies to all regions.</p>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Order Tracking</h2>
                <p>Once your order is confirmed, our delivery team will contact you at the phone number provided to coordinate delivery arrangements. You'll be updated on:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Order confirmation and processing</li>
                  <li>Dispatch notification</li>
                  <li>Estimated delivery time</li>
                  <li>Delivery agent contact</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Contact Us for Delivery</h2>
                <p>For any shipping inquiries or concerns, please contact us:</p>
                <div className="bg-secondary/30 p-4 rounded-lg space-y-2">
                  <p><strong>Phone:</strong> <a href="tel:0242631446" className="text-accent hover:underline">0242631446</a></p>
                  <p><strong>Phone:</strong> <a href="tel:0256242494" className="text-accent hover:underline">0256242494</a></p>
                  <p><strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Delivery Safety</h2>
                <p>All calculators are carefully packaged to ensure they arrive in perfect condition. Our packaging includes:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Protective padding and cushioning</li>
                  <li>Secure packaging to prevent damage</li>
                  <li>Weather-resistant materials</li>
                  <li>Proper handling instructions</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ShippingInfo;
