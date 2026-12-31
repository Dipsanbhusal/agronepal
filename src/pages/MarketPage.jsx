import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { toNepaliNumber } from '../utils/nepaliDate';
import { MARKETS_LIST, COMMODITY_PRICES } from '../data/marketsData';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  TrendingUp,
  TrendingDown,
  Search,
  Building2,
  Calendar,
  Clock,
  Sparkles,
  Info,
  ChevronRight,
  Filter
} from 'lucide-react';

export function MarketPage() {
  const { isNepali } = useLanguage();

  const [selectedMarketId, setSelectedMarketId] = useState('kalimati');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCommodityModal, setActiveCommodityModal] = useState(null);

  const selectedMarket = MARKETS_LIST.find(m => m.id === selectedMarketId) || MARKETS_LIST[0];

  const categories = [
    { id: 'all', nameNe: 'सबै उपज', nameEn: 'All Commodities' },
    { id: 'तरकारी', nameNe: 'तरकारी', nameEn: 'Vegetables' },
    { id: 'फलफूल', nameNe: 'फलफूल', nameEn: 'Fruits' },
    { id: 'मसाला', nameNe: 'मसाला', nameEn: 'Spices' },
    { id: 'अन्नबाली', nameNe: 'अन्नबाली', nameEn: 'Grains' },
  ];

  const filteredPrices = useMemo(() => {
    return COMMODITY_PRICES.filter(item => {
      // If commodity has marketId, match or allow default
      const matchMarket = !item.marketId || item.marketId === selectedMarketId || selectedMarketId === 'kalimati';
      const matchCategory = selectedCategory === 'all' || item.categoryNe === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.nameNe.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q);

      return matchMarket && matchCategory && matchSearch;
    });
  }, [selectedMarketId, selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
            {isNepali ? 'आजको थोक कृषि बजार मूल्य' : 'Daily Agricultural Market Prices'}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            {isNepali
              ? 'कालीमाटी फलफूल तथा तरकारी बजार र नेपालभरका प्रमुख थोक केन्द्रहरूको आधिकारिक दैनिक दर।'
              : 'Official wholesale rates from Kalimati Board and regional terminals across Nepal.'}
          </p>
        </div>

        {/* Market Selector Pill */}
        <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-2 shadow-sm">
          <Building2 className="w-4 h-4 text-agrogreen-600 ml-1.5 flex-shrink-0" />
          <select
            value={selectedMarketId}
            onChange={(e) => setSelectedMarketId(e.target.value)}
            className="bg-transparent text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-200 focus:outline-none pr-3"
          >
            {MARKETS_LIST.map(m => (
              <option key={m.id} value={m.id}>
                {isNepali ? m.nameNe : m.nameEn}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Market Status Banner */}
      <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-agrogreen-600 flex-shrink-0" />
          <span className="text-zinc-600 dark:text-zinc-300">
            <strong>{isNepali ? 'अन्तिम अपडेट:' : 'Last Updated:'}</strong> {selectedMarket.lastUpdated}
          </span>
        </div>
        <div className="text-zinc-500">
          <span>{isNepali ? 'स्रोत:' : 'Source:'} {selectedMarket.source}</span>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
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
            placeholder={isNepali ? 'उपजको नाम खोज्नुहोस्...' : 'Search commodity...'}
            className="w-full bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
        </div>
      </div>

      {/* Commodity Table */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-800/60 text-zinc-500 dark:text-zinc-400 uppercase text-[11px] border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-4 py-3.5 font-semibold">{isNepali ? 'कृषि उपज (Commodity)' : 'Commodity'}</th>
                <th className="px-4 py-3.5 font-semibold">{isNepali ? 'वर्ग' : 'Category'}</th>
                <th className="px-4 py-3.5 font-semibold">{isNepali ? 'इकाई' : 'Unit'}</th>
                <th className="px-4 py-3.5 font-semibold text-right">{isNepali ? 'न्यूनतम (Min)' : 'Min'}</th>
                <th className="px-4 py-3.5 font-semibold text-right">{isNepali ? 'अधिकतम (Max)' : 'Max'}</th>
                <th className="px-4 py-3.5 font-semibold text-right">{isNepali ? 'औसत दर (Avg)' : 'Average'}</th>
                <th className="px-4 py-3.5 font-semibold text-right">{isNepali ? 'प्रवृत्ति (Trend)' : 'Trend'}</th>
                <th className="px-4 py-3.5 font-semibold text-center">{isNepali ? 'आगमन' : 'Arrival'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-medium">
              {filteredPrices.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setActiveCommodityModal(item)}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 cursor-pointer transition"
                >
                  <td className="px-4 py-3.5 font-bold text-zinc-900 dark:text-zinc-100">
                    <div>{isNepali ? item.nameNe : item.nameEn}</div>
                    <span className="text-[10px] text-zinc-400 font-normal">{item.nameEn}</span>
                  </td>
                  <td className="px-4 py-3.5 text-zinc-500 text-xs">
                    {isNepali ? item.categoryNe : item.categoryEn}
                  </td>
                  <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-300 text-xs">
                    {item.unit}
                  </td>
                  <td className="px-4 py-3.5 text-right text-zinc-600 dark:text-zinc-400">
                    रु. {isNepali ? toNepaliNumber(item.minPrice) : item.minPrice}
                  </td>
                  <td className="px-4 py-3.5 text-right text-zinc-600 dark:text-zinc-400">
                    रु. {isNepali ? toNepaliNumber(item.maxPrice) : item.maxPrice}
                  </td>
                  <td className="px-4 py-3.5 text-right font-black text-agrogreen-700 dark:text-agrogreen-400 text-sm sm:text-base">
                    रु. {isNepali ? toNepaliNumber(item.avgPrice) : item.avgPrice}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md ${
                      item.trend === 'up' ? 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-300' :
                      item.trend === 'down' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300' :
                      'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                    }`}>
                      {item.trend === 'up' && <TrendingUp className="w-3.5 h-3.5" />}
                      {item.trend === 'down' && <TrendingDown className="w-3.5 h-3.5" />}
                      {item.changePercent !== 0 ? `${Math.abs(item.changePercent)}%` : (isNepali ? 'स्थिर' : 'Flat')}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-center text-zinc-500 text-xs">
                    {item.arrivalQty || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Commodity Trend Modal */}
      {activeCommodityModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-start justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <span className="text-xs font-semibold text-agrogreen-600">
                  {isNepali ? activeCommodityModal.categoryNe : activeCommodityModal.categoryEn}
                </span>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  {isNepali ? activeCommodityModal.nameNe : activeCommodityModal.nameEn}
                </h3>
              </div>
              <button
                onClick={() => setActiveCommodityModal(null)}
                className="p-1 text-zinc-400 hover:text-zinc-700"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 flex items-center justify-between">
                <div>
                  <span className="text-xs text-zinc-400">{isNepali ? 'आजको औसत दर:' : 'Average Today:'}</span>
                  <p className="text-2xl font-black text-agrogreen-700 dark:text-agrogreen-400">
                    रु. {isNepali ? toNepaliNumber(activeCommodityModal.avgPrice) : activeCommodityModal.avgPrice} / {activeCommodityModal.unit}
                  </p>
                </div>
                <div className="text-right text-xs">
                  <span className="text-zinc-400 block">{isNepali ? 'अघिल्लो दिन:' : 'Previous Day:'}</span>
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                    रु. {isNepali ? toNepaliNumber(activeCommodityModal.prevAvgPrice) : activeCommodityModal.prevAvgPrice}
                  </span>
                </div>
              </div>

              {/* Price Trend Chart (SVG Sparkline) */}
              <div>
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  {isNepali ? 'पछिल्लो ६ दिनको मूल्य प्रवृत्ति' : '6-Day Price Trend (Rs.)'}
                </h4>
                <div className="p-4 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                  <div className="flex items-end justify-between h-28 gap-2 pt-4">
                    {activeCommodityModal.trendHistory?.map((price, idx) => {
                      const max = Math.max(...activeCommodityModal.trendHistory);
                      const min = Math.min(...activeCommodityModal.trendHistory) * 0.8;
                      const heightPct = Math.max(15, Math.round(((price - min) / (max - min)) * 100));
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                          <span className="text-[10px] font-bold text-zinc-600 dark:text-zinc-300">
                            {isNepali ? toNepaliNumber(price) : price}
                          </span>
                          <div
                            style={{ height: `${heightPct}%` }}
                            className="w-full max-w-[28px] bg-agrogreen-600 rounded-t-lg transition-all"
                          />
                          <span className="text-[9px] text-zinc-400">
                            {idx === 5 ? (isNepali ? 'आज' : 'Today') : `दिन ${idx + 1}`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <Button variant="primary" size="sm" onClick={() => setActiveCommodityModal(null)}>
                  {isNepali ? 'बन्द गर्नुहोस्' : 'Close'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Market Note */}
      <div className="p-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/60 text-xs text-zinc-500 dark:text-zinc-400 flex items-start gap-2">
        <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <p>
          {isNepali
            ? 'थोक बजारको मूल्य बिहानको लिलामी अनुसार परिवर्तन हुन सक्छ। खुद्रा बजारमा ढुवानी तथा नाफा जोडेर केही फरक पर्न सक्छ।'
            : 'Wholesale terminal prices fluctuate based on daily monsoonal supply and auction volumes. Retail rates include carriage.'}
        </p>
      </div>

    </div>
  );
}
