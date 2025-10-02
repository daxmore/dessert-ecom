import React, { useState, useEffect } from 'react';
// FIX: Import Variants type from framer-motion to fix type errors.
import { motion, type Variants } from 'framer-motion';
import { ArrowLeft, Dot } from 'lucide-react';
import { DESSERTS } from '../constants';
import type { Page } from '../App';
import type { Dessert } from '../types';

interface DessertDetailProps {
  dessertId: number | null;
  navigateTo: (page: Page) => void;
}

// FIX: Explicitly type pageVariants with Variants.
const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeInOut' } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.5, ease: 'easeInOut' } }
};

// Skeleton Loader Component
const DessertDetailSkeleton: React.FC = () => (
  <div className="container mx-auto px-4 py-12 md:py-20 animate-pulse">
    <div className="mb-8">
      <div className="skeleton h-12 w-48 rounded-lg"></div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div>
        <div className="skeleton w-full h-[450px] rounded-2xl"></div>
      </div>
      <div className="space-y-6">
        <div className="skeleton h-16 w-3/4 rounded-lg"></div>
        <div className="skeleton h-8 w-1/2 rounded-lg"></div>
        <div className="space-y-3 pt-4">
          <div className="skeleton h-4 w-full rounded-lg"></div>
          <div className="skeleton h-4 w-full rounded-lg"></div>
          <div className="skeleton h-4 w-5/6 rounded-lg"></div>
        </div>
        <div className="skeleton h-10 w-1/3 mt-6 rounded-lg"></div>
        <div className="space-y-3 pt-2">
          <div className="skeleton h-5 w-1/2 rounded-lg"></div>
          <div className="skeleton h-5 w-1/2 rounded-lg"></div>
          <div className="skeleton h-5 w-1/2 rounded-lg"></div>
        </div>
        <div className="skeleton h-12 w-1/4 mt-6 rounded-lg"></div>
      </div>
    </div>
  </div>
);

const DessertDetail: React.FC<DessertDetailProps> = ({ dessertId, navigateTo }) => {
  const [dessert, setDessert] = useState<Dessert | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setDessert(null);

    // Simulate fetching data
    const timer = setTimeout(() => {
      if (dessertId !== null) {
        const foundDessert = DESSERTS.find(d => d.id === dessertId);
        setDessert(foundDessert || null);
      } else {
        setDessert(null);
      }
      setLoading(false);
    }, 700); // Simulate network delay

    return () => clearTimeout(timer);
  }, [dessertId]);

  const renderContent = () => {
    if (loading) {
      return <DessertDetailSkeleton />;
    }

    if (!dessert) {
      return (
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-heading">Dessert Not Found</h2>
            <p className="text-neutral-500 mt-2 mb-6">We couldn't find the sweet treat you're looking for.</p>
            <button onClick={() => navigateTo('desserts')} className="btn btn-primary">
              <ArrowLeft size={16} className="mr-2"/>
              Back to All Desserts
            </button>
          </div>
        </div>
      );
    }
    
    return (
       <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="mb-8">
             <button onClick={() => navigateTo('desserts')} className="btn btn-ghost">
               <ArrowLeft size={18} className="mr-2" /> Back to Desserts
             </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <img src={dessert.imageUrl} alt={dessert.name} className="w-full h-auto object-cover rounded-2xl shadow-2xl" />
            </div>
            <div>
              <h1 className="text-5xl md:text-6xl font-bold font-heading text-neutral mb-2">{dessert.name}</h1>
              <p className="text-xl text-neutral-500 mb-6">{dessert.tagline}</p>
              <p className="text-neutral-600 text-lg leading-relaxed mb-8">{dessert.description}</p>
              <div className="mb-8">
                <h3 className="text-2xl font-bold font-heading text-neutral mb-4">Ingredients</h3>
                <ul className="list-none space-y-2">
                  {dessert.ingredients.map(ingredient => (
                    <li key={ingredient} className="flex items-center text-neutral-600">
                      <span className="text-primary mr-2"><Dot /></span>
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-4xl font-bold text-secondary">₹{dessert.price}</p>
            </div>
          </div>
        </div>
    );
  };
  

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="bg-white min-h-screen">
        {renderContent()}
      </div>
    </motion.div>
  );
};

export default DessertDetail;