
import ProductCard from './ProductCard';

const products = [
  {
    id: 1,
    image: 'https://placehold.co/400x280/1a1a2e/22c55e?text=iPhone+15',
    title: 'iPhone 15 Pro Max 256GB',
    description: 'A17 Pro chip, Titanium design, 48MP camera system with 5x optical zoom.',
    category: 'Smartphones',
    price: 1199.99,
    originalPrice: 1299.99,
    discount: 8,
    rating: 4.8,
    reviews: 2453,
    inStock: true,
    stock: 45,
    isNew: true,
  },
  {
    id: 2,
    image: 'https://placehold.co/400x280/1a1a2e/22c55e?text=MacBook',
    title: 'MacBook Pro 14" M3 Pro',
    description: 'Apple M3 Pro chip, 18GB RAM, 512GB SSD, Liquid Retina XDR display.',
    category: 'Laptops',
    price: 1999.00,
    originalPrice: 1999.00,
    discount: 0,
    rating: 4.9,
    reviews: 1287,
    inStock: true,
    stock: 23,
    isNew: true,
  },
  {
    id: 3,
    image: 'https://placehold.co/400x280/1a1a2e/22c55e?text=AirPods',
    title: 'AirPods Pro (2nd Gen)',
    description: 'Active Noise Cancellation, Adaptive Audio, USB-C charging case.',
    category: 'Audio',
    price: 199.99,
    originalPrice: 249.99,
    discount: 20,
    rating: 4.7,
    reviews: 5621,
    inStock: true,
    stock: 156,
    isNew: false,
  },
  {
    id: 4,
    image: 'https://placehold.co/400x280/1a1a2e/22c55e?text=Watch',
    title: 'Apple Watch Ultra 2',
    description: 'Titanium case, precision GPS, 36-hour battery life, dive computer.',
    category: 'Wearables',
    price: 799.00,
    originalPrice: 849.00,
    discount: 6,
    rating: 4.6,
    reviews: 892,
    inStock: true,
    stock: 34,
    isNew: false,
  },
  {
    id: 5,
    image: 'https://placehold.co/400x280/1a1a2e/22c55e?text=iPad',
    title: 'iPad Pro 12.9" M2',
    description: 'M2 chip, Liquid Retina XDR, ProMotion, Face ID, Thunderbolt.',
    category: 'Tablets',
    price: 1099.00,
    originalPrice: 1199.00,
    discount: 8,
    rating: 4.8,
    reviews: 1543,
    inStock: false,
    stock: 0,
    isNew: false,
  },
  {
    id: 6,
    image: 'https://placehold.co/400x280/1a1a2e/22c55e?text=Samsung',
    title: 'Samsung Galaxy S24 Ultra',
    description: 'Snapdragon 8 Gen 3, 200MP camera, S Pen, AI features built-in.',
    category: 'Smartphones',
    price: 1299.99,
    originalPrice: 1399.99,
    discount: 7,
    rating: 4.7,
    reviews: 1876,
    inStock: true,
    stock: 67,
    isNew: true,
  },
];

const buttonColors = [
  "bg-accent",
  "bg-blue-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-orange-500",
  "bg-cyan-500",
];

const ArticleGrid = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          buttonBg={buttonColors[index % buttonColors.length]}
        />
      ))}
    </div>
  );
};

export default ArticleGrid;
