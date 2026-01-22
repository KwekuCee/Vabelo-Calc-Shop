// @/pages/OrderForm.tsx
import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, CreditCard, Truck, Info, Loader2, Mail, Phone, MessageSquare } from 'lucide-react';
import { getProduct, formatPrice } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';
import { 
  sendOrderConfirmationEmail, 
  sendAdminNotificationEmail,
  sendWhatsAppNotification,
} from '@/integrations/email/client';

const OrderForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProduct(id || '');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    landmark: '',
  });

  const [quantity, setQuantity] = useState(1);
  const [paymentOption, setPaymentOption] = useState<'full' | 'delivery'>('full');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">Product Not Found</h1>
          <Link to="/products">
            <Button variant="accent">Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Get the available price - each product now has only one color
  const productPrice = product.prices.black !== null ? product.prices.black : product.prices.ash || 0;
  const productColor = product.prices.black !== null ? 'black' : 'ash';
  const productImage = product.images[productColor] || '';
  
  const isAccra = formData.city.toLowerCase().includes('accra') || formData.state.toLowerCase().includes('accra');
  const deliveryCost = isAccra ? 15 : 0; // 15 for Accra, variable for other regions
  const subtotal = productPrice * quantity;
  const totalWithDelivery = subtotal + deliveryCost;
  const amountToPay = paymentOption === 'full' ? totalWithDelivery : productPrice;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Validation
  if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.state) {
    toast.error('Please fill in all required fields');
    return;
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    toast.error('Please enter a valid email address');
    return;
  }

  // Validate phone (Ghana format)
  const phoneRegex = /^(\+233|0)[235]\d{8}$/;
  const cleanedPhone = formData.phone.replace(/\s/g, '');
  if (!phoneRegex.test(cleanedPhone)) {
    toast.error('Please enter a valid Ghana phone number (e.g., 0550123456 or +233550123456)');
    return;
  }

  setIsSubmitting(true);

  try {
    const orderId = `VBL${Date.now()}${Math.floor(Math.random() * 1000)}`;
    const orderDate = new Date().toISOString();
    
    // Create order data
    const orderData = {
      id: orderId,
      productId: product.id,
      productName: product.name,
      color: productColor,
      quantity,
      price: productPrice,
      subtotal,
      deliveryCost,
      total: totalWithDelivery,
      amountToPay,
      paymentOption,
      isAccraDelivery: isAccra,
      ...formData,
      phone: cleanedPhone,
      status: 'pending' as const,
      paymentStatus: paymentOption === 'full' ? 'full_paid' : 'deposit_paid' as const,
      createdAt: orderDate,
      orderDate,
    };

    console.log('📦 Order created:', orderData);

    // Store order in localStorage
    const existingOrders = JSON.parse(localStorage.getItem('vabelo_orders') || '[]');
    const updatedOrders = [...existingOrders, orderData];
    localStorage.setItem('vabelo_orders', JSON.stringify(updatedOrders));
    localStorage.setItem(`order_${orderId}`, JSON.stringify(orderData));

    // Send notifications
    toast.info('Sending order notifications...');
    
    // Check if EmailJS is configured BEFORE trying to send
    const isEmailJSConfigured = import.meta.env.VITE_EMAILJS_SERVICE_ID && 
                               import.meta.env.VITE_EMAILJS_TEMPLATE_ID && 
                               import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    
    if (!isEmailJSConfigured) {
      toast.error('Email service not configured. Please contact support directly.');
      console.log('📧 Order Details (EmailJS not configured):', orderData);
      
      // Still open WhatsApp for notification
      toast.info('Opening WhatsApp for delivery instructions...');
      setTimeout(() => {
        sendWhatsAppNotification(orderData);
      }, 500); // Reduced
      
      // Navigate to confirmation
      setTimeout(() => {
        navigate(`/order-confirmation/${orderId}`);
      }, 1000); // Reduced
      return;
    }
    
    // If EmailJS IS configured, send the emails
    // 1. Send order confirmation to customer
    const customerEmailSent = await sendOrderConfirmationEmail(orderData);
    
    // 2. Send notification to admin
    const adminEmailSent = await sendAdminNotificationEmail(orderData);
    
    if (customerEmailSent && adminEmailSent) {
      toast.success('Order placed successfully! Check your email for confirmation.');
    } else if (customerEmailSent || adminEmailSent) {
      toast.warning('One email failed to send. We will contact you via phone.');
    } else {
      toast.error('Email sending failed. Please check your inbox or contact support.');
    }
    
    // 3. Always open WhatsApp for immediate notification
    toast.info('Opening WhatsApp for delivery instructions...');
    setTimeout(() => {
      sendWhatsAppNotification(orderData);
    }, 500); // Reduced

    // Navigate to confirmation
    setTimeout(() => {
      navigate(`/order-confirmation/${orderId}`);
    }, 1000); // Reduced

  } catch (error) {
    console.error('❌ Order submission error:', error);
    toast.error('Failed to place order. Please try again or contact us directly.');
    setIsSubmitting(false);
  }
};


  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link to={`/product/${product.id}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Product
          </Link>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Order Form */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Place Your Order
                </h1>
                <p className="text-muted-foreground">
                  Fill in your details and we'll contact you for payment & delivery
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold">1</div>
                    Personal Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="0550123456 or +233550123456"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        We'll call/WhatsApp this number for delivery
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quantity Selection */}
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold">2</div>
                    Quantity
                  </h2>
                  <div className="flex items-center gap-4">
                    <Label className="text-foreground font-semibold">Number of Calculators:</Label>
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 text-lg hover:bg-secondary transition-colors"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-16 text-center border-0 text-lg font-semibold bg-transparent"
                        min="1"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 text-lg hover:bg-secondary transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold">3</div>
                    Delivery Address
                  </h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address *</Label>
                      <Textarea
                        id="address"
                        name="address"
                        placeholder="Enter your exact street address, house number, etc."
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        rows={3}
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City/Town *</Label>
                        <Input
                          id="city"
                          name="city"
                          placeholder="e.g. Accra, Kumasi, Takoradi"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">Region *</Label>
                        <Input
                          id="state"
                          name="state"
                          placeholder="e.g. Greater Accra, Ashanti, Western"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="landmark">Landmark (Optional but helpful)</Label>
                      <Input
                        id="landmark"
                        name="landmark"
                        placeholder="e.g. Near Ghana Police Station, Opposite Melcom, etc."
                        value={formData.landmark}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Option */}
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold">4</div>
                    Payment Option
                  </h2>
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setPaymentOption('full')}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        paymentOption === 'full'
                          ? 'border-accent bg-accent/5'
                          : 'border-border hover:border-accent/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-foreground flex items-center gap-2">
                            💳 Full Payment
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Pay the full amount now via mobile money or bank transfer
                          </p>
                          <div className="flex items-center gap-2 mt-2 text-sm">
                            <Phone className="w-3 h-3" />
                            <span>We'll call with payment details</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{formatPrice(totalWithDelivery)}</p>
                          <p className="text-xs text-muted-foreground">{isAccra ? 'including 15 GHS delivery' : 'delivery cost TBC'}</p>
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentOption('delivery')}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        paymentOption === 'delivery'
                          ? 'border-accent bg-accent/5'
                          : 'border-border hover:border-accent/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-foreground flex items-center gap-2">
                            🚚 Pay on Delivery
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Pay the full amount when we deliver to your address
                          </p>
                          <div className="flex items-center gap-2 mt-2 text-sm">
                            <Truck className="w-3 h-3" />
                            <span>Cash or mobile money at delivery</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{formatPrice(totalWithDelivery)}</p>
                          <p className="text-xs text-muted-foreground">{isAccra ? 'including 15 GHS delivery' : 'delivery cost TBC'}</p>
                        </div>
                      </div>
                    </button>
                  </div>

                  <div className="mt-4 p-4 bg-secondary/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      💡 <strong>How it works:</strong> After submitting this form, we'll immediately:
                    </p>
                    <ol className="list-decimal pl-5 mt-2 space-y-1 text-sm text-muted-foreground">
                      <li>Send order confirmation to your email</li>
                      <li>Call/WhatsApp you with payment details or delivery confirmation</li>
                      <li>Process your order for 24-hour delivery</li>
                      <li>Our delivery agent will contact you for final arrangements</li>
                    </ol>
                  </div>
                </div>

                {/* Contact Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                  <h3 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Need Help Placing Your Order?
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-blue-700 mb-2">📞 Call Us Directly:</p>
                      <div className="space-y-1">
                        <a href="tel:0242631446" className="block text-lg font-bold text-blue-900 hover:text-blue-700">
                          024 263 1446
                        </a>
                        <a href="tel:0256242494" className="block text-lg font-bold text-blue-900 hover:text-blue-700">
                          025 624 2494
                        </a>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-blue-700 mb-2">💬 WhatsApp Order:</p>
                      <a 
                        href="https://wa.me/233242631446?text=I%20want%20to%20order%20a%20calculator"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Order via WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="accent"
                  size="xl"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 mr-2" />
                      Place Order & Get Payment Details
                    </>
                  )}
                </Button>
                
                <p className="text-center text-sm text-muted-foreground">
                  By placing this order, you agree to our 24-hour delivery terms.
                  No online payment required - we'll contact you with payment instructions.
                </p>
              </form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card rounded-2xl p-6 border border-border">
                <h2 className="font-display text-lg font-semibold text-foreground mb-6">
                  Order Summary
                </h2>

                {/* Product */}
                <div className="flex gap-4 pb-6 border-b border-border">
                  <div className="w-20 h-20 bg-secondary/30 rounded-lg overflow-hidden">
                    <img
                      src={productImage}
                      alt={product.name}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-sm text-muted-foreground capitalize">Color: {productColor}</p>
                    <p className="text-sm text-muted-foreground">Qty: {quantity}</p>
                    <p className="text-sm font-semibold text-primary mt-1">
                      {formatPrice(productPrice)} each
                    </p>
                  </div>
                </div>

                {/* Pricing */}
                <div className="py-6 space-y-3 border-b border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Product Price ({quantity}x)</span>
                    <span className="text-foreground">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Cost</span>
                    <span className="text-foreground">
                      {isAccra ? formatPrice(15) : 'To be determined'}
                    </span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="flex justify-between font-semibold">
                      <span>Total Amount</span>
                      <span className="text-primary">{formatPrice(totalWithDelivery)}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Summary */}
                <div className="py-6 border-b border-border">
                  <h3 className="font-medium text-foreground mb-3">Payment Breakdown</h3>
                  {paymentOption === 'full' ? (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Pay Now (Full Payment):</span>
                        <span className="font-bold text-primary">{formatPrice(totalWithDelivery)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Includes product + {isAccra ? '15 GHS delivery' : 'delivery cost (TBC)'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Pay on Delivery:</span>
                        <span className="font-bold text-primary">{formatPrice(totalWithDelivery)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Full amount paid when product is delivered to you
                      </p>
                    </div>
                  )}
                </div>

                {/* Delivery Info */}
                <div className="pt-4 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Truck className="w-4 h-4 text-accent" />
                    <span>24-hour delivery guaranteed</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>Nationwide delivery</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                    <p className="font-medium mb-1">Delivery Timeline:</p>
                    <ul className="space-y-1">
                      <li>• Orders placed before 3PM: Same-day processing</li>
                      <li>• Orders placed after 3PM: Next-day delivery</li>
                      <li>• Weekend orders: Monday delivery</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderForm;