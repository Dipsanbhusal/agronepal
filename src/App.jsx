import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { LocationProvider } from './contexts/LocationContext';
import { FarmProvider } from './contexts/FarmContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { AppLayout } from './components/layout/AppLayout';

// Core Home Page (Immediate Load)
import { HomePage } from './pages/HomePage';

// Lazy-Loaded Pages for optimal performance on mobile networks
const CropsPage = lazy(() => import('./pages/CropsPage').then(m => ({ default: m.CropsPage })));
const CropDetailPage = lazy(() => import('./pages/CropDetailPage').then(m => ({ default: m.CropDetailPage })));
const DiseasesPage = lazy(() => import('./pages/DiseasesPage').then(m => ({ default: m.DiseasesPage })));
const DiseaseDetailPage = lazy(() => import('./pages/DiseaseDetailPage').then(m => ({ default: m.DiseaseDetailPage })));
const WeatherPage = lazy(() => import('./pages/WeatherPage').then(m => ({ default: m.WeatherPage })));
const MarketPage = lazy(() => import('./pages/MarketPage').then(m => ({ default: m.MarketPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage').then(m => ({ default: m.ProgramsPage })));
const LivestockPage = lazy(() => import('./pages/LivestockPage').then(m => ({ default: m.LivestockPage })));
const NewsPage = lazy(() => import('./pages/NewsPage').then(m => ({ default: m.NewsPage })));
const NewsDetailPage = lazy(() => import('./pages/NewsPage').then(m => ({ default: m.NewsDetailPage })));
const AdvisoriesPage = lazy(() => import('./pages/AdvisoriesPage').then(m => ({ default: m.AdvisoriesPage })));
const AskAgroNepPage = lazy(() => import('./pages/AskAgroNepPage').then(m => ({ default: m.AskAgroNepPage })));
const CalendarPage = lazy(() => import('./pages/CalendarPage').then(m => ({ default: m.CalendarPage })));
const CalculatorsPage = lazy(() => import('./pages/CalculatorsPage').then(m => ({ default: m.CalculatorsPage })));
const SoilPage = lazy(() => import('./pages/SoilPage').then(m => ({ default: m.SoilPage })));
const SeedsPage = lazy(() => import('./pages/SeedsPage').then(m => ({ default: m.SeedsPage })));
const FarmManagementPage = lazy(() => import('./pages/FarmManagementPage').then(m => ({ default: m.FarmManagementPage })));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage').then(m => ({ default: m.FavoritesPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then(m => ({ default: m.ProfilePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

function PageLoader() {
  return (
    <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
      <div className="w-10 h-10 rounded-full border-4 border-agrogreen-200 border-t-agrogreen-600 animate-spin" />
      <span className="text-xs font-semibold text-zinc-400">लोड हुँदैछ (Loading)...</span>
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <LocationProvider>
        <FarmProvider>
          <FavoritesProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<AppLayout />}>
                  <Route index element={<HomePage />} />
                  <Route path="crops" element={<Suspense fallback={<PageLoader />}><CropsPage /></Suspense>} />
                  <Route path="crops/:id" element={<Suspense fallback={<PageLoader />}><CropDetailPage /></Suspense>} />
                  <Route path="diseases" element={<Suspense fallback={<PageLoader />}><DiseasesPage /></Suspense>} />
                  <Route path="diseases/:id" element={<Suspense fallback={<PageLoader />}><DiseaseDetailPage /></Suspense>} />
                  <Route path="weather" element={<Suspense fallback={<PageLoader />}><WeatherPage /></Suspense>} />
                  <Route path="market" element={<Suspense fallback={<PageLoader />}><MarketPage /></Suspense>} />
                  <Route path="services" element={<Suspense fallback={<PageLoader />}><ServicesPage /></Suspense>} />
                  <Route path="programs" element={<Suspense fallback={<PageLoader />}><ProgramsPage /></Suspense>} />
                  <Route path="livestock" element={<Suspense fallback={<PageLoader />}><LivestockPage /></Suspense>} />
                  <Route path="news" element={<Suspense fallback={<PageLoader />}><NewsPage /></Suspense>} />
                  <Route path="news/:id" element={<Suspense fallback={<PageLoader />}><NewsDetailPage /></Suspense>} />
                  <Route path="advisory" element={<Suspense fallback={<PageLoader />}><AdvisoriesPage /></Suspense>} />
                  <Route path="ask" element={<Suspense fallback={<PageLoader />}><AskAgroNepPage /></Suspense>} />
                  <Route path="calendar" element={<Suspense fallback={<PageLoader />}><CalendarPage /></Suspense>} />
                  <Route path="calculators" element={<Suspense fallback={<PageLoader />}><CalculatorsPage /></Suspense>} />
                  <Route path="soil" element={<Suspense fallback={<PageLoader />}><SoilPage /></Suspense>} />
                  <Route path="seeds" element={<Suspense fallback={<PageLoader />}><SeedsPage /></Suspense>} />
                  <Route path="farm" element={<Suspense fallback={<PageLoader />}><FarmManagementPage /></Suspense>} />
                  <Route path="favorites" element={<Suspense fallback={<PageLoader />}><FavoritesPage /></Suspense>} />
                  <Route path="profile" element={<Suspense fallback={<PageLoader />}><ProfilePage /></Suspense>} />
                  <Route path="about" element={<Suspense fallback={<PageLoader />}><AboutPage /></Suspense>} />
                  <Route path="*" element={<Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense>} />
                </Route>
              </Routes>
            </BrowserRouter>
          </FavoritesProvider>
        </FarmProvider>
      </LocationProvider>
    </LanguageProvider>
  );
}

export default App;
