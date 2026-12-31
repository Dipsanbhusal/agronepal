import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { LIVESTOCK_DATA } from '../data/livestockData';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  Beef,
  Home,
  Utensils,
  Syringe,
  AlertCircle,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export function LivestockPage() {
  const { isNepali } = useLanguage();
  const [selectedLivestockId, setSelectedLivestockId] = useState(LIVESTOCK_DATA[0].id);

  const selectedItem = LIVESTOCK_DATA.find(item => item.id === selectedLivestockId) || LIVESTOCK_DATA[0];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'पशुपालन तथा मत्स्यपालन निर्देशिका' : 'Livestock & Aquaculture Guide'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'गाईभैँसी, बाख्रा, कुखुरा, बंगुर र माछापालनका उन्नत जातहरू, खोर व्यवस्थापन, सन्तुलित दाना र खोप तालिका।'
            : 'Comprehensive management guides for dairy cattle, commercial goats, poultry, swine, and freshwater aquaculture.'}
        </p>
      </div>

      {/* Animal Selection Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {LIVESTOCK_DATA.map(item => (
          <button
            key={item.id}
            onClick={() => setSelectedLivestockId(item.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              selectedLivestockId === item.id
                ? 'bg-agrogreen-600 text-white shadow-sm'
                : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{isNepali ? item.nameNe : item.nameEn}</span>
          </button>
        ))}
      </div>

      {/* Active Livestock Detail Card */}
      <Card className="p-6 sm:p-8 space-y-6">
        
        {/* Title & Summary */}
        <div className="flex items-center gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
          <span className="text-5xl">{selectedItem.icon}</span>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
              {isNepali ? selectedItem.nameNe : selectedItem.nameEn}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-1">
              {isNepali ? selectedItem.summaryNe : selectedItem.summaryEn}
            </p>
          </div>
        </div>

        {/* 1. Breeds */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Beef className="w-4 h-4 text-agrogreen-600" />
            <span>{isNepali ? 'उन्नत तथा स्थानीय जातहरू (Breeds)' : 'Breeds & Genetics'}</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
            {selectedItem.breedsNe.map((breed, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 font-medium text-zinc-700 dark:text-zinc-300">
                • {breed}
              </div>
            ))}
          </div>
        </section>

        {/* 2. Shed / Housing */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Home className="w-4 h-4 text-blue-600" />
            <span>{isNepali ? 'गोठ वा खोर व्यवस्थापन (Housing)' : 'Housing & Shed'}</span>
          </h3>
          <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
            {selectedItem.housingNe.map((h, idx) => (
              <li key={idx} className="p-2.5 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30">
                {h}
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Feed & Nutrition */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Utensils className="w-4 h-4 text-amber-600" />
            <span>{isNepali ? 'सन्तुलित आहार तथा दाना (Feed & Nutrition)' : 'Feeds & Fodder'}</span>
          </h3>
          <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
            {selectedItem.feedingNe.map((f, idx) => (
              <li key={idx} className="p-2.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30">
                {f}
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Vaccination Schedule Table */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Syringe className="w-4 h-4 text-red-600" />
            <span>{isNepali ? 'अनिवार्य खोप तालिका (Vaccination Schedule)' : 'Vaccination Schedule'}</span>
          </h3>
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 dark:bg-zinc-800 text-zinc-500 uppercase">
                <tr>
                  <th className="p-3 font-bold">{isNepali ? 'रोगको नाम' : 'Disease'}</th>
                  <th className="p-3 font-bold">{isNepali ? 'लगाउने समय' : 'Timing'}</th>
                  <th className="p-3 font-bold">{isNepali ? 'खोपको नाम' : 'Vaccine'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-medium">
                {selectedItem.vaccinationScheduleNe.map((vac, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                    <td className="p-3 font-bold text-zinc-900 dark:text-zinc-100">{vac.diseaseNe}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-300">{vac.timingNe}</td>
                    <td className="p-3 font-mono text-agrogreen-600 dark:text-agrogreen-400">{vac.vaccineNe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Common Diseases */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-orange-600" />
            <span>{isNepali ? 'सामान्य रोग तथा उपचार विधि' : 'Common Diseases & Treatment'}</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selectedItem.commonDiseasesNe.map((dis, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-xs">
                <h4 className="font-bold text-zinc-900 dark:text-white">{dis.nameNe}</h4>
                <p className="text-zinc-600 dark:text-zinc-400 mt-1"><strong>{isNepali ? 'लक्षण:' : 'Symptoms:'}</strong> {dis.symptomNe}</p>
                <p className="text-zinc-700 dark:text-zinc-300 mt-1.5 font-medium"><strong>{isNepali ? 'उपचार:' : 'Control:'}</strong> {dis.controlNe}</p>
              </div>
            ))}
          </div>
        </section>

      </Card>

    </div>
  );
}
