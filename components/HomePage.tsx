import React from 'react';
import { View } from '../types';
import { SearchIcon, UploadIcon } from './Icons';

interface HomePageProps {
  setView: (view: View) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setView }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white text-center">
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        <img
          src="https://picsum.photos/seed/philippines-city/1600/900"
          alt="Blurred map of a city in the Philippines"
          className="absolute inset-0 w-full h-full object-cover filter blur-sm"
        />
        <div className="relative z-20 p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
            Find Accessible Places Around You
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>
            Empowering PWDs with AI-powered accessibility data
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for a place, e.g., 'SM Mall of Asia'"
                className="w-full pl-4 pr-12 py-3 rounded-full text-gray-800 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
              <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400" />
            </div>
            <button onClick={() => setView(View.Map)} className="bg-brand-blue text-white font-bold py-3 px-8 rounded-full w-full sm:w-auto hover:bg-opacity-90 transition whitespace-nowrap">
              Search
            </button>
          </div>
           <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
               <button onClick={() => setView(View.Map)} className="bg-white text-brand-blue font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition">
                   Open Map
                </button>
                <button onClick={() => setView(View.Add)} className="border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-brand-blue transition">
                    Add a Place
                </button>
           </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-2">How It Works</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">Contribute to a more accessible world in three simple steps.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="bg-brand-lightblue p-6 rounded-full mb-4">
                <UploadIcon className="h-10 w-10 text-brand-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Upload Photos</h3>
              <p className="text-gray-500">Submit pictures of entrances, hallways, and amenities of any establishment.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-brand-lightblue p-6 rounded-full mb-4">
                <span className="text-4xl">🧠</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">2. AI Analyzes</h3>
              <p className="text-gray-500">Our smart AI detects ramps, stairs, door widths, and other key features.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-brand-lightblue p-6 rounded-full mb-4">
                 <span className="text-4xl">📍</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Map Updates</h3>
              <p className="text-gray-500">Verified information is added to our map, helping everyone navigate better.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Why LakbayAble Section */}
       <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
                <h2 className="text-3xl font-bold mb-2">Why LakbayAble?</h2>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">We are building the largest crowdsourced database of accessibility information, verified by AI and our community.</p>
                <div className="flex justify-center items-center space-x-8 text-brand-blue">
                    <div className="text-center">
                        <p className="text-4xl font-bold">500+</p>
                        <p className="text-gray-600">Verified Locations</p>
                    </div>
                     <div className="text-center">
                        <p className="text-4xl font-bold">1,200+</p>
                        <p className="text-gray-600">Photos Analyzed</p>
                    </div>
                     <div className="text-center">
                        <p className="text-4xl font-bold">92%</p>
                        <p className="text-gray-600">AI Accuracy</p>
                    </div>
                </div>
            </div>
        </div>
       </section>
    </div>
  );
};

export default HomePage;