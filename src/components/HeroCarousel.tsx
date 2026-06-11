import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import image1 from "../assets/images/hero_carousel_1_1781170842133.png";
import image2 from "../assets/images/hero_carousel_2_1781170860513.png";
import image3 from "../assets/images/hero_carousel_3_1781170875554.png";

const slides = [
  {
    id: 1,
    title: "Unbeatable Deals",
    description: "Shop electronics, fashion, and home essentials at incredible prices.",
    image: image1,
    cta: "Shop Now"
  },
  {
    id: 2,
    title: "New Arrivals",
    description: "Discover the latest trends for the season.",
    image: image2,
    cta: "Explore"
  },
  {
    id: 3,
    title: "Flash Sales",
    description: "Limited time offers. Grab them before they're gone!",
    image: image3,
    cta: "View Offers"
  }
];

export const HeroCarousel = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const next = () => setIndex((prev) => (prev + 1) % slides.length);
    const prev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="relative w-full h-[500px] overflow-hidden rounded-b-[3rem] shadow-2xl">
            <AnimatePresence mode="wait">
                <motion.div
                    key={slides[index].id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0 flex items-center justify-center text-white"
                >
                    <img 
                      src={slides[index].image} 
                      alt={slides[index].title} 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
                    <div className="relative text-center p-10 z-10">
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tighter drop-shadow-lg">{slides[index].title}</h1>
                        <p className="text-xl md:text-2xl mb-10 text-gray-100 max-w-2xl mx-auto drop-shadow-md">{slides[index].description}</p>
                        <Button asChild className="bg-indigo-600 text-white px-10 py-6 rounded-full text-lg font-bold hover:bg-indigo-700 shadow-xl transition-all transform hover:scale-105">
                            <Link to="/products">{slides[index].cta}</Link>
                        </Button>
                    </div>
                </motion.div>
            </AnimatePresence>

            <button onClick={prev} className="absolute top-1/2 left-4 p-4 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/50 z-20 transition-all">
                <ChevronLeft className="text-white w-6 h-6" />
            </button>
            <button onClick={next} className="absolute top-1/2 right-4 p-4 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/50 z-20 transition-all">
                <ChevronRight className="text-white w-6 h-6" />
            </button>
            
            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {slides.map((_, i) => (
                    <button 
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-3 h-3 rounded-full transition-all ${index === i ? 'bg-white scale-125' : 'bg-white/50'}`}
                    />
                ))}
            </div>
        </div>
    );
};
