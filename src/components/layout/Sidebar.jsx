import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  Home,
  Sprout,
  Bug,
  CloudSun,
  TrendingUp,
  Building2,
  Award,
  Beef,
  Newspaper,
  BotMessageSquare,
  Calendar,
  Calculator,
  Layers,
  Sparkles,
  Tractor,
  Bookmark,
  User,
  Info,
  Flame
} from 'lucide-react';

export function Sidebar() {
  const { isNepali } = useLanguage();

  const primaryNav = [
    { to: '/', labelNe: 'गृहपृष्ठ', labelEn: 'Home', icon: Home },
    { to: '/crops', labelNe: 'बाली उत्पादन', labelEn: 'Crops', icon: Sprout },
    { to: '/diseases', labelNe: 'रोग तथा कीरा', labelEn: 'Disease & Pest', icon: Bug },
    { to: '/weather', labelNe: 'मौसम पूर्वानुमान', labelEn: 'Weather', icon: CloudSun },
    { to: '/market', labelNe: 'बजार मूल्य', labelEn: 'Market Prices', icon: TrendingUp },
    { to: '/ask', labelNe: 'AgroNep AI सहायक', labelEn: 'Ask AI Assistant', icon: BotMessageSquare, highlight: true },
    { to: '/advisory', labelNe: 'कृषि सल्लाह', labelEn: 'Farm Advisory', icon: Flame },
  ];

  const toolsNav = [
    { to: '/calendar', labelNe: 'कृषि पात्रो', labelEn: 'Krishi Patro', icon: Calendar },
    { to: '/calculators', labelNe: 'कृषि क्याल्कुलेटर', labelEn: 'Agri Calculators', icon: Calculator },
    { to: '/farm', labelNe: 'मेरो खेतबारी', labelEn: 'My Farm Logbook', icon: Tractor },
    { to: '/soil', labelNe: 'माटो तथा पोषण', labelEn: 'Soil & Nutrition', icon: Layers },
    { to: '/seeds', labelNe: 'बीउ जानकारी', labelEn: 'Certified Seeds', icon: Sparkles },
    { to: '/services', labelNe: 'कृषि सेवा केन्द्र', labelEn: 'Agri Services', icon: Building2 },
    { to: '/programs', labelNe: 'सरकारी अनुदान', labelEn: 'Govt Programs', icon: Award },
    { to: '/livestock', labelNe: 'पशुपालन', labelEn: 'Livestock', icon: Beef },
    { to: '/news', labelNe: 'कृषि समाचार', labelEn: 'Agri News', icon: Newspaper },
  ];

  const bottomNav = [
    { to: '/favorites', labelNe: 'सुरक्षित सामग्री', labelEn: 'Saved Items', icon: Bookmark },
    { to: '/profile', labelNe: 'किसान प्रोफाइल', labelEn: 'Farmer Profile', icon: User },
    { to: '/about', labelNe: 'हाम्रो बारेमा', labelEn: 'About AgroNep', icon: Info },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
      isActive
        ? 'bg-agrogreen-50 dark:bg-agrogreen-950/60 text-agrogreen-700 dark:text-agrogreen-300 font-semibold shadow-sm'
        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 hover:text-zinc-900 dark:hover:text-zinc-200'
    }`;

  return (
    <aside className="w-64 flex-shrink-0 hidden lg:block sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-zinc-200/80 dark:border-zinc-800 p-4 bg-white/50 dark:bg-zinc-900/30">
      
      {/* Primary Navigation */}
      <div className="space-y-1">
        <p className="px-3 text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
          {isNepali ? 'मुख्य सेवाहरू' : 'Main Services'}
        </p>
        {primaryNav.map(item => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              <Icon className={`w-4 h-4 ${item.highlight ? 'text-agrogreen-600 dark:text-agrogreen-400' : ''}`} />
              <span className="truncate">{isNepali ? item.labelNe : item.labelEn}</span>
              {item.highlight && (
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-agrogreen-100 dark:bg-agrogreen-900 text-agrogreen-800 dark:text-agrogreen-300 font-bold">
                  AI
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Tools & Directories */}
      <div className="mt-6 space-y-1">
        <p className="px-3 text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
          {isNepali ? 'उपकरण तथा निर्देशिका' : 'Tools & Guides'}
        </p>
        {toolsNav.map(item => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              <Icon className="w-4 h-4" />
              <span className="truncate">{isNepali ? item.labelNe : item.labelEn}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Settings & Profile */}
      <div className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-zinc-800 space-y-1">
        {bottomNav.map(item => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              <Icon className="w-4 h-4" />
              <span className="truncate">{isNepali ? item.labelNe : item.labelEn}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Trust Notice */}
      <div className="mt-8 p-3 rounded-2xl bg-zinc-100/80 dark:bg-zinc-800/50 text-[11px] text-zinc-500 dark:text-zinc-400 text-center">
        <p className="font-semibold text-zinc-700 dark:text-zinc-300">🌱 AgroNep Nepal</p>
        <p className="mt-0.5">{isNepali ? 'नेपाली कृषकको डिजिटल साथी' : "Nepal Farmer's Digital Companion"}</p>
      </div>
    </aside>
  );
}
