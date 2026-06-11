import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, Heart, Mic, ChevronDown } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { products } from '../../data/products';

export const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isListening, setIsListening] = useState(false);
  const categories = Array.from(new Set(products.map(p => p.category)));

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchTerm(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      if (isListening) {
        recognition.start();
      } else {
        recognition.stop();
      }
    }
  }, [isListening]);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-gray-900 tracking-tighter">
            ShopSphere
          </Link>
          
          <div className="hidden md:flex ml-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="font-semibold text-gray-700">
                  Categories <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {categories.map(cat => (
                    <DropdownMenuItem key={cat} asChild>
                        <Link to={`/products?category=${cat}`}>{cat}</Link>
                    </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          <div className="hidden md:flex flex-1 mx-8">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
              <Input 
                type="search" 
                placeholder="Search products..." 
                className="pl-9 pr-9 w-full rounded-full border-gray-200 focus:ring-2 focus:ring-indigo-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button 
                variant="ghost" 
                size="icon" 
                className={`absolute right-1 top-1 h-7 w-7 rounded-full ${isListening ? 'text-red-500 animate-pulse' : 'text-gray-400'}`}
                onClick={() => setIsListening(!isListening)}
              >
                  <Mic className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" asChild><Link to="/wishlist"><Heart className="h-5 w-5" /></Link></Button>
            <Button variant="ghost" size="icon" asChild><Link to="/cart"><ShoppingCart className="h-5 w-5" /></Link></Button>
            <Button variant="ghost" size="icon" asChild><Link to="/login"><User className="h-5 w-5" /></Link></Button>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden"><Menu /></Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetTitle>Menu</SheetTitle>
                <div className="flex flex-col space-y-4 mt-6">
                  <Link to="/" className="text-lg font-medium p-2 hover:bg-gray-100 rounded-lg">Home</Link>
                  <Link to="/products" className="text-lg font-medium p-2 hover:bg-gray-100 rounded-lg">Products</Link>
                  {categories.map(cat => (
                      <Link key={cat} to={`/products?category=${cat}`} className="text-lg font-medium p-2 hover:bg-gray-100 rounded-lg">{cat}</Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};
