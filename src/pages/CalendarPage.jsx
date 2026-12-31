import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { KRISHI_PATRO_MONTHS } from '../data/calendarData';
import { Card, Badge, Button } from '../components/common/UIElements';
import { Calendar, Sprout, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CalendarPage() {
  const { isNepali } = useLanguage();

  const [activeMonthIdx, setActiveMonthIdx] = useState(4); // Default to Bhadra (index 4)
  const [regionFilter, setRegionFilter] = useState('all');

  const currentMonth = KRISHI_PATRO_MONTHS[activeMonthIdx];

  const filteredTasks = currentMonth.tasks.filter(t => {
    if (regionFilter === 'all') return true;
    return t.regionNe.includes(regionFilter);
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'कृषि पात्रो (Krishi Patro)' : 'Farming Operations Calendar'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? '१२ महिनाका खेती कार्यहरू: कुन महिनामा कुन बाली रोप्ने, गोड्ने, मल हाल्ने र स्याहार्ने सम्पूर्ण क्यालेन्डर।'
            : 'Month-by-month agricultural roadmap across Terai, mid-hills, and high-altitude valleys.'}
        </p>
      </div>

      {/* 12 Months Horizontal Selector */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 pt-1">
        {KRISHI_PATRO_MONTHS.map((m, idx) => {
          const isActive = idx === activeMonthIdx;
          return (
            <button
              key={m.id}
              onClick={() => setActiveMonthIdx(idx)}
              className={`flex flex-col items-center justify-center min-w-[76px] sm:min-w-[88px] py-2.5 px-3 rounded-2xl transition-all ${
                isActive
                  ? 'bg-agrogreen-600 text-white shadow-md scale-105 font-bold'
                  : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <span className="text-sm sm:text-base">{m.monthNe}</span>
              <span className={`text-[10px] mt-0.5 ${isActive ? 'text-agrogreen-100' : 'text-zinc-400'}`}>
                {m.seasonNe.split('/')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Current Month Active Overview Banner */}
      <Card className="p-6 bg-gradient-to-r from-agrogreen-50/70 via-white to-white dark:from-zinc-900 dark:to-zinc-900 border-agrogreen-200 dark:border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-agrogreen-100 dark:bg-agrogreen-950 text-agrogreen-800 dark:text-agrogreen-300 text-xs font-bold mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{currentMonth.monthNe} ({currentMonth.monthEn})</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
              {isNepali ? `${currentMonth.monthNe} महिनाको मुख्य कृषि कार्य` : `Key Operations for ${currentMonth.monthEn}`}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-1 max-w-2xl leading-relaxed">
              {currentMonth.highlightsNe}
            </p>
          </div>

          {/* Region filter chips */}
          <div className="flex items-center gap-1.5 flex-wrap self-start sm:self-auto">
            {[
              { id: 'all', labelNe: 'सबै क्षेत्र' },
              { id: 'तराई', labelNe: 'तराई' },
              { id: 'पहाड', labelNe: 'पहाड' },
            ].map(rf => (
              <button
                key={rf.id}
                onClick={() => setRegionFilter(rf.id)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold transition ${
                  regionFilter === rf.id
                    ? 'bg-agrogreen-700 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                }`}
              >
                {rf.labelNe}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Detailed Monthly Tasks List */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-zinc-900 dark:text-white">
          {isNepali ? 'यस महिनाका मुख्य बाली कार्यहरू' : 'Field Operations Schedule'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredTasks.map((t, idx) => (
            <Card key={idx} className="p-4 flex items-start gap-3.5 hover:border-agrogreen-300">
              <div className="w-9 h-9 rounded-xl bg-agrogreen-100 dark:bg-agrogreen-950 text-agrogreen-700 dark:text-agrogreen-300 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                <Sprout className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white">
                    {t.cropNe}
                  </h4>
                  <Badge variant="green" size="xs">
                    {t.regionNe}
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">
                  {t.actionNe}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}
