import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../app/slices/cartSlice';
import { toggleWishlist } from '../../app/slices/wishlistSlice';

interface Product {
    id: number;
    name: string;
    price: number;
    mrp: number;
    discount: number;
    rating: number;
    image: string;
}

export const ProductGridSection = ({ title, icon: Icon, products }: { title: string, icon: any, products: Product[] }) => {
    const dispatch = useDispatch();

    return (
    <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 flex items-center"><Icon className='mr-3 text-orange-500'/> {title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {products.map(p => (
                <Card key={p.id} className="hover:shadow-lg transition-shadow duration-300 rounded-lg overflow-hidden border border-gray-100 flex flex-col">
                    <button 
                        onClick={() => dispatch(toggleWishlist(p.id))}
                        className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-white"
                    >
                        <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                    </button>
                    <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
                    <CardContent className="p-4 flex flex-col flex-1">
                        <Link to={`/products/${p.id}`} className="flex-1">
                            <h3 className="font-medium text-gray-800 mb-1">{p.name}</h3>
                        </Link>
                        <div className="flex items-center gap-1 bg-green-700 text-white w-fit px-1.5 py-0.5 rounded text-xs font-bold mb-2">
                             {p.rating} ★
                        </div>
                        <div className='flex items-center gap-2 mb-4'>
                            <p className="text-gray-900 font-bold text-lg">${p.price}</p>
                            <p className="text-gray-500 text-sm line-through">${p.mrp}</p>
                            <p className="text-green-600 text-sm font-semibold">{p.discount}% off</p>
                        </div>
                        <Button 
                            onClick={() => dispatch(addToCart({ id: p.id, name: p.name, price: p.price, image: p.image }))}
                            className="w-full bg-orange-400 hover:bg-orange-500 text-white rounded-none"
                        >
                            Add to Cart
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
);
}
