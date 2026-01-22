import { Truck, CreditCard, Shield, Headphones, Package, Zap } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: '24-Hour Delivery',
    description: 'Get your calculator delivered to your doorstep within 24 hours of placing your order.',
  },
  {
    icon: CreditCard,
    title: 'Secure Payment',
    description: 'Easy and secure payment options. Fast checkout with multiple payment methods.',
  },
  {
    icon: Shield,
    title: 'Genuine Products',
    description: '100% authentic calculators with manufacturer warranty. No fakes, ever.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our support team is always ready to help with any questions or concerns.',
  },
  {
    icon: Package,
    title: 'Secure Packaging',
    description: 'Every calculator is carefully packaged to ensure it arrives in perfect condition.',
  },
  {
    icon: Zap,
    title: 'Easy Checkout',
    description: 'Simple, fast checkout process with multiple payment options.',
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need for a Seamless Shopping Experience
          </h2>
          <p className="text-muted-foreground">
            We've built our service around what students actually need - quality products, 
            fast delivery, and flexible payment options.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
