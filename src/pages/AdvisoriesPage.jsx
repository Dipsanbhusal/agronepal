import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { ADVISORIES_DATA } from '../data/advisoriesData';
import { Card, Badge } from '../components/common/UIElements';
import { Flame, Calendar, Info, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AdvisoriesPage() {
  const { isNepali } = useLanguage();
  const [filterUrgency, setFilterUrgency] = useState('all');

  const filteredAdvisories = ADVISORIES_DATA.filter(adv => {
    if (filterUrgency === 'all') return true;
    return adv.urgency === filterUrgency;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'आजको मुख्य कृषि सल्लाह तथा सूचना' : 'Current Agricultural Advisories'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'मौसम र बालीको वर्तमान अवस्था अनुसार नेपाल कृषि अनुसन्धान परिषद् (NARC) का विज्ञहरूको आधिकारिक निर्देशन।'
            : 'Operational technical guidance aligned with monsoonal rhythms and crop phenological stages.'}
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-zinc-400">{isNepali ? 'प्राथमिकता:' : 'Priority:'}</span>
        {[
          { id: 'all', labelNe: 'सबै सल्लाह', labelEn: 'All' },
          { id: 'critical', labelNe: 'अति जरुरी (Critical)', labelEn: 'Critical' },
          { id: 'high', labelNe: 'महत्वपूर्ण (High)', labelEn: 'High' },
          { id: 'medium', labelNe: 'सामान्य (Medium)', labelEn: 'Medium' }
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilterUrgency(f.id)}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
              filterUrgency === f.id
                ? 'bg-agrogreen-600 text-white'
                : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700'
            }`}
          >
            {isNepali ? f.labelNe : f.labelEn}
          </button>
        ))}
      </div>

      {/* Advisories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAdvisories.map(adv => (
          <Card key={adv.id} className="p-5 flex flex-col justify-between border-l-4 border-l-agrogreen-600">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{adv.icon}</span>
                  <span className="text-xs font-bold text-agrogreen-700 dark:text-agrogreen-400">
                    {isNepali ? adv.cropNameNe : adv.cropNameEn}
                  </span>
                </div>
                <Badge variant={adv.urgency === 'critical' ? 'red' : adv.urgency === 'high' ? 'amber' : 'green'} size="xs">
                  {adv.urgency === 'critical' ? (isNepali ? 'अति जरुरी' : 'Critical') :
                   adv.urgency === 'high' ? (isNepali ? 'महत्वपूर्ण' : 'High') : (isNepali ? 'मौसमी' : 'Routine')}
                </Badge>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white leading-snug">
                {isNepali ? adv.titleNe : adv.titleEn}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-2.5 leading-relaxed">
                {isNepali ? adv.adviceNe : adv.adviceEn}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
              <span>{adv.date} • {adv.seasonNe}</span>
              <span className="truncate max-w-[160px]">{adv.source}</span>
            </div>
          </Card>
        ))}
      </div>

    </div>
  );
}
