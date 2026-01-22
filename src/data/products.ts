import calculatorBlack from '@/assets/calculator-black.png';
import calculatorAsh from '@/assets/calculator-ash.png';
import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'fx991spx',
    name: 'Casio fx-991SPX Iberia CLASSWIZ',
    model: 'fx-991SPX',
    category: 'Advanced Scientific',
    targetAudience: 'Higher Education & Technical Fields',
    description: 'Premium scientific calculator with high-resolution graphical menu, advanced matrix operations, and statistical analysis. Perfect for engineering, physics, and advanced mathematics.',
    prices: {
      black: 140,
      ash: null,
    },
    color: 'Black',
    images: {
      black: calculatorBlack,
      ash: null,
    },
    specifications: {
      display: 'High-resolution LCD screen with graphical menu and icons',
      functions: '679 functions including advanced matrix and statistical operations',
      modes: [
        'Basic Calculations',
        'Matrix Mode (4x4 matrices)',
        'Statistics & Regression Analysis',
        'Integral & Differential Calculations',
        'Complex Number Calculations',
        'Equation Solver',
        'Table Generation (f(x) tables)',
        'Distribution Calculations',
        'Verification (Verify mode)',
      ],
      memory: '9 variable memory + Answer memory',
      powerSource: 'Battery powered',
      batteryLife: 'Approximately 2 years',
      displayLines: '1 display line with up to 192 dot LCD',
      displayCharacters: 'Up to 16 digits',
      dimensions: '165 x 77 x 11.1 mm',
      weight: '100g (without battery)',
      idealFor: [
        'Engineering calculations',
        'Physics problems',
        'Higher mathematics',
        'Statistical analysis',
        'Matrix algebra',
        'University-level coursework',
      ],
    },
    features: [
      '679 Advanced Functions',
      'High-Resolution Graphical Menu',
      'Matrix Operations (4x4)',
      'Statistical & Regression Analysis',
      'Integral & Differential Calculations',
      'Complex Number Support',
      'Built-in Equation Solver',
      'f(x) Table Generation',
      'Distribution Calculations',
      'Verify Mode for Double-Checking',
      'Natural Textbook Display',
      'Durable Construction',
    ],
  },
  {
    id: 'fx85gtplus',
    name: 'Casio fx-85GT PLUS',
    model: 'fx-85GT PLUS',
    category: 'Standard Scientific',
    targetAudience: 'Secondary School & Entry-Level Studies',
    description: 'Dual-powered scientific calculator with natural textbook display format. Ideal for secondary school mathematics, ideal for simplifying complex expressions with fractions and square roots.',
    prices: {
      black: null,
      ash: 110,
    },
    color: 'Silver/Ash',
    images: {
      black: null,
      ash: calculatorAsh,
    },
    specifications: {
      display: 'Natural Textbook Display (Math Display) - shows expressions in standard mathematical notation',
      functions: '401 functions for essential scientific calculations',
      modes: [
        'Basic Arithmetic',
        'Fraction Calculations',
        'Decimal to Fraction Conversion',
        'Percentage Calculations',
        'Trigonometric Functions (sin, cos, tan)',
        'Inverse Trigonometric Functions',
        'Hyperbolic Functions',
        'Logarithmic & Exponential Functions',
        'Statistical Calculations',
        'Standard Deviation',
        'Mean & Sum Calculations',
      ],
      memory: '6 independent memories (A-F) + Answer memory',
      powerSource: 'Dual power (Solar + AAA Battery)',
      batteryLife: 'Approximately 2-3 years',
      displayLines: 'Natural multi-line display',
      displayCharacters: 'Shows fractions and square roots in natural format',
      dimensions: '162 x 80 x 11.2 mm',
      weight: '100g (without battery)',
      idealFor: [
        'Secondary school mathematics',
        'Basic trigonometry',
        'Fraction simplification',
        'Statistical analysis basics',
        'General scientific calculations',
        'GCSE/A-Level entry-level studies',
      ],
    },
    features: [
      '401 Functions',
      'Dual Power (Solar + Battery)',
      'Natural Textbook Display Format',
      'Fraction Simplification',
      'Decimal to Fraction Conversion',
      'Trigonometric Functions',
      'Logarithmic & Exponential Operations',
      'Statistical Calculations',
      'Independent Memories (A-F)',
      'Easy-to-Read Display',
      'Durable Design',
      'Lightweight & Portable',
    ],
  },
];

export const getProduct = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};

export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const DELIVERY_COST = 15;
