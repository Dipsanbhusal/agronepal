import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  X,
  BotMessageSquare,
  Bug,
  Calendar,
  Calculator,
  Tractor,
  Layers,
  Sparkles,
  Building2,
  Award,
  Beef,
  Newspaper,
  Flame,
  Bookmark,
  User,
  Info
} from 'lucide-react';

export function MobileDrawer({ isOpen, onClose }) {
  const { isNepali } = useLanguage();

  if (!isOpen) return null;

  const extraNav = [
    { to: '/ask', labelNe: 'AgroNep AI सहायक', labelEn: 'Ask AgroNep AI', icon: BotMessageSquare, color: 'text-emerald-600 dark:text-emerald-400', badge: 'AI' },
    { to: '/diseases', labelNe: 'रोग तथा कीरा पहिचान', labelEn: 'Disease & Pest', icon: Bug, color: 'text-amber-600' },
    { to: '/advisory', labelNe: 'आजको कृषि सल्लाह', labelEn: 'Farm Advisories', icon: Flame, color: 'text-orange-600' },
    { to: '/calendar', labelNe: 'कृषि पात्रो', labelEn: 'Krishi Patro', icon: Calendar, color: 'text-blue-600' },
    { to: '/calculators', labelNe: 'कृषि क्याल्कुलेटर', labelEn: 'Agri Calculators', icon: Calculator, color: 'text-purple-600' },
    { to: '/farm', labelNe: 'मेरो खेतबारी (लगबुक)', labelEn: 'My Farm Logbook', icon: Tractor, color: 'text-agrogreen-600' },
    { to: '/soil', labelNe: 'माटो तथा पोषण', labelEn: 'Soil & Nutrition', icon: Layers, color: 'text-earth-600' },
    { to: '/seeds', labelNe: 'बीउ जानकारी', labelEn: 'Certified Seeds', icon: Sparkles, color: 'text-yellow-600' },
    { to: '/services', labelNe: 'कृषि सेवा केन्द्र', labelEn: 'Agri Services', icon: Building2, color: 'text-cyan-600' },
    { to: '/programs', labelNe: 'सरकारी अनुदान तथा योजना', labelEn: 'Govt Grants', icon: Award, color: 'text-rose-600' },
    { to: '/livestock', labelNe: 'पशुपालन', labelEn: 'Livestock', icon: Beef, color: 'text-amber-700' },
    { to: '/news', labelNe: 'कृषि समाचार', labelEn: 'Agri News', icon: Newspaper, color: 'text-indigo-600' },
    { to: '/favorites', labelNe: 'सुरक्षित सामग्री', labelEn: 'Saved Items', icon: Bookmark, color: 'text-pink-600' },
    { to: '/profile', labelNe: 'किसान प्रोफाइल तथा सेटिङ', labelEn: 'Profile & Settings', icon: User, color: 'text-zinc-600' },
    { to: '/about', labelNe: 'हाम्रो बारेमा', labelEn: 'About AgroNep', icon: Info, color: 'text-zinc-500' },
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-4/5 max-w-xs bg-white dark:bg-zinc-900 h-full shadow-2xl z-10 flex flex-col p-5 overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌱</span>
            <span className="font-extrabold text-zinc-900 dark:text-white">
              AgroNep <span className="text-xs font-normal text-zinc-500">एग्रोनेपाल</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-1.5 pb-16">
          {extraNav.map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-agrogreen-50 dark:bg-agrogreen-950/70 text-agrogreen-700 dark:text-agrogreen-300 font-bold'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                  }`
                }
              >
                <Icon className={`w-4 h-4 ${item.color}`} />
                <span className="flex-1 truncate">{isNepali ? item.labelNe : item.labelEn}</span>
                {item.badge && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-300 font-bold">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
}
