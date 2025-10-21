
import React, { useState, useEffect } from 'react';
import { View, Place } from './types';
import { PLACES } from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import MapView from './components/MapView';
import PlaceDetailsPage from './components/PlaceDetailsPage';
import AddPlacePage from './components/AddPlacePage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Home);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const handleSetSelectedPlace = (placeId: string) => {
    const place = PLACES.find(p => p.id === placeId);
    if (place) {
      setSelectedPlace(place);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, selectedPlace]);

  const renderView = () => {
    switch (currentView) {
      case View.Home:
        return <HomePage setView={setCurrentView} />;
      case View.Map:
        return <MapView setView={setCurrentView} setSelectedPlace={handleSetSelectedPlace} />;
      case View.Details:
        if (selectedPlace) {
          return <PlaceDetailsPage place={selectedPlace} setView={setCurrentView} />;
        }
        // Fallback if no place is selected
        setCurrentView(View.Map);
        return null;
      case View.Add:
        return <AddPlacePage setView={setCurrentView} />;
      default:
        return <HomePage setView={setCurrentView} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header currentView={currentView} setView={setCurrentView} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
