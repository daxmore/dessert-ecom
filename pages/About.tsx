import React from 'react';
// FIX: Import Variants type from framer-motion to fix type errors.
import { motion, type Variants } from 'framer-motion';
import { Heart, Target } from 'lucide-react';

const TeamCard: React.FC<{ name: string; role: string; avatarUrl: string }> = ({ name, role, avatarUrl }) => (
  <div className="text-center">
    <div className="avatar">
      <div className="w-28 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
        <img src={avatarUrl} alt={name} />
      </div>
    </div>
    <h3 className="mt-4 text-xl font-bold font-heading text-neutral">{name}</h3>
    <p className="text-neutral-500">{role}</p>
  </div>
);

// FIX: Explicitly type pageVariants with Variants.
const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeInOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5, ease: 'easeInOut' } }
};

// FIX: Explicitly type containerVariants with Variants for consistency.
const containerVariants: Variants = {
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

const About: React.FC = () => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="bg-[#FFF5F8]">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold font-heading text-neutral">About Sugaré</h1>
            <p className="text-lg text-neutral-600 mt-4 max-w-3xl mx-auto">Discover the passion and heart behind every creation we offer.</p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-12 rounded-2xl shadow-xl mb-20 items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={itemVariants} className="text-center md:text-left">
              <h2 className="text-4xl font-bold font-heading text-neutral mb-4 flex items-center justify-center md:justify-start">
                <Heart className="text-primary mr-3" size={36} />
                Our Story
              </h2>
              <p className="text-neutral-600 text-lg leading-relaxed">
                Sugaré began with a cherished family recipe book and a passion for turning simple ingredients into extraordinary moments. Founded on the belief that desserts are more than just a treat—they are a form of art and an expression of love—we pour our hearts into every cake, pastry, and confection. We started in a small kitchen, and with every whisk and sprinkle, our dream grew into the beloved patisserie we are today.
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <img src="https://picsum.photos/id/119/600/400" alt="Our Story" className="rounded-2xl shadow-lg"/>
            </motion.div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-12 rounded-2xl shadow-xl mb-20 items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
             <motion.div variants={itemVariants} className="order-2 md:order-1">
              <img src="https://picsum.photos/id/12/600/400" alt="Our Mission" className="rounded-2xl shadow-lg"/>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center md:text-left order-1 md:order-2">
              <h2 className="text-4xl font-bold font-heading text-neutral mb-4 flex items-center justify-center md:justify-start">
                <Target className="text-secondary mr-3" size={36} />
                Our Mission
              </h2>
              <p className="text-neutral-600 text-lg leading-relaxed">
                Our mission is to bring a little sweetness to life's most precious moments. We are committed to using only the finest, locally-sourced ingredients, combining traditional techniques with innovative flavors. We aim to create a warm, welcoming space where every customer feels like family and every dessert feels like a celebration.
              </p>
            </motion.div>
          </motion.div>

          <motion.div 
            className="text-center py-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold font-heading text-neutral mb-12">Meet Our Team</motion.h2>
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-4xl mx-auto"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants}>
                <TeamCard name="Anya Sharma" role="Founder & Head Pâtissier" avatarUrl="https://picsum.photos/seed/person1/200" />
              </motion.div>
              <motion.div variants={itemVariants}>
                <TeamCard name="Rohan Verma" role="Operations Manager" avatarUrl="https://picsum.photos/seed/person2/200" />
              </motion.div>
              <motion.div variants={itemVariants}>
                <TeamCard name="Priya Singh" role="Lead Cake Artist" avatarUrl="https://picsum.photos/seed/person3/200" />
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

export default About;