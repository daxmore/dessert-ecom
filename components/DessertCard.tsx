
import React from 'react';
import { ShoppingCart } from 'lucide-react';
import type { Dessert } from '../types';
import type { Page } from '../App';

interface DessertCardProps {
  dessert: Dessert;
  navigateTo: (page: Page, dessertId: number | null) => void;
}

const DessertCard: React.FC<DessertCardProps> = ({ dessert, navigateTo }) => {
  const handleNavigate = () => {
    navigateTo('desserts', dessert.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card's navigate function from firing
    // In a real app, this would dispatch to a state manager
    alert(`"${dessert.name}" added to cart!`);
  };

  return (
    <div 
      className="bg-white rounded-2xl shadow-lg overflow-hidden group transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 flex flex-col"
    >
      <figure 
        className="relative overflow-hidden cursor-pointer"
        onClick={handleNavigate}
      >
        {dessert.oldPrice && (
          <div className="absolute top-3 left-3 bg-secondary text-secondary-content px-3 py-1 text-sm font-bold rounded-full z-10 shadow-md">
            SALE
          </div>
        )}
        <img
          src={dessert.imageUrl}
          alt={dessert.name}
          className="w-full h-56 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
      </figure>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex-grow">
          <h2 
            className="font-heading text-xl font-bold text-neutral truncate cursor-pointer hover:text-primary transition-colors"
            onClick={handleNavigate}
          >
            {dessert.name}
          </h2>
          <p className="text-sm text-neutral-500 mt-1 h-10">{dessert.tagline}</p>
        </div>
        
        <div className="mt-4">
          <div className="flex items-baseline gap-2 mb-4">
            <p className="text-2xl font-bold text-primary">₹{dessert.price}</p>
            {dessert.oldPrice && (
              <p className="text-base text-neutral-400 line-through">₹{dessert.oldPrice}</p>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="btn btn-primary w-full"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default DessertCard;
