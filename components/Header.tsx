import React from 'react';
import { View } from '../types';
import { MapPinIcon } from './Icons';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ setView }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button onClick={() => setView(View.Home)} className="flex items-center space-x-2 text-brand-blue">
              <MapPinIcon className="h-8 w-8" />
              <span className="font-bold text-xl">LakbayAble</span>
            </button>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <NavItem onClick={() => setView(View.Home)}>Home</NavItem>
            <NavItem onClick={() => alert('About page coming soon!')}>About</NavItem>
            <NavItem onClick={() => setView(View.Map)}>Map</NavItem>
            <NavItem onClick={() => setView(View.Add)}>Contribute</NavItem>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <button className="text-gray-600 hover:text-brand-blue font-medium px-3 py-2 rounded-md">Login</button>
            <button className="bg-brand-blue text-white font-medium px-4 py-2 rounded-md hover:bg-opacity-90 transition">Sign Up</button>
          </div>
          <div className="md:hidden">
            {/* Mobile Menu Button */}
            <button className="text-gray-600 hover:text-brand-blue">
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

interface NavItemProps {
  onClick: () => void;
  children: React.ReactNode;
}

const NavItem: React.FC<NavItemProps> = ({ onClick, children }) => (
    <button onClick={onClick} className="text-gray-600 hover:text-brand-blue font-medium px-3 py-2 rounded-md transition duration-150 ease-in-out">{children}</button>
);


export default Header;