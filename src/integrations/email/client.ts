// @/integrations/email/client.ts

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_ADMIN_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID;

export interface OrderDetails {
  id: string;
  productId: string;
  productName: string;
  color: string;
  price: number;
  subtotal: number;
  total: number;
  deliveryCost: number;
  paymentOption: 'full' | 'delivery';
  quantity: number;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  landmark?: string;
  orderDate: string;
}

export interface EmailData {
  to_name: string;
  to_email: string;
  order_id: string;
  product_name: string;
  color: string;
  quantity: number;
  price: string;
  subtotal: string;
  total: string;
  delivery_cost: string;
  payment_option: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string;
  customer_city: string;
  customer_state: string;
  landmark?: string;
  order_date: string;
  delivery_time: string;
  whatsapp_link: string;
  phone_numbers: string;
}

/**
 * Send order confirmation email to customer
 */
export const sendOrderConfirmationEmail = async (order: OrderDetails): Promise<boolean> => {
  try {
    // Check if EmailJS is configured
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.warn('EmailJS not configured, logging order instead');
      console.log('📧 Order Details:', order);
      return true; // Return true to continue flow
    }

    // Format currency
    const formatPrice = (price: number) => `GHS ${price.toFixed(2)}`;

    // Prepare email data
    const emailData: EmailData = {
      to_name: order.fullName,
      to_email: order.email,
      order_id: order.id,
      product_name: order.productName,
      color: order.color,
      quantity: order.quantity,
      price: formatPrice(order.price),
      subtotal: formatPrice(order.subtotal),
      total: formatPrice(order.total),
      delivery_cost: formatPrice(order.deliveryCost),
      payment_option: order.paymentOption === 'full' ? 'Full Payment' : 'Payment on Delivery',
      customer_name: order.fullName,
      customer_email: order.email,
      customer_phone: order.phone,
      customer_address: order.address,
      customer_city: order.city,
      customer_state: order.state,
      landmark: order.landmark || 'Not specified',
      order_date: new Date(order.orderDate).toLocaleDateString('en-GH', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      delivery_time: 'Within 24 hours',
      whatsapp_link: `https://wa.me/233242631446?text=Order%20${order.id}%20-%20${order.productName}%20x${order.quantity}`,
      phone_numbers: '024 263 1446 / 025 624 2494',
    };

    // Send email using EmailJS
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: emailData,
      }),
    });

    if (response.ok) {
      console.log('✅ Order confirmation email sent to:', order.email);
      return true;
    } else {
      console.error('❌ Failed to send email:', await response.text());
      return false;
    }
  } catch (error) {
    console.error('❌ Email sending error:', error);
    return false;
  }
};

/**
 * Send order notification to admin/seller
 */
export const sendAdminNotificationEmail = async (order: OrderDetails): Promise<boolean> => {
  try {
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'mike.vinci77@gmail.com';
    
    if (!EMAILJS_SERVICE_ID || !EMAILJS_PUBLIC_KEY) {
      console.log('📋 New Order Notification (EmailJS not configured):', order);
      return true;
    }

    // Use the declared constant or fallback to customer template
    const templateId = EMAILJS_ADMIN_TEMPLATE_ID || EMAILJS_TEMPLATE_ID;

    const emailData = {
      to_name: 'Vabelo Admin',
      to_email: adminEmail,
      order_id: order.id,
      product_name: order.productName,
      color: order.color,
      quantity: order.quantity,
      price: `GHS ${order.price.toFixed(2)}`,
      subtotal: `GHS ${order.subtotal.toFixed(2)}`,
      total: `GHS ${order.total.toFixed(2)}`,
      customer_name: order.fullName,
      customer_phone: order.phone,
      customer_email: order.email,
      customer_address: `${order.address}, ${order.city}, ${order.state}`,
      landmark: order.landmark || 'Not specified',
      payment_option: order.paymentOption === 'full' ? 'Full Payment' : 'Payment on Delivery',
      order_date: new Date(order.orderDate).toLocaleString('en-GH'),
      urgent: 'YES - 24 HOUR DELIVERY',
      action_required: 'Process for delivery immediately',
      whatsapp_link: `https://wa.me/${order.phone.replace('+', '').replace(/\s/g, '')}`,
      google_maps_link: `https://maps.google.com/?q=${encodeURIComponent(order.address + ', ' + order.city + ', ' + order.state)}`,
    };

    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: templateId,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: emailData,
      }),
    });

    if (response.ok) {
      console.log('✅ Admin notification sent');
      return true;
    } else {
      console.error('❌ Failed to send admin notification:', await response.text());
      return false;
    }
  } catch (error) {
    console.error('❌ Admin email error:', error);
    return false;
  }
};

/**
 * Send WhatsApp notification (fallback)
 */
export const sendWhatsAppNotification = (order: OrderDetails): void => {
  const message = `🛒 *NEW ORDER - Vabelo Calculators*%0A%0A` +
    `*Order ID:* ${order.id}%0A` +
    `*Product:* ${order.productName} (${order.color})%0A` +
    `*Quantity:* ${order.quantity}%0A` +
    `*Customer:* ${order.fullName}%0A` +
    `*Phone:* ${order.phone}%0A` +
    `*Amount:* GHS ${order.total.toFixed(2)}%0A` +
    `*Payment:* ${order.paymentOption === 'full' ? 'Full Payment' : 'Payment on Delivery'}%0A` +
    `*Delivery:* ${order.address}, ${order.city}, ${order.state}%0A` +
    `*Landmark:* ${order.landmark || 'Not specified'}%0A%0A` +
    `*24-HOUR DELIVERY REQUIRED*`;
  
  const whatsappUrl = `https://wa.me/233242631446?text=${message}`;
  
  // Open WhatsApp in new tab
  window.open(whatsappUrl, '_blank');
};

/**
 * Simple email fallback using mailto: links
 */
export const sendEmailFallback = (order: OrderDetails): void => {
  const subject = `Vabelo Order ${order.id} - ${order.productName} x${order.quantity}`;
  const body = `
Order ID: ${order.id}
Product: ${order.productName} (${order.color})
Quantity: ${order.quantity}
Unit Price: GHS ${order.price.toFixed(2)}
Subtotal: GHS ${order.subtotal.toFixed(2)}
Total: GHS ${order.total.toFixed(2)}
Payment Option: ${order.paymentOption === 'full' ? 'Full Payment' : 'Payment on Delivery'}

CUSTOMER DETAILS:
Name: ${order.fullName}
Email: ${order.email}
Phone: ${order.phone}
Address: ${order.address}, ${order.city}, ${order.state}
Landmark: ${order.landmark || 'Not specified'}

DELIVERY:
24-hour delivery required
Delivery Cost: GHS ${order.deliveryCost.toFixed(2)}

ORDER DATE: ${new Date(order.orderDate).toLocaleString('en-GH')}

PLEASE PROCESS IMMEDIATELY FOR DELIVERY
  `;
  
  const mailtoLink = `mailto:mike.vinci77@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoLink;
};

export default {
  sendOrderConfirmationEmail,
  sendAdminNotificationEmail,
  sendWhatsAppNotification,
  sendEmailFallback,
};