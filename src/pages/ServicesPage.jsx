import React, { useState, useMemo } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useLocation } from '../contexts/LocationContext';
import { SERVICES_DATA, SERVICE_CATEGORIES } from '../data/servicesData';
import { Card, Badge, Button } from '../components/common/UIElements';
import { EmptyState } from '../components/common/FeedbackModals';
import {
  Building2,
  Phone,
  Clock,
  MapPin,
  Search,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export function ServicesPage() {
  const { isNepali } = useLanguage();
  const { location } = useLocation();

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter(srv => {
      const matchCategory = activeCategory === 'all' || srv.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        srv.nameNe.toLowerCase().includes(q) ||
        srv.nameEn.toLowerCase().includes(q) ||
        srv.locationNe.toLowerCase().includes(q);

      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'कृषि सेवा केन्द्र तथा प्राविधिक सम्पर्क' : 'Agricultural Services Directory'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'कृषि ज्ञान केन्द्र, भेटेरिनरी अस्पताल, माटो परीक्षण प्रयोगशाला, बीउ-मल बिक्रेता र किसान सहकारीहरूको फोन नम्बर र ठेगाना।'
            : 'Find verified contacts for government Krishi Gyan Kendra, veterinary offices, soil labs, and certified agro-dealers.'}
        </p>
      </div>

      {/* Categories & Search */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {SERVICE_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-agrogreen-600 text-white shadow-sm'
                  : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 border border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {isNepali ? cat.nameNe : cat.nameEn}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64 flex-shrink-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isNepali ? 'कार्यालय वा स्थान खोज्नुहोस्...' : 'Search center or place...'}
            className="w-full bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
        </div>
      </div>

      {/* Services Grid */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredServices.map(srv => (
            <Card key={srv.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white leading-snug">
                      {isNepali ? srv.nameNe : srv.nameEn}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-agrogreen-600 flex-shrink-0" />
                      <span>{isNepali ? srv.locationNe : srv.locationEn}</span>
                    </div>
                  </div>
                  {srv.verified && (
                    <Badge variant="green" size="xs">
                      <ShieldCheck className="w-3 h-3 mr-1 text-agrogreen-600" />
                      {isNepali ? 'प्रमाणित' : 'Verified'}
                    </Badge>
                  )}
                </div>

                {/* Opening Hours & Distance */}
                <div className="mt-3 flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{srv.openingHours}</span>
                  </div>
                </div>

                {/* Services Pills */}
                <div className="mt-3">
                  <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
                    {isNepali ? 'उपलब्ध सेवाहरू:' : 'Services:'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(isNepali ? srv.servicesOfferedNe : srv.servicesOfferedEn).map((service, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Call and Action Bar */}
              <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                <a
                  href={`tel:${srv.phone}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agrogreen-600 hover:bg-agrogreen-700 text-white font-bold text-xs shadow-sm transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{srv.phone}</span>
                </a>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(srv.nameNe)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 hover:text-agrogreen-600 dark:text-zinc-400 dark:hover:text-zinc-200 transition"
                >
                  <span>{isNepali ? 'नक्सामा हेर्नुहोस्' : 'Google Maps'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Building2}
          title={isNepali ? 'कुनै सेवा केन्द्र फेला परेन' : 'No centers found'}
          description={isNepali ? 'कृपया अर्को वर्ग वा खोज शब्द प्रयोग गर्नुहोस्।' : 'Try selecting another category.'}
          actionText={isNepali ? 'सबै सेवा देखाउनुहोस्' : 'Show all'}
          onAction={() => {
            setActiveCategory('all');
            setSearchQuery('');
          }}
        />
      )}
    </div>
  );
}
