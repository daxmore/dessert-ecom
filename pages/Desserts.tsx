import React from 'react';
// FIX: Import Variants type from framer-motion to fix type errors.
import { motion, type Variants } from 'framer-motion';
import { DESSERTS } from '../constants';
import DessertCard from '../components/DessertCard';
import type { Page } from '../App';

interface DessertsProps {
  navigateTo: (page: Page, dessertId: number | null) => void;
}

// FIX: Explicitly type pageVariants with Variants.
const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeInOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5, ease: 'easeInOut' } }
};

// FIX: Explicitly type containerVariants with Variants for consistency.
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// FIX: Explicitly type itemVariants with Variants.
const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
        duration: 0.5,
        ease: 'easeOut'
    }
  },
};

const Desserts: React.FC<DessertsProps> = ({ navigateTo }) => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="bg-[#FFF5F8] py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold font-heading text-neutral">Our Desserts</h1>
            <p className="text-lg text-neutral-600 mt-4 max-w-2xl mx-auto">Indulge in our exquisite collection, where every dessert tells a story of flavor and finesse.</p>
          </div>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {DESSERTS.map((dessert) => (
               <motion.div key={dessert.id} variants={itemVariants}>
                  <DessertCard dessert={dessert} navigateTo={navigateTo} />
               </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Desserts;