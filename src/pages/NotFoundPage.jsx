import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/common/UIElements';
import { Home, Sprout } from 'lucide-react';

export function NotFoundPage() {
  const { isNepali } = useLanguage();

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
      <div className="w-20 h-20 rounded-3xl bg-agrogreen-100 dark:bg-agrogreen-950 text-agrogreen-700 dark:text-agrogreen-300 flex items-center justify-center text-4xl shadow-inner">
        🌱
      </div>
      <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white">४०४</h1>
      <h2 className="text-lg sm:text-xl font-bold text-zinc-700 dark:text-zinc-300">
        {isNepali ? 'पृष्ठ फेला परेन' : 'Page Not Found'}
      </h2>
      <p className="text-xs sm:text-sm text-zinc-500 max-w-sm">
        {isNepali
          ? 'तपाईंले खोज्नुभएको पृष्ठ सारिएको वा हटाइएको हुन सक्छ।'
          : 'The page you are looking for might have been moved or does not exist.'}
      </p>
      <Link to="/">
        <Button variant="primary" size="md" className="mt-2">
          <Home className="w-4 h-4 mr-1.5" />
          {isNepali ? 'गृहपृष्ठमा जानुहोस्' : 'Return to Home'}
        </Button>
      </Link>
    </div>
  );
}
