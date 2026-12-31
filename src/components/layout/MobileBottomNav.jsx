import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { Home, Sprout, TrendingUp, CloudSun, Grid } from 'lucide-react';

export function MobileBottomNav({ onOpenDrawer }) {
  const { isNepali } = useLanguage();

  const navItems = [
    { to: '/', labelNe: 'गृहपृष्ठ', labelEn: 'Home', icon: Home, end: true },
    { to: '/crops', labelNe: 'बाली', labelEn: 'Crops', icon: Sprout },
    { to: '/market', labelNe: 'बजार', labelEn: 'Market', icon: TrendingUp },
    { to: '/weather', labelNe: 'मौसम', labelEn: 'Weather', icon: CloudSun },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 pb-safe">
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive
                    ? 'text-agrogreen-600 dark:text-agrogreen-400 font-bold'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 font-medium'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] leading-tight">
                {isNepali ? item.labelNe : item.labelEn}
              </span>
            </NavLink>
          );
        })}

        {/* More Drawer Trigger */}
        <button
          type="button"
          onClick={onOpenDrawer}
          className="flex flex-col items-center justify-center gap-1 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 font-medium transition-colors"
        >
          <Grid className="w-5 h-5" />
          <span className="text-[11px] leading-tight">
            {isNepali ? 'थप' : 'More'}
          </span>
        </button>
      </div>
    </nav>
  );
}
