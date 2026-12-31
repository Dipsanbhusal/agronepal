import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { SEEDS_DATA } from '../data/seedsData';
import { Card, Badge, Button } from '../components/common/UIElements';
import { Search, Sparkles, CheckCircle2, ShieldCheck, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export function SeedsPage() {
  const { isNepali } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSeeds = SEEDS_DATA.filter(s => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      s.varietyNe.toLowerCase().includes(q) ||
      s.varietyEn.toLowerCase().includes(q) ||
      s.cropNe.toLowerCase().includes(q) ||
      s.recommendedRegionNe.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'प्रमाणित बीउ बिजन जानकारी (Certified Seeds)' : 'Certified Seed Varieties'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'राष्ट्रिय बीउ बिजन बोर्ड तथा नार्क (NARC) द्वारा दर्ता एवं सिफारिस गरिएका उन्नत तथा हाइब्रिड बीउहरूको आधिकारिक विवरण।'
            : 'Explore officially registered crop cultivars, disease tolerance profiles, maturity durations, and yield potential.'}
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isNepali ? 'जात वा बालीको नाम खोज्नुहोस् (उदा. खुमल, जनकदेव)...' : 'Search variety name...'}
          className="w-full bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 rounded-xl pl-9 pr-4 py-2.5 text-xs sm:text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
        />
        <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
      </div>

      {/* Seed Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSeeds.map(seed => (
          <Card key={seed.id} className="p-5 sm:p-6 space-y-3.5 flex flex-col justify-between border-t-4 border-t-agrogreen-600">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="green" size="xs">
                      {seed.cropNe} ({seed.categoryNe})
                    </Badge>
                    <span className="text-xs text-zinc-400 font-medium">{seed.durationDays}</span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {seed.varietyNe} <span className="text-xs font-normal text-zinc-400">({seed.varietyEn})</span>
                  </h3>
                </div>
              </div>

              <div className="space-y-2 mt-3 text-xs sm:text-sm">
                <div>
                  <strong className="text-zinc-700 dark:text-zinc-300 block mb-0.5">{isNepali ? 'सिफारिस क्षेत्र:' : 'Region:'}</strong>
                  <p className="text-zinc-600 dark:text-zinc-400">{seed.recommendedRegionNe}</p>
                </div>

                <div>
                  <strong className="text-zinc-700 dark:text-zinc-300 block mb-0.5">{isNepali ? 'मुख्य विशेषता:' : 'Traits:'}</strong>
                  <p className="text-zinc-600 dark:text-zinc-400">{seed.characteristicsNe}</p>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">{isNepali ? 'रोग सहनशीलता:' : 'Disease Tolerance:'}</span>
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">{seed.diseaseToleranceNe}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">{isNepali ? 'उत्पादन क्षमता:' : 'Yield Potential:'}</span>
                    <span className="font-bold text-agrogreen-600 dark:text-agrogreen-400">{seed.yieldPotentialNe}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
              <span className="truncate max-w-[200px]">{seed.breederOrganization}</span>
              <Link
                to={`/crops/${seed.cropId}`}
                className="text-agrogreen-600 dark:text-agrogreen-400 font-semibold hover:underline"
              >
                {isNepali ? 'बाली प्रविधि' : 'Crop guide'} →
              </Link>
            </div>
          </Card>
        ))}
      </div>

    </div>
  );
}
