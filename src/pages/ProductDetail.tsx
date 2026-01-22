import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, ShoppingCart, Truck, Shield, Clock, BarChart3, Zap, BookOpen } from 'lucide-react';
import { getProduct, formatPrice } from '@/data/products';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProduct(id || '');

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

  // Get available color and price
  const availableColor = product.prices.black !== null ? 'black' : 'ash';
  const currentPrice = product.prices[availableColor];
  const currentImage = product.images[availableColor];

  const handleProceedToOrder = () => {
    navigate(`/order/${product.id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link to="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Product Image */}
            <div className="relative">
              <div className="sticky top-24 bg-secondary/30 rounded-3xl p-12 aspect-square flex items-center justify-center border border-border">
                <img
                  src={currentImage}
                  alt={product.name}
                  className="w-full max-w-md object-contain drop-shadow-xl transition-all duration-500"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              {/* Header */}
              <div>
                <span className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium mb-4">
                  {product.category}
                </span>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {product.name}
                </h1>
                <p className="text-sm text-muted-foreground mb-4">
                  Model: {product.model}
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Target Audience */}
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Best For</p>
                  <p className="text-sm text-muted-foreground">{product.targetAudience}</p>
                </div>
              </div>

              {/* Price */}
              <div className="bg-card rounded-2xl p-6 border border-border">
                <p className="text-sm text-muted-foreground mb-1">Price ({product.color})</p>
                <p className="font-display text-4xl font-bold text-primary mb-2">
                  {formatPrice(currentPrice)}
                </p>
                <p className="text-xs text-muted-foreground">Genuine product with 1-year warranty</p>
              </div>

              {/* Features */}
              <div>
                <p className="font-medium text-foreground mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-accent" />
                  Key Features
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Button
                variant="accent"
                size="xl"
                className="w-full"
                onClick={handleProceedToOrder}
              >
                <ShoppingCart className="w-5 h-5" />
                Proceed to Order
              </Button>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                <div className="text-center">
                  <Truck className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">24h Delivery</p>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Genuine Product</p>
                </div>
                <div className="text-center">
                  <Clock className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">1 Year Warranty</p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Specifications Section */}
          <div className="space-y-8">
            {/* Technical Specs */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-accent" />
                Technical Specifications
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Display</p>
                    <p className="text-foreground">{product.specifications.display}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Functions</p>
                    <p className="text-foreground">{product.specifications.functions}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Memory</p>
                    <p className="text-foreground">{product.specifications.memory}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Power Source</p>
                    <p className="text-foreground">{product.specifications.powerSource}</p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Battery Life</p>
                    <p className="text-foreground">{product.specifications.batteryLife}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Dimensions</p>
                    <p className="text-foreground">{product.specifications.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Weight</p>
                    <p className="text-foreground">{product.specifications.weight}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Display Format</p>
                    <p className="text-foreground">{product.specifications.displayLines}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Operating Modes */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Operating Modes & Functions
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {product.specifications.modes.map((mode, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                    <Check className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-foreground">{mode}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ideal For */}
            <div className="bg-accent/10 border border-accent/20 rounded-2xl p-8">
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Ideal For
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {product.specifications.idealFor.map((use, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                    <span className="text-foreground">{use}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 bg-card border border-border rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">Ready to Get Started?</h3>
              <p className="text-muted-foreground">Order now and get 24-hour delivery across Ghana</p>
            </div>
            <Button
              variant="accent"
              size="xl"
              onClick={handleProceedToOrder}
              className="whitespace-nowrap"
            >
              <ShoppingCart className="w-5 h-5" />
              Order Now - {formatPrice(currentPrice)}
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
