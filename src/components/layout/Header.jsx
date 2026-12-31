import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useLocation } from '../../contexts/LocationContext';
import { MapPin, Search, Moon, Sun, Bell, Globe, Sparkles, Menu } from 'lucide-react';

export function Header({ onOpenLocationModal, onOpenMobileMenu, onOpenNotifications }) {
  const { isNepali, toggleLanguage } = useLanguage();
  const { location } = useLocation();
  const navigate = useNavigate();

  const [isDark, setIsDark] = useState(() => {
    return document.documentElement.classList.contains('dark') ||
      localStorage.getItem('theme') === 'dark';
  });

  const toggleDarkMode = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        
        {/* Left: Mobile Menu Button & Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 -ml-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-agrogreen-500 to-agrogreen-700 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <span className="text-xl">🌱</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  AgroNep
                </span>
                <span className="text-xs px-1.5 py-0.5 rounded-md bg-agrogreen-100 dark:bg-agrogreen-950 text-agrogreen-800 dark:text-agrogreen-300 font-semibold hidden sm:inline-block">
                  एग्रोनेपाल
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 font-medium hidden xs:block -mt-0.5">
                {isNepali ? 'स्मार्ट कृषि। उन्नत खेती।' : 'Smart Agriculture. Better Farming.'}
              </p>
            </div>
          </Link>
        </div>

        {/* Center: Location Pill (Clickable) */}
        <button
          onClick={onOpenLocationModal}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700/80 border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition"
          title={isNepali ? 'स्थान परिवर्तन गर्नुहोस्' : 'Change Location'}
        >
          <MapPin className="w-3.5 h-3.5 text-agrogreen-600 dark:text-agrogreen-400" />
          <span>
            {isNepali ? location.districtNameNe : location.districtNameEn}
            {location.municipality ? `, ${location.municipality}` : ''}
          </span>
          <span className="text-[10px] text-zinc-400 underline ml-0.5">
            {isNepali ? 'परिवर्तन' : 'Change'}
          </span>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* Ask AI quick pill */}
          <button
            onClick={() => navigate('/ask')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-agrogreen-600 to-emerald-600 text-white text-xs font-semibold shadow-sm hover:opacity-95 transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>{isNepali ? 'कृषि AI' : 'Ask AI'}</span>
          </button>

          {/* Location for mobile */}
          <button
            onClick={onOpenLocationModal}
            className="md:hidden p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            title="Change Location"
          >
            <MapPin className="w-4 h-4 text-agrogreen-600" />
          </button>

          {/* Notification Button */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            title="Notifications"
          >
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          </button>

          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 transition"
            title="Toggle Language (नेपाली / English)"
          >
            <Globe className="w-3.5 h-3.5 text-agrogreen-600 dark:text-agrogreen-400" />
            <span>{isNepali ? 'English' : 'नेपाली'}</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            title="Toggle Dark Mode"
          >
            {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
