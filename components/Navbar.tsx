
import React from 'react';
import { Menu, X } from 'lucide-react';
import type { Page } from '../App';

interface NavbarProps {
  navigateTo: (page: Page) => void;
}

const NavLink: React.FC<{ page: Page; label: string; onClick: (page: Page) => void, className?: string }> = ({ page, label, onClick, className }) => (
  <li>
    <a
      href={`#${page}`}
      onClick={(e) => { e.preventDefault(); onClick(page); }}
      className={`font-medium transition-colors hover:text-primary ${className}`}
    >
      {label}
    </a>
  </li>
);

const Navbar: React.FC<NavbarProps> = ({ navigateTo }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/30 backdrop-blur-lg shadow-sm">
      <div className="navbar container mx-auto px-4">
        <div className="navbar-start">
          <a href="#home" onClick={(e) => {e.preventDefault(); navigateTo('home')}} className="text-3xl font-heading font-bold text-neutral">
            Sugaré
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-base space-x-2">
            <NavLink page="home" label="Home" onClick={navigateTo} />
            <NavLink page="desserts" label="Desserts" onClick={navigateTo} />
            <NavLink page="about" label="About" onClick={navigateTo} />
            <NavLink page="contact" label="Contact" onClick={navigateTo} />
          </ul>
        </div>
        <div className="navbar-end">
          <div className="dropdown dropdown-end lg:hidden">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <Menu className="h-6 w-6" />
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-4 shadow bg-base-100 rounded-box w-52 space-y-2">
              <NavLink page="home" label="Home" onClick={navigateTo} />
              <NavLink page="desserts" label="Desserts" onClick={navigateTo} />
              <NavLink page="about" label="About" onClick={navigateTo} />
              <NavLink page="contact" label="Contact" onClick={navigateTo} />
            </ul>
          </div>
           <button onClick={() => navigateTo('desserts')} className="btn btn-primary hidden lg:flex shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 transition-shadow">
            Explore
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
