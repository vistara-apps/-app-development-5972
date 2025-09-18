import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MapContainer from './components/MapContainer';
import RestroomModal from './components/RestroomModal';
import UserProfile from './components/UserProfile';
import { useUserStore } from './stores/userStore';
import { useRestroomStore } from './stores/restroomStore';

function App() {
  const [selectedRestroom, setSelectedRestroom] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  
  const { initializeUser } = useUserStore();
  const { initializeRestrooms } = useRestroomStore();

  useEffect(() => {
    // Initialize user and restroom data
    initializeUser();
    initializeRestrooms();

    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          // Default to Paris location
          setUserLocation({ lat: 48.8566, lng: 2.3522 });
        }
      );
    } else {
      // Default to Paris location
      setUserLocation({ lat: 48.8566, lng: 2.3522 });
    }
  }, [initializeUser, initializeRestrooms]);

  const handleRestroomClick = (restroom) => {
    setSelectedRestroom(restroom);
  };

  const closeModal = () => {
    setSelectedRestroom(null);
  };

  const toggleProfile = () => {
    setShowProfile(!showProfile);
  };

  if (!userLocation) {
    return (
      <div className="flex items-center justify-center h-screen bg-bg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading your location...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-bg">
      <Header onProfileClick={toggleProfile} />
      
      <main className="flex-1 relative">
        <MapContainer 
          userLocation={userLocation}
          onRestroomClick={handleRestroomClick}
        />
        
        {selectedRestroom && (
          <RestroomModal 
            restroom={selectedRestroom}
            onClose={closeModal}
          />
        )}
        
        {showProfile && (
          <UserProfile onClose={toggleProfile} />
        )}
      </main>
    </div>
  );
}

export default App;