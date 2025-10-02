import React from 'react';
// FIX: Import Variants type from framer-motion to fix type errors.
import { motion, type Variants } from 'framer-motion';
import { DESSERTS } from '../constants';
import DessertCard from '../components/DessertCard';
import type { Page } from '../App';

interface HomeProps {
  navigateTo: (page: Page, dessertId?: number | null) => void;
}

// FIX: Explicitly type pageVariants with Variants.
const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeInOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5, ease: 'easeInOut' } }
};

// FIX: Explicitly type sectionContainerVariants with Variants for consistency.
const sectionContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// FIX: Explicitly type itemVariants with Variants.
const itemVariants: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const Hero: React.FC<{ navigateTo: (page: Page) => void }> = ({ navigateTo }) => (
  <div className="hero min-h-[70vh] bg-gradient-to-b from-rose-100 to-[#FFF5F8]">
    <div className="hero-content text-center text-neutral">
      <div className="max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-bold font-heading">Sugaré – Crafted for Sweet Moments</h1>
        <p className="py-6 text-lg md:text-xl">Elegant desserts made with love, passion, and the finest ingredients. Discover a taste of heaven with every bite.</p>
        <button onClick={() => navigateTo('desserts')} className="btn btn-primary btn-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 transition-shadow">
          Explore Desserts
        </button>
      </div>
    </div>
  </div>
);

const Home: React.FC<HomeProps> = ({ navigateTo }) => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Hero navigateTo={navigateTo} />
      
      <motion.section 
        className="py-20 bg-[#FFF5F8]"
        variants={sectionContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold font-heading text-neutral mb-12">Our Favorites</motion.h2>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={sectionContainerVariants}
          >
            {DESSERTS.slice(0, 3).map((dessert) => (
              <motion.div key={dessert.id} variants={itemVariants}>
                <DessertCard dessert={dessert} navigateTo={navigateTo} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        className="py-20 bg-white"
        variants={sectionContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold font-heading text-neutral mb-6">Our Story</motion.h2>
          <motion.p variants={itemVariants} className="max-w-3xl mx-auto text-neutral-600 text-lg mb-8">
            Sugaré was born from a simple dream: to create moments of pure joy through the art of dessert. Each creation is a love letter, crafted with meticulous care and the finest ingredients, designed to turn any occasion into a cherished memory.
          </motion.p>
          <motion.div variants={itemVariants}>
            <button onClick={() => navigateTo('about')} className="btn btn-secondary shadow-lg shadow-secondary/30 hover:shadow-xl hover:shadow-secondary/50 transition-shadow">
              Learn More
            </button>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Home;