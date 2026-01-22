import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { formatPrice } from '@/data/products';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  // Get the available price and color
  const availablePrice = product.prices.black || product.prices.ash;
  const availableColor = product.prices.black ? 'black' : 'ash';
  const availableImage = product.prices.black ? product.images.black : product.images.ash;

  return (
    <div className="group bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-500 overflow-hidden border border-border">
      {/* Image Container */}
      <div className="relative h-64 bg-secondary/30 overflow-hidden">
        <img
          src={availableImage}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-500"
        />
        {/* Badge */}
        <div className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
          {product.category}
        </div>
        {/* Target Audience Badge */}
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
          {product.targetAudience}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Model: {product.model}
          </p>
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Key Specs */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-secondary/50 p-2 rounded">
            <p className="text-muted-foreground">Functions</p>
            <p className="font-semibold text-foreground">{product.specifications.functions}</p>
          </div>
          <div className="bg-secondary/50 p-2 rounded">
            <p className="text-muted-foreground">Power</p>
            <p className="font-semibold text-foreground">{product.specifications.powerSource}</p>
          </div>
        </div>

        {/* Features Preview */}
        <div className="flex flex-wrap gap-2">
          {product.features.slice(0, 3).map((feature, index) => (
            <span
              key={index}
              className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">Price ({product.color})</p>
            <p className="font-display text-2xl font-bold text-primary">
              {formatPrice(availablePrice)}
            </p>
          </div>
          <Link to={`/product/${product.id}`}>
            <Button variant="accent" size="default" className="group/btn">
              View Details
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
