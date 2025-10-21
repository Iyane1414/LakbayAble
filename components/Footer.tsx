import React from 'react';
import { MapPinIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2">
              <MapPinIcon className="h-8 w-8 text-brand-blue" />
              <span className="font-bold text-xl text-brand-blue">LakbayAble</span>
            </div>
            <p className="text-gray-500 mt-2 text-sm">Empowering PWDs with AI-powered accessibility data.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Explore</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm">Home</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm">Map</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm">Contribute</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm">About Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm">Accessibility Policy</a></li>
            </ul>
          </div>
           <div>
            <h3 className="font-semibold text-gray-800">Contact</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm">Contact Us</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm">Partnerships</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} LakbayAble. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;