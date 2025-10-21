
import React from 'react';
import { Place, View, AccessibilityLevel } from '../types';
import { SearchIcon, CheckCircleIcon } from './Icons';
import { PLACES } from '../constants';

interface MapViewProps {
  setView: (view: View) => void;
  setSelectedPlace: (placeId: string) => void;
}

const getPinColor = (level: AccessibilityLevel) => {
  switch (level) {
    case AccessibilityLevel.Full: return 'text-brand-green';
    case AccessibilityLevel.Partial: return 'text-brand-yellow';
    case AccessibilityLevel.None: return 'text-brand-red';
    default: return 'text-gray-400';
  }
};


const PlaceCard: React.FC<{place: Place; onSelect: () => void;}> = ({ place, onSelect }) => {
    const pinColor = getPinColor(place.accessibilityLevel);
    return (
        <div onClick={onSelect} className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl hover:ring-2 hover:ring-brand-blue cursor-pointer transition-all">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg text-gray-800">{place.name}</h3>
                    <p className="text-sm text-gray-500">{place.address}</p>
                </div>
                <div className={`flex items-center space-x-1 font-bold ${pinColor}`}>
                     <span>{place.score}/100</span>
                </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
                 <p className={`font-semibold ${pinColor}`}>{place.accessibilityLevel}</p>
                 <span className="text-gray-400">{place.category}</span>
            </div>
        </div>
    );
};

const MapView: React.FC<MapViewProps> = ({ setView, setSelectedPlace }) => {

  const handleSelectPlace = (placeId: string) => {
    setSelectedPlace(placeId);
    setView(View.Details);
  };
    
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Sidebar Filters */}
        <aside className="lg:col-span-1 bg-white p-6 rounded-lg shadow-lg h-fit sticky top-24">
          <h2 className="text-2xl font-bold mb-4">Filters</h2>
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search places..."
              className="w-full pl-10 pr-4 py-2 border rounded-md"
            />
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">Accessibility</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="checkbox" className="h-4 w-4 rounded text-brand-blue focus:ring-brand-blue" />
                <span className="ml-2 text-gray-700">Fully Accessible</span>
              </label>
               <label className="flex items-center">
                <input type="checkbox" className="h-4 w-4 rounded text-brand-blue focus:ring-brand-blue" />
                <span className="ml-2 text-gray-700">Partially Accessible</span>
              </label>
               <label className="flex items-center">
                <input type="checkbox" className="h-4 w-4 rounded text-brand-blue focus:ring-brand-blue" />
                <span className="ml-2 text-gray-700">Needs Verification</span>
              </label>
            </div>
          </div>
          
           <div className="mb-6">
            <h3 className="font-semibold mb-2">Category</h3>
            <select className="w-full p-2 border rounded-md">
                <option>All</option>
                <option>Restaurant</option>
                <option>Mall</option>
                <option>Hospital</option>
                <option>Park</option>
            </select>
          </div>
          
           <button 
                onClick={() => setView(View.Add)}
                className="w-full bg-brand-blue text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition flex items-center justify-center gap-2">
                <span className="text-xl">+</span> Add New Place
            </button>
        </aside>

        {/* Main Map Area */}
        <main className="lg:col-span-2">
            <h1 className="text-3xl font-bold mb-4">Accessible Locations</h1>
            <div className="bg-gray-200 rounded-lg h-64 lg:h-96 mb-6 flex items-center justify-center">
                <p className="text-gray-500 text-lg">Interactive Map Placeholder</p>
                 {/* In a real app, this would be a Mapbox or Leaflet component */}
            </div>
             <div className="space-y-4">
                {PLACES.map(place => (
                    <PlaceCard key={place.id} place={place} onSelect={() => handleSelectPlace(place.id)} />
                ))}
             </div>
        </main>
      </div>
    </div>
  );
};

export default MapView;
