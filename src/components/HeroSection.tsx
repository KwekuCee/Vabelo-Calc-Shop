import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Truck, Shield, Clock, CheckCircle } from 'lucide-react';
import heroBackground from '@/assets/hero-bg.jpg';
import calculatorBlack from '@/assets/calculator-black.png';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-primary/80" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="animate-fade-up">
              <span className="inline-block bg-accent/20 text-accent-foreground backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
                🎓 Trusted by 10,000+ Students
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
                Power Your
                <span className="block text-accent">Academic Success</span>
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80 max-w-xl mx-auto lg:mx-0">
                Get premium scientific calculators delivered to your doorstep within 24 hours. 
                Quality tools for engineering, physics, and mathematics students.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <Link to="/products">
                <Button variant="hero" size="xl" className="w-full sm:w-auto bg-accent hover:bg-accent/90">
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="#features">
                <Button variant="hero-outline" size="xl" className="w-full sm:w-auto">
                  Learn More
                </Button>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Truck className="w-5 h-5 text-accent" />
                <span className="text-sm">24h Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-sm">Genuine Products</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-sm">Pay on Delivery</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center lg:justify-end animate-scale-in">
            <div className="relative">
              {/* Floating Calculator */}
              <img
                src={calculatorBlack}
                alt="Scientific Calculator"
                className="w-80 md:w-96 animate-float drop-shadow-2xl"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-xl p-4 animate-fade-up" style={{ animationDelay: '0.6s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Fast Delivery</p>
                    <p className="text-sm text-muted-foreground">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
