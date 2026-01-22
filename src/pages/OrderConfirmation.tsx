import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Clock, Phone, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Update the component in OrderConfirmation.tsx
const OrderConfirmation = () => {
  const { orderId } = useParams<{ orderId: string }>();

  // Get order details from localStorage
  const [order, setOrder] = useState<any>(null);
  
  useEffect(() => {
    if (orderId) {
      const orderData = localStorage.getItem(`order_${orderId}`);
      if (orderData) {
        setOrder(JSON.parse(orderData));
      }
    }
  }, [orderId]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Success Icon */}
            <div className="text-center mb-8">
              <div className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-success" />
              </div>
              
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Order Received!
              </h1>
              <p className="text-lg text-muted-foreground mb-4">
                Thank you for your order with Vabelo
              </p>
              <p className="text-sm text-muted-foreground">
                Order ID: <span className="font-mono font-medium text-foreground">{orderId}</span>
              </p>
            </div>

            {/* Next Steps */}
            <div className="bg-card rounded-2xl p-8 border border-border mb-8">
              <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                What happens next?
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-success flex items-center justify-center shrink-0">
                    <div className="text-white font-bold">1</div>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Check Your Email</p>
                    <p className="text-sm text-muted-foreground">
                      We've sent order confirmation to {order?.email || 'your email'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
                    <div className="text-white font-bold">2</div>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Expect Our Call</p>
                    <p className="text-sm text-muted-foreground">
                      We'll call you on {order?.phone || 'your number'} within 30 minutes 
                      with payment details
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center shrink-0">
                    <div className="text-white font-bold">3</div>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Payment & Processing</p>
                    <p className="text-sm text-muted-foreground">
                      Make payment via mobile money as instructed. We'll process immediately.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shrink-0">
                    <div className="text-white font-bold">4</div>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">24-Hour Delivery</p>
                    <p className="text-sm text-muted-foreground">
                      Your order will be delivered within 24 hours of payment confirmation
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-secondary/30 rounded-2xl p-6 mb-8">
              <h3 className="font-medium text-foreground mb-4">Need immediate assistance?</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <a 
                  href="tel:0242631446"
                  className="flex items-center justify-center gap-2 p-3 bg-white rounded-lg border hover:shadow-sm transition-shadow"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  <div>
                    <p className="font-medium">Call Support</p>
                    <p className="text-sm text-muted-foreground">024 263 1446</p>
                  </div>
                </a>
                
                <a 
                  href="https://wa.me/233242631446"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 p-3 bg-white rounded-lg border hover:shadow-sm transition-shadow"
                >
                  <MessageSquare className="w-4 h-4 text-green-500" />
                  <div>
                    <p className="font-medium">WhatsApp</p>
                    <p className="text-sm text-muted-foreground">Chat instantly</p>
                  </div>
                </a>
              </div>
              
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Please mention your Order ID: <span className="font-mono font-medium text-foreground">{orderId}</span>
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/" className="flex-1">
                <Button variant="outline" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
              
              <a 
                href={`mailto:essilfiem3@gmail.com?subject=Order%20${orderId}&body=Order%20ID:%20${orderId}%0A%0AI%20need%20help%20with%20my%20order.`}
                className="flex-1"
              >
                <Button variant="accent" className="w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Support
                </Button>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderConfirmation;
