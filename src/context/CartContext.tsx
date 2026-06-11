import { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'sonner';

type CartItem = { id: number; name: string; price: number; quantity: number };
type WishlistItem = { id: number; name: string; price: number; image: string };

const CartContext = createContext<{ 
  cart: CartItem[]; 
  addToCart: (item: { id: number; name: string; price: number }) => void;
  wishlist: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: number) => void;
} | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

  const addToCart = (item: { id: number; name: string; price: number }) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        toast.success(`Updated ${item.name} quantity`);
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      toast.success(`Added ${item.name} to cart`, {
        action: {
          label: 'View Cart',
          onClick: () => window.location.href = '/cart',
        },
      });
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const addToWishlist = (item: WishlistItem) => {
    setWishlist((prev) => prev.find(i => i.id === item.id) ? prev : [...prev, item]);
  };

  const removeFromWishlist = (id: number) => {
    setWishlist((prev) => prev.filter(i => i.id !== id));
  };

  return <CartContext.Provider value={{ cart, addToCart, wishlist, addToWishlist, removeFromWishlist }}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext)!;
