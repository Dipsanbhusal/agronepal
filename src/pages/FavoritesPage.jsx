import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { CROPS_DATA } from '../data/cropsData';
import { DISEASES_DATA } from '../data/diseasesData';
import { Card, Badge, Button } from '../components/common/UIElements';
import { EmptyState } from '../components/common/FeedbackModals';
import { Bookmark, Sprout, Bug, ChevronRight, Trash2 } from 'lucide-react';

export function FavoritesPage() {
  const { isNepali } = useLanguage();
  const { favorites, toggleFavorite } = useFavorites();

  const savedCropIds = favorites.crops || [];
  const savedDiseaseIds = favorites.diseases || [];

  const savedCrops = CROPS_DATA.filter(c => savedCropIds.includes(c.id));
  const savedDiseases = DISEASES_DATA.filter(d => savedDiseaseIds.includes(d.id));

  const totalSaved = savedCrops.length + savedDiseases.length;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'मेरो सुरक्षित सामग्री (Saved Items)' : 'Bookmarked Farm Content'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'तपाईंले पछि हेर्नका लागि बुकमार्क गर्नुभएका बालीहरू तथा रोग नियन्त्रण विधिहरू।'
            : 'Access quick offline-friendly shortcuts to your saved crops and disease guides.'}
        </p>
      </div>

      {totalSaved === 0 ? (
        <EmptyState
          icon={Bookmark}
          title={isNepali ? 'कुनै सामग्री सुरक्षित गरिएको छैन' : 'No saved items yet'}
          description={isNepali ? 'बाली वा रोग विवरण पृष्ठमा गएर बुकमार्क आइकन थिच्नुहोस्।' : 'Bookmark crops or diseases to view them here.'}
          actionText={isNepali ? 'बाली सूची हेर्नुहोस्' : 'Browse Crops'}
          onAction={() => window.location.assign('/crops')}
        />
      ) : (
        <div className="space-y-6">
          
          {/* Saved Crops */}
          {savedCrops.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                <Sprout className="w-4 h-4 text-agrogreen-600" />
                <span>{isNepali ? 'सुरक्षित गरिएका बालीहरू' : 'Saved Crops'} ({savedCrops.length})</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {savedCrops.map(crop => (
                  <Card key={crop.id} className="p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="text-3xl">{crop.icon}</span>
                          <div>
                            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                              {isNepali ? crop.nameNe : crop.nameEn}
                            </h3>
                            <span className="text-xs text-zinc-400">{crop.scientificName}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleFavorite('crops', crop.id)}
                          className="text-zinc-400 hover:text-red-500 p-1"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                      <Badge variant="green" size="xs">{isNepali ? crop.badgeNe : crop.badgeEn}</Badge>
                      <Link to={`/crops/${crop.id}`} className="text-xs font-semibold text-agrogreen-600 flex items-center gap-1">
                        <span>{isNepali ? 'हेर्नुहोस्' : 'View'}</span>
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Saved Diseases */}
          {savedDiseases.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                <Bug className="w-4 h-4 text-amber-600" />
                <span>{isNepali ? 'सुरक्षित गरिएका रोग तथा कीराहरू' : 'Saved Diseases'} ({savedDiseases.length})</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {savedDiseases.map(disease => (
                  <Card key={disease.id} className="p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                            {isNepali ? disease.nameNe : disease.nameEn}
                          </h3>
                          <span className="text-xs text-zinc-400 italic">{disease.pathogen}</span>
                        </div>
                        <button
                          onClick={() => toggleFavorite('diseases', disease.id)}
                          className="text-zinc-400 hover:text-red-500 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 line-clamp-2">
                        {isNepali ? disease.symptomsNe[0] : disease.symptomsEn[0]}
                      </p>
                    </div>

                    <div className="mt-4 pt-2 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
                      <Link to={`/diseases/${disease.id}`} className="text-xs font-semibold text-agrogreen-600 flex items-center gap-1">
                        <span>{isNepali ? 'उपचार विधि' : 'Remedies'}</span>
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
