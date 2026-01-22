import { ArrowLeft, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What scientific calculators do you offer?",
    answer: "We offer two scientific calculator models: the Casio fx-991SPX Iberia CLASSWIZ (Advanced, Black, 140 GHS) for higher education and technical fields, and the Casio fx-85GT PLUS (Standard, Silver/Ash, 110 GHS) for secondary school students and entry-level studies. Each model is available in its designated color."
  },
  {
    question: "What are the prices?",
    answer: "The Casio fx-991SPX Iberia CLASSWIZ is priced at 140 GHS (Black only), and the Casio fx-85GT PLUS is priced at 110 GHS (Silver/Ash only). Prices are subject to change without notice."
  },
  {
    question: "Do you offer delivery services?",
    answer: "Yes, we offer delivery services within Accra at 15 GHS. For areas outside Accra, please contact us at 0242631446 or 0256242494 for custom delivery quotes. Delivery times vary based on location."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept two payment methods: Full Payment (pay the entire amount upfront) and Pay on Delivery (pay when your order is delivered to you). Both options are available for all orders."
  },
  {
    question: "How long does delivery take?",
    answer: "Delivery typically takes 1-2 business days for orders within Accra. For areas outside Accra, delivery time may vary. We'll provide you with an estimated delivery date when you place your order."
  },
  {
    question: "Can I track my order?",
    answer: "Yes, you can track your order status after placing it. You'll receive updates via email or phone (whichever method you provided). Contact us at 0242631446 or 0256242494 for real-time tracking information."
  },
  {
    question: "What is your return policy?",
    answer: "We have a 14-day return policy from the date of purchase. Products must be unused and in original packaging. Please visit our Returns & Refunds page for detailed information on the return process."
  },
  {
    question: "Do you provide warranties?",
    answer: "Yes, our calculators come with manufacturer warranties. Damage caused by misuse, abuse, or modification is not covered under warranty. Contact us for specific warranty details on your purchased model."
  },
  {
    question: "What if my calculator arrives damaged?",
    answer: "If your calculator arrives damaged, please contact us immediately with photos of the damage at 0242631446 or 0256242494. We'll arrange a replacement or full refund within 7 days."
  },
  {
    question: "Is the fx-991SPX suitable for university exams?",
    answer: "Yes, the Casio fx-991SPX Iberia CLASSWIZ is widely used in universities across Ghana for engineering, physics, and advanced mathematics courses. However, we recommend checking with your specific university or examination board as some institutions may have calculator restrictions for certain exams."
  },
  {
    question: "Can I order multiple calculators?",
    answer: "Absolutely! You can add multiple calculators to your order during checkout. For bulk orders, please contact us for potential discounts at 0242631446 or 0256242494."
  },
  {
    question: "How do I know if my order was successful?",
    answer: "After completing payment, you'll receive a confirmation email and SMS with your order details and reference number. If you don't receive confirmation, please contact us immediately."
  },
  {
    question: "Can I cancel or modify my order?",
    answer: "Orders can be cancelled within 1 hour of placement if not yet processed for delivery. Please contact us immediately at 0242631446 or 0256242494 to request cancellation or modifications."
  },
  {
    question: "Is there a student discount?",
    answer: "We occasionally offer promotions and discounts. Subscribe to our newsletter or contact us for current offers at 0242631446 or 0256242494."
  },
  {
    question: "What if I have questions about the calculator features?",
    answer: "Contact our customer support team at 0242631446 or 0256242494. We can answer questions about calculator functions, features, and usage."
  },
  {
    question: "Do you ship outside Ghana?",
    answer: "Currently, we only deliver within Ghana. International shipping is not available at this time. Please contact us if you have special requirements."
  },
  {
    question: "What areas in Ghana do you deliver to?",
    answer: "We deliver to all areas in Ghana with a fixed rate of 15 GHS for Accra. Other regions may have varying delivery costs. Contact us at 0242631446 or 0256242494 for delivery to your specific location."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="bg-card rounded-2xl p-8 border border-border mb-8">
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h1>
            <p className="text-muted-foreground">Find answers to common questions about our products, pricing, delivery, and ordering process.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-card rounded-lg border border-border overflow-hidden transition-all">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary/50 transition-colors text-left"
                >
                  <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 py-4 bg-secondary/20 border-t border-border text-muted-foreground">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-secondary/20 rounded-2xl p-8 border border-border mt-12">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">Can't Find Your Answer?</h2>
            <p className="text-muted-foreground mb-4">If you have additional questions, please don't hesitate to contact us directly.</p>
            <div className="space-y-2">
              <p><strong>Phone:</strong> <a href="tel:0242631446" className="text-accent hover:underline">0242631446</a></p>
              <p><strong>Phone:</strong> <a href="tel:0256242494" className="text-accent hover:underline">0256242494</a></p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
