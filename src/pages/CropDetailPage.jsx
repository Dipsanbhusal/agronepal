import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { CROPS_DATA } from '../data/cropsData';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  ArrowLeft,
  Bookmark,
  Share2,
  Calendar,
  CloudSun,
  Layers,
  Sprout,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Calculator,
  ChevronRight
} from 'lucide-react';

export function CropDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isNepali } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();

  const crop = CROPS_DATA.find(c => c.id === id);

  const [copied, setCopied] = useState(false);

  if (!crop) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-200">
          {isNepali ? 'बाली फेला परेन' : 'Crop not found'}
        </h2>
        <Button variant="primary" size="sm" onClick={() => navigate('/crops')} className="mt-4">
          {isNepali ? 'बाली सूचीमा फर्कनुहोस्' : 'Back to crops'}
        </Button>
      </div>
    );
  }

  const saved = isFavorite('crops', crop.id);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${crop.nameNe} खेती - AgroNep`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Back button & Action Toolbar */}
      <div className="flex items-center justify-between">
        <Link
          to="/crops"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-600 hover:text-agrogreen-600 dark:text-zinc-400 dark:hover:text-zinc-200 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isNepali ? 'बाली सूची' : 'Back to crops'}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 transition text-xs font-semibold flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">{copied ? (isNepali ? 'कपी गरियो!' : 'Copied!') : (isNepali ? 'साझा' : 'Share')}</span>
          </button>

          <button
            onClick={() => toggleFavorite('crops', crop.id)}
            className={`p-2 rounded-xl border transition text-xs font-semibold flex items-center gap-1.5 ${
              saved
                ? 'border-agrogreen-600 bg-agrogreen-50 dark:bg-agrogreen-950/60 text-agrogreen-700 dark:text-agrogreen-300'
                : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-agrogreen-600' : ''}`} />
            <span className="hidden sm:inline">{saved ? (isNepali ? 'सुरक्षित' : 'Saved') : (isNepali ? 'सुरक्षित' : 'Save')}</span>
          </button>
        </div>
      </div>

      {/* Hero Header Card */}
      <Card className="bg-gradient-to-br from-agrogreen-50/50 via-white to-white dark:from-agrogreen-950/20 dark:via-zinc-900 dark:to-zinc-900 border-agrogreen-100 dark:border-zinc-800">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
          <div className="w-20 h-20 rounded-3xl bg-white dark:bg-zinc-800 shadow-md border border-agrogreen-100 dark:border-zinc-700 flex items-center justify-center text-5xl flex-shrink-0">
            {crop.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <Badge variant="green" size="xs">
                {isNepali ? crop.badgeNe : crop.badgeEn}
              </Badge>
              <span className="text-xs text-zinc-400 italic">
                {crop.scientificName}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
              {isNepali ? `${crop.nameNe} खेती` : `${crop.nameEn} Cultivation`}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed">
              {isNepali ? crop.summaryNe : crop.summaryEn}
            </p>
          </div>
        </div>

        {/* Quick specs grid */}
        <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60">
            <span className="text-zinc-400 block">{isNepali ? 'उपयुक्त उचाइ' : 'Altitude'}</span>
            <span className="font-bold text-zinc-800 dark:text-zinc-200 mt-0.5 block">{crop.altitude}</span>
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60">
            <span className="text-zinc-400 block">{isNepali ? 'बाली अवधि' : 'Duration'}</span>
            <span className="font-bold text-zinc-800 dark:text-zinc-200 mt-0.5 block">{crop.durationDays}</span>
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60">
            <span className="text-zinc-400 block">{isNepali ? 'सिजन / मौसम' : 'Season'}</span>
            <span className="font-bold text-zinc-800 dark:text-zinc-200 mt-0.5 block truncate">{isNepali ? crop.seasonsNe : crop.seasonsEn}</span>
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60">
            <span className="text-zinc-400 block">{isNepali ? 'अनुमानित उत्पादन' : 'Expected Yield'}</span>
            <span className="font-bold text-agrogreen-600 dark:text-agrogreen-400 mt-0.5 block truncate">{isNepali ? crop.expectedYieldNe : crop.expectedYieldEn}</span>
          </div>
        </div>
      </Card>

      {/* Section 1: हावापानी र माटो */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-agrogreen-600" />
          <span>{isNepali ? 'उपयुक्त हावापानी तथा माटो' : 'Climate & Soil Requirements'}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
              {isNepali ? 'हावापानी' : 'Climate'}
            </h4>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {isNepali ? crop.climateNe : crop.climateEn}
            </p>
          </Card>
          <Card>
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
              {isNepali ? 'माटोको किसिम र pH' : 'Soil & pH'}
            </h4>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {isNepali ? crop.soilNe : crop.soilEn}
            </p>
          </Card>
        </div>
      </section>

      {/* Section 2: सिफारिस गरिएका उन्नत जात तथा बीउ दर */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Sprout className="w-5 h-5 text-agrogreen-600" />
          <span>{isNepali ? 'सिफारिस गरिएका जात र बीउ दर' : 'Varieties & Seed Rate'}</span>
        </h2>
        <Card className="space-y-3">
          <div className="p-3 rounded-xl bg-agrogreen-50/70 dark:bg-agrogreen-950/40 border border-agrogreen-200 dark:border-agrogreen-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-agrogreen-900 dark:text-agrogreen-200">
              {isNepali ? 'आवश्यक बीउ दर:' : 'Seed Rate:'}
            </span>
            <span className="text-xs sm:text-sm font-bold text-agrogreen-700 dark:text-agrogreen-300">
              {isNepali ? crop.seedRateNe : crop.seedRateEn}
            </span>
          </div>

          <div>
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              {isNepali ? 'नेपालका लागि उपयुक्त जातहरू' : 'Recommended Varieties'}
            </h4>
            <div className="flex flex-wrap gap-2">
              {(isNepali ? crop.recommendedVarietiesNe : crop.recommendedVarietiesEn)?.map((v, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </section>

      {/* Section 3: मलखाद व्यवस्थापन */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-agrogreen-600" />
            <span>{isNepali ? 'मल व्यवस्थापन (प्रति रोपनी)' : 'Fertilizer Regime'}</span>
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/calculators')}
            className="text-xs"
          >
            <Calculator className="w-3.5 h-3.5 mr-1" />
            {isNepali ? 'मल क्याल्कुलेटर' : 'Calculator'}
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {crop.fertilizer.compost && (
            <Card className="p-3.5">
              <span className="text-xs text-zinc-400 block font-semibold">{isNepali ? 'कम्पोस्ट / गोबर मल' : 'Organic Manure'}</span>
              <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mt-0.5">{crop.fertilizer.compost}</p>
            </Card>
          )}
          {crop.fertilizer.dap && (
            <Card className="p-3.5">
              <span className="text-xs text-zinc-400 block font-semibold">डी.ए.पी. (DAP)</span>
              <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mt-0.5">{crop.fertilizer.dap}</p>
            </Card>
          )}
          {crop.fertilizer.urea && (
            <Card className="p-3.5">
              <span className="text-xs text-zinc-400 block font-semibold">युरिया मल (Urea)</span>
              <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mt-0.5">{crop.fertilizer.urea}</p>
            </Card>
          )}
          {crop.fertilizer.potash && (
            <Card className="p-3.5">
              <span className="text-xs text-zinc-400 block font-semibold">पोटास मल (MOP)</span>
              <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mt-0.5">{crop.fertilizer.potash}</p>
            </Card>
          )}
        </div>
      </section>

      {/* Section 4: खेतीको चरणबद्ध टाइमलाइन (Timeline) */}
      {crop.timeline && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-agrogreen-600" />
            <span>{isNepali ? 'खेतीको चरणबद्ध क्यालेन्डर' : 'Cultivation Timeline'}</span>
          </h2>

          <Card className="p-5 sm:p-6">
            <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-agrogreen-200 dark:before:bg-zinc-800">
              {crop.timeline.map((step, idx) => (
                <div key={idx} className="relative flex items-start gap-4">
                  <div className="w-7 h-7 rounded-full bg-agrogreen-600 text-white flex items-center justify-center text-xs font-bold ring-4 ring-white dark:ring-zinc-900 flex-shrink-0 z-10">
                    {step.step}
                  </div>
                  <div className="flex-1 -mt-0.5">
                    <h4 className="text-sm font-bold text-zinc-900 dark:text-white">
                      {isNepali ? step.titleNe : step.titleEn}
                    </h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">
                      {step.descNe}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>
      )}

      {/* Section 5: Ask AI about this Crop */}
      <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/20 border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-4 p-5">
        <div>
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
            {isNepali ? `${crop.nameNe} खेती सम्बन्धी केही सोध्नु छ?` : `Questions about ${crop.nameEn}?`}
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-0.5">
            {isNepali ? 'AgroNep AI सहायकसँग सिधै कुराकानी गर्नुहोस्।' : 'Ask our simulated agronomist directly.'}
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate('/ask')}
          className="flex-shrink-0 bg-emerald-700 hover:bg-emerald-800"
        >
          {isNepali ? 'सोध्नुहोस्' : 'Chat Now'} →
        </Button>
      </Card>

    </div>
  );
}
