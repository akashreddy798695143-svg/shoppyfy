import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CategorySection = ({ categories }: { categories: string[] }) => (
    <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 flex items-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map(cat => (
                <div key={cat} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow text-center border border-gray-100 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mb-4">
                        <ShoppingBag className='text-indigo-600'/>
                    </div>
                    <span className="font-bold text-lg">{cat}</span>
                </div>
            ))}
        </div>
    </div>
);
