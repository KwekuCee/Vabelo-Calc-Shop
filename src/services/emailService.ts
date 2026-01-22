/**
 * Email Service
 * Handles sending emails to customers and admin
 */

export interface OrderEmailData {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  productName: string;
  color: string;
  quantity: number;
  subtotal: number;
  deliveryCost: number;
  total: number;
  deliveryAddress: string;
  city: string;
  state: string;
  paymentOption: 'full' | 'delivery';
}

const ADMIN_EMAIL = 'kwekudankwa@gmail.com'; // Change to your admin email

/**
 * Send order confirmation email to customer
 */
export const sendCustomerOrderEmail = async (data: OrderEmailData): Promise<boolean> => {
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'customer_order',
        to: data.customerEmail,
        data,
      }),
    });

    if (!response.ok) {
      throw new Error(`Email sending failed: ${response.statusText}`);
    }

    console.log('✅ Customer order email sent to:', data.customerEmail);
    return true;
  } catch (error) {
    console.error('❌ Failed to send customer email:', error);
    return false;
  }
};

/**
 * Send order notification email to admin
 */
export const sendAdminOrderEmail = async (data: OrderEmailData): Promise<boolean> => {
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'admin_order',
        to: ADMIN_EMAIL,
        data,
      }),
    });

    if (!response.ok) {
      throw new Error(`Email sending failed: ${response.statusText}`);
    }

    console.log('✅ Admin order email sent to:', ADMIN_EMAIL);
    return true;
  } catch (error) {
    console.error('❌ Failed to send admin email:', error);
    return false;
  }
};

/**
 * Send both customer and admin emails
 */
export const sendOrderEmails = async (data: OrderEmailData): Promise<{ customer: boolean; admin: boolean }> => {
  const [customerResult, adminResult] = await Promise.all([
    sendCustomerOrderEmail(data),
    sendAdminOrderEmail(data),
  ]);

  return {
    customer: customerResult,
    admin: adminResult,
  };
};

export default {
  sendCustomerOrderEmail,
  sendAdminOrderEmail,
  sendOrderEmails,
};
