import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import { Button } from '@/components/ui/button';
import { useCart } from '../context/CartContext';
import { Rotate3d } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const [isRotating, setIsRotating] = useState(false);
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();

  if (!product) return <div className="p-10">Product not found</div>;

  return (
    <div className="p-10 max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
      <div className='relative'>
          <motion.img 
            animate={{ rotateY: isRotating ? 360 : 0 }}
            transition={{ duration: 2, repeat: isRotating ? Infinity : 0, ease: "linear" }}
            src={product.image} alt={product.name} className="w-full rounded-lg" />
          <Button 
            variant="secondary"
            className="absolute bottom-4 left-4 rounded-full" 
            onClick={() => setIsRotating(!isRotating)}
          >
              <Rotate3d className='mr-2 h-4 w-4'/>
              {isRotating ? 'Stop 360 View' : 'View in 360'}
          </Button>
      </div>
      <div>
        <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
        <p className="text-2xl font-semibold text-indigo-600 mb-4">${product.price}</p>
        <p className="text-gray-600 mb-6">{product.description}</p>
        <div className="flex gap-4">
            <Button className="flex-1 rounded-full" onClick={() => addToCart(product)}>Add to Cart</Button>
            <Button asChild className="flex-1 rounded-full" variant="outline">
                <Link to="/checkout">Buy Now</Link>
            </Button>
        </div>
      </div>
    </div>
  );
};
