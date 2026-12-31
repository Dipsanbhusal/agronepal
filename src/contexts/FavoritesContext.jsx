import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('agronep_favorites');
    return saved ? JSON.parse(saved) : {
      crops: ['rice', 'tomato'],
      diseases: ['rice_blast'],
      markets: ['kalimati'],
      advisories: ['adv_1']
    };
  });

  useEffect(() => {
    localStorage.setItem('agronep_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (type, id) => {
    setFavorites(prev => {
      const list = prev[type] || [];
      const exists = list.includes(id);
      return {
        ...prev,
        [type]: exists ? list.filter(item => item !== id) : [...list, id]
      };
    });
  };

  const isFavorite = (type, id) => {
    return Boolean(favorites[type]?.includes(id));
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
