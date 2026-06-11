import { useCart } from '../context/CartContext';
import { Card, CardContent } from '@/components/ui/card';

export const CartPage = () => {
  const { cart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      {cart.length === 0 ? <p>Your cart is empty.</p> : (
        <div className="space-y-4">
          {cart.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex justify-between items-center py-4">
                <span>{item.name}</span>
                <span>{item.quantity} x ${item.price}</span>
              </CardContent>
            </Card>
          ))}
          <div className="text-xl font-bold pt-4">Total: ${total.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
};
