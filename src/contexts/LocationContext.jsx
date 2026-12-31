import React, { createContext, useContext, useState, useEffect } from 'react';

const LocationContext = createContext();

export const DEFAULT_LOCATION = {
  provinceId: 'bagmati',
  provinceNameNe: 'बागमती प्रदेश',
  provinceNameEn: 'Bagmati Province',
  districtId: 'kathmandu',
  districtNameNe: 'काठमाडौँ',
  districtNameEn: 'Kathmandu',
  municipality: 'काठमाडौँ महानगरपालिका',
  ward: '१',
};

export function LocationProvider({ children }) {
  const [location, setLocation] = useState(() => {
    const saved = localStorage.getItem('agronep_location');
    return saved ? JSON.parse(saved) : DEFAULT_LOCATION;
  });

  const [selectedCrops, setSelectedCrops] = useState(() => {
    const saved = localStorage.getItem('agronep_user_crops');
    return saved ? JSON.parse(saved) : ['rice', 'tomato', 'potato'];
  });

  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    return localStorage.getItem('agronep_onboarded') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('agronep_location', JSON.stringify(location));
  }, [location]);

  useEffect(() => {
    localStorage.setItem('agronep_user_crops', JSON.stringify(selectedCrops));
  }, [selectedCrops]);

  const completeOnboarding = (newLocation, crops) => {
    if (newLocation) setLocation(newLocation);
    if (crops) setSelectedCrops(crops);
    setHasCompletedOnboarding(true);
    localStorage.setItem('agronep_onboarded', 'true');
  };

  const updateLocation = (newLocation) => {
    setLocation(prev => ({ ...prev, ...newLocation }));
  };

  const toggleCrop = (cropId) => {
    setSelectedCrops(prev => 
      prev.includes(cropId) ? prev.filter(id => id !== cropId) : [...prev, cropId]
    );
  };

  return (
    <LocationContext.Provider value={{
      location,
      updateLocation,
      selectedCrops,
      setSelectedCrops,
      toggleCrop,
      hasCompletedOnboarding,
      completeOnboarding
    }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
