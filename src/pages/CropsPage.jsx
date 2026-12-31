import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { CROPS_DATA, CROP_CATEGORIES } from '../data/cropsData';
import { Card, Badge, Button } from '../components/common/UIElements';
import { EmptyState } from '../components/common/FeedbackModals';
import { Search, Sprout, ChevronRight, Bookmark } from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';

export function CropsPage() {
  const { isNepali } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const { isFavorite, toggleFavorite } = useFavorites();

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredCrops = useMemo(() => {
    return CROPS_DATA.filter(crop => {
      const matchCategory = activeCategory === 'all' || crop.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        crop.nameNe.toLowerCase().includes(q) ||
        crop.nameEn.toLowerCase().includes(q) ||
        crop.scientificName.toLowerCase().includes(q) ||
        crop.summaryNe.toLowerCase().includes(q);

      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'बाली उत्पादन तथा खेती प्रविधि' : 'Crop Library & Production Guides'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'नेपालका प्रमुख अन्नबाली, तरकारी, फलफूल र नगदे बालीको पूर्ण उत्पादन विधि, मलखाद, बीउ र सिंचाइ तालिका।'
            : 'Comprehensive cultivation manuals, seed rates, fertilizer regimes, and management timelines.'}
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {CROP_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-agrogreen-600 text-white shadow-sm'
                  : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 border border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {isNepali ? cat.nameNe : cat.nameEn}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72 flex-shrink-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isNepali ? 'बाली वा जात खोज्नुहोस्...' : 'Search crop name...'}
            className="w-full bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 rounded-xl pl-9 pr-4 py-2 text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
        </div>
      </div>

      {/* Crops Count */}
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>
          {isNepali ? `कूल ${filteredCrops.length} वटा बाली उपलब्ध` : `Showing ${filteredCrops.length} crops`}
        </span>
      </div>

      {/* Crop Cards Grid */}
      {filteredCrops.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCrops.map(crop => {
            const saved = isFavorite('crops', crop.id);
            return (
              <Card key={crop.id} className="flex flex-col justify-between group">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl group-hover:scale-110 transition-transform select-none">
                        {crop.icon}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                          {isNepali ? crop.nameNe : crop.nameEn}
                        </h3>
                        <p className="text-xs text-zinc-400 italic">
                          {crop.scientificName}
                        </p>
                      </div>
                    </div>
                    
                    {/* Bookmark Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        toggleFavorite('crops', crop.id);
                      }}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-agrogreen-600 transition"
                      title="Bookmark"
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-agrogreen-600 text-agrogreen-600' : ''}`} />
                    </button>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-3 line-clamp-2 leading-relaxed">
                    {isNepali ? crop.summaryNe : crop.summaryEn}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] bg-zinc-50 dark:bg-zinc-800/40 p-2.5 rounded-xl">
                    <div>
                      <span className="text-zinc-400 block">{isNepali ? 'अवधि:' : 'Duration:'}</span>
                      <span className="font-semibold text-zinc-700 dark:text-zinc-300">{crop.durationDays}</span>
                    </div>
                    <div>
                      <span className="text-zinc-400 block">{isNepali ? 'उचाइ:' : 'Altitude:'}</span>
                      <span className="font-semibold text-zinc-700 dark:text-zinc-300">{crop.altitude}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                  <Badge variant="green" size="xs">
                    {isNepali ? crop.badgeNe : crop.badgeEn}
                  </Badge>
                  <Link
                    to={`/crops/${crop.id}`}
                    className="text-xs font-semibold text-agrogreen-600 hover:text-agrogreen-700 dark:text-agrogreen-400 flex items-center gap-1"
                  >
                    <span>{isNepali ? 'खेती प्रविधि' : 'Full Guide'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={Sprout}
          title={isNepali ? 'कुनै बाली फेला परेन' : 'No crops found'}
          description={isNepali ? 'तपाईंले खोज्नुभएको शब्दसँग मिल्ने बाली छैन।' : 'Try searching with a different crop name.'}
          actionText={isNepali ? 'सबै बाली हेर्नुहोस्' : 'Reset search'}
          onAction={() => {
            setSearchQuery('');
            setActiveCategory('all');
          }}
        />
      )}
    </div>
  );
}
