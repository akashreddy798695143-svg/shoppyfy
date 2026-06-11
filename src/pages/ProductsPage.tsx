import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const ProductsPage = () => {
  const [filter, setFilter] = useState('All');
  const { addToWishlist } = useCart();
  
  const filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Products</h1>
      <div className="flex gap-4 mb-8">
        {categories.map(cat => (
          <Button key={cat} variant={filter === cat ? 'default' : 'outline'} onClick={() => setFilter(cat)} className="rounded-full">
            {cat}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="relative transition-all hover:shadow-lg">
            <Link to={`/products/${product.id}`}>
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-t-lg" />
              <CardHeader>
                <CardTitle className="text-lg">{product.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">${product.price}</p>
              </CardContent>
            </Link>
            <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-white rounded-full" onClick={() => addToWishlist({id: product.id, name: product.name, price: product.price, image: product.image})}>
                <Heart className="h-5 w-5 text-red-500" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
