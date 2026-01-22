export interface Product {
  id: string;
  name: string;
  model: string;
  category: string;
  targetAudience: string;
  description: string;
  features: string[];
  color: 'Black' | 'Silver/Ash';
  prices: {
    black: number | null;
    ash: number | null;
  };
  images: {
    black: string | null;
    ash: string | null;
  };
  specifications: {
    display: string;
    functions: string;
    modes: string[];
    memory: string;
    powerSource: string;
    batteryLife: string;
    displayLines: string;
    displayCharacters: string;
    dimensions: string;
    weight: string;
    idealFor: string[];
  };
}

export interface CartItem {
  productId: string;
  color: 'black' | 'ash';
  quantity: number;
  price: number;
}

export interface OrderDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  landmark?: string;
  deliveryCost: number;
  paymentOption: 'full' | 'deposit';
}

export interface Order extends OrderDetails {
  id: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  amountPaid: number;
  status: 'pending' | 'processing' | 'out_for_delivery' | 'delivered';
  paymentStatus: 'pending' | 'partial' | 'completed';
  createdAt: Date;
}
