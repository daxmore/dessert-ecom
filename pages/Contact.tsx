import React from 'react';
// FIX: Import Variants type from framer-motion to fix type errors.
import { motion, type Variants } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const ContactForm: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="label">
          <span className="label-text">What is your name?</span>
        </label>
        <input id="name" type="text" placeholder="Your Name" className="input input-bordered w-full" required />
      </div>
      <div>
        <label htmlFor="email" className="label">
          <span className="label-text">What is your email?</span>
        </label>
        <input id="email" type="email" placeholder="your@email.com" className="input input-bordered w-full" required />
      </div>
      <div>
        <label htmlFor="message" className="label">
          <span className="label-text">Your message</span>
        </label>
        <textarea id="message" className="textarea textarea-bordered w-full h-32" placeholder="Write your message here..." required></textarea>
      </div>
      <button type="submit" className="btn btn-primary w-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 transition-shadow">Send Message</button>
    </form>
  );
};

const ContactInfo: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold font-heading text-neutral mb-6">Get In Touch</h2>
    <p className="text-neutral-600">
      We'd love to hear from you! Whether you have a question about our desserts, a special request, or just want to say hello, feel free to reach out.
    </p>
    <div className="space-y-4">
      <a href="mailto:hello@sugare.com" className="flex items-center group">
        <Mail className="w-6 h-6 text-primary mr-4" />
        <span className="text-neutral-600 group-hover:text-primary transition-colors">hello@sugare.com</span>
      </a>
      <a href="tel:+919876543210" className="flex items-center group">
        <Phone className="w-6 h-6 text-primary mr-4" />
        <span className="text-neutral-600 group-hover:text-primary transition-colors">+91 98765 43210</span>
      </a>
      <div className="flex items-center">
        <MapPin className="w-6 h-6 text-primary mr-4" />
        <span className="text-neutral-600">Mumbai, India</span>
      </div>
    </div>
    <div className="pt-4">
       <h3 className="text-lg font-bold font-heading text-neutral mb-2">Follow Us</h3>
      <div className="flex space-x-4">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-primary transition-colors"><Instagram size={24} /></a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-primary transition-colors"><Facebook size={24} /></a>
      </div>
    </div>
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
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const Contact: React.FC = () => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="bg-[#FFF5F8] py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold font-heading text-neutral">Contact Us</h1>
            <p className="text-lg text-neutral-600 mt-4 max-w-2xl mx-auto">Have a question or a custom order? We are here to help.</p>
          </div>

          <motion.div 
            className="max-w-5xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-xl"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
              <motion.div variants={itemVariants}>
                <ContactInfo />
              </motion.div>
              <motion.div variants={itemVariants}>
                <ContactForm />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;