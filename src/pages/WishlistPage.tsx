import { useCart } from '../context/CartContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useCart();

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      {wishlist.length === 0 ? <p>Your wishlist is empty.</p> : (
        <div className="space-y-4">
          {wishlist.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex justify-between items-center py-4">
                <div className='flex items-center gap-4'>
                    <img src={item.image} alt={item.name} className='w-16 h-16 object-cover rounded'/>
                    <span>{item.name}</span>
                </div>
                <Button variant="outline" onClick={() => removeFromWishlist(item.id)}>Remove</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
