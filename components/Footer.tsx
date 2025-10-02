
import React from 'react';
import { Instagram, Facebook } from 'lucide-react';
import type { Page } from '../App';

interface FooterProps {
  navigateTo: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
  const handleNavClick = (page: Page) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigateTo(page);
  };
  
  return (
    <footer className="bg-[#2D2A32] text-pink-200 p-10 font-body">
      <div className="container mx-auto footer grid-rows-2 justify-items-center text-center md:justify-items-stretch md:text-left">
        <aside className="row-span-2 md:col-span-1 flex flex-col items-center md:items-start">
          <a href="#home" onClick={handleNavClick('home')} className="text-4xl font-heading font-bold text-white mb-2">
            Sugaré
          </a>
          <p className="max-w-xs">Sweetness in Every Bite.</p>
        </aside>
        <nav>
          <h6 className="footer-title text-white">Navigation</h6>
          <a href="#home" onClick={handleNavClick('home')} className="link link-hover">Home</a>
          <a href="#desserts" onClick={handleNavClick('desserts')} className="link link-hover">Desserts</a>
          <a href="#about" onClick={handleNavClick('about')} className="link link-hover">About us</a>
          <a href="#contact" onClick={handleNavClick('contact')} className="link link-hover">Contact</a>
        </nav>
        <nav>
          <h6 className="footer-title text-white">Social</h6>
          <div className="grid grid-flow-col gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Instagram size={24} /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Facebook size={24} /></a>
          </div>
        </nav>
      </div>
      <div className="container mx-auto mt-10 pt-8 border-t border-pink-200/20 text-center text-sm">
        <p>Copyright © {new Date().getFullYear()} - All right reserved by Sugaré Inc.</p>
      </div>
    </footer>
  );
};

export default Footer;
