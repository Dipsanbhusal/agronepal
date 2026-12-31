import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useLocation } from '../contexts/LocationContext';
import { getApproxNepaliDate, toNepaliNumber } from '../utils/nepaliDate';
import { getWeatherForDistrict } from '../data/weatherData';
import { ADVISORIES_DATA } from '../data/advisoriesData';
import { COMMODITY_PRICES } from '../data/marketsData';
import { CROPS_DATA } from '../data/cropsData';
import { NEWS_DATA } from '../data/newsData';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  Search,
  CloudRain,
  Sun,
  Droplets,
  Wind,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Sparkles,
  BotMessageSquare,
  ShieldAlert,
  ChevronRight,
  CalendarDays
} from 'lucide-react';

export function HomePage() {
  const { isNepali, t } = useLanguage();
  const { location } = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');

  // Location-based weather
  const weather = getWeatherForDistrict(location.districtId);

  // Filtered/top data
  const topAdvisories = ADVISORIES_DATA.slice(0, 3);
  const featuredCommodities = COMMODITY_PRICES.slice(0, 5);
  const featuredCrops = CROPS_DATA.slice(0, 6);
  const topNews = NEWS_DATA.slice(0, 3);

  const searchSuggestions = isNepali
    ? ['गोलभेडामा रोग लाग्यो', 'धानमा कुन मल हाल्ने?', 'आलु खेती कसरी गर्ने?', 'आजको तरकारी मूल्य', 'अमेरिकी फौजी कीरा']
    : ['Tomato blight remedies', 'Fertilizer for rice', 'How to grow potato', 'Vegetable prices today', 'Fall Armyworm'];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/crops?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      
      {/* 1. Hero Greeting & Smart Search */}
      <section className="relative rounded-3xl bg-gradient-to-br from-agrogreen-700 via-agrogreen-800 to-agrogreen-950 text-white p-6 sm:p-8 shadow-md overflow-hidden">
        {/* Subtle decorative leaf watermark */}
        <div className="absolute -right-6 -bottom-6 text-agrogreen-600/20 text-9xl pointer-events-none select-none">
          🌱
        </div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-agrogreen-200 mb-3">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>{getApproxNepaliDate(isNepali)}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
            {t('greeting')}
          </h1>
          <p className="text-sm sm:text-base text-agrogreen-100/90 mt-1.5 font-normal">
            {t('greetingSub')}
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="mt-5 sm:mt-6">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full bg-white text-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 placeholder-zinc-400 rounded-2xl pl-11 pr-24 py-3.5 text-sm sm:text-base shadow-lg focus:outline-none focus:ring-4 focus:ring-agrogreen-400/30 transition"
              />
              <Search className="absolute left-4 w-5 h-5 text-zinc-400" />
              <button
                type="submit"
                className="absolute right-2 px-4 py-2 bg-agrogreen-600 hover:bg-agrogreen-700 text-white font-semibold text-xs sm:text-sm rounded-xl transition shadow-sm"
              >
                {t('searchHeading')}
              </button>
            </div>
          </form>

          {/* Search Suggestion Pills */}
          <div className="mt-3 flex items-center gap-2 flex-wrap text-xs">
            <span className="text-agrogreen-200/80 font-medium hidden sm:inline">
              {isNepali ? 'सुझाव:' : 'Suggestions:'}
            </span>
            {searchSuggestions.map((sug, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setSearchQuery(sug);
                  navigate(`/crops?q=${encodeURIComponent(sug)}`);
                }}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] sm:text-xs transition-colors"
              >
                {sug}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Today's Agri Weather & Local Advisory Card */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Weather Widget */}
          <Card className="md:col-span-2 bg-gradient-to-br from-white to-zinc-50 dark:from-zinc-900 dark:to-zinc-900/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-agrogreen-500 animate-pulse" />
                  <h3 className="text-xs sm:text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                    {t('todayWeather')} • {isNepali ? location.districtNameNe : location.districtNameEn}
                  </h3>
                </div>
                <Link to="/weather" className="text-xs font-semibold text-agrogreen-600 hover:underline flex items-center gap-0.5">
                  {isNepali ? '७ दिने पूर्वानुमान' : '7-Day Forecast'} →
                </Link>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="text-4xl sm:text-5xl">
                    {weather.icon.includes('rain') ? '🌧️' : '⛅'}
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">
                        {isNepali ? toNepaliNumber(weather.temp) : weather.temp}°C
                      </span>
                      <span className="text-xs text-zinc-500">
                        ({isNepali ? toNepaliNumber(weather.tempMin) : weather.tempMin}° - {isNepali ? toNepaliNumber(weather.tempMax) : weather.tempMax}°)
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {isNepali ? weather.conditionNe : weather.conditionEn}
                    </p>
                  </div>
                </div>

                {/* Weather Metrics */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs bg-zinc-100/60 dark:bg-zinc-800/40 p-3 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-500" />
                    <div>
                      <span className="text-zinc-400 block text-[10px]">{t('humidity')}</span>
                      <span className="font-bold">{isNepali ? toNepaliNumber(weather.humidity) : weather.humidity}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <CloudRain className="w-4 h-4 text-cyan-500" />
                    <div>
                      <span className="text-zinc-400 block text-[10px]">{t('rainProbability')}</span>
                      <span className="font-bold">{isNepali ? toNepaliNumber(weather.rainProbability) : weather.rainProbability}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Spray Suitability Notice */}
            <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-start gap-2.5 text-xs">
              <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] uppercase ${
                weather.sprayStatus === 'good' ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300' :
                weather.sprayStatus === 'caution' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
              }`}>
                {isNepali ? 'स्प्रे अवस्था' : 'Spray Index'}
              </span>
              <p className="text-zinc-600 dark:text-zinc-300 leading-snug">
                {isNepali ? weather.spraySuitabilityNe : weather.spraySuitabilityEn}
              </p>
            </div>
          </Card>

          {/* Ask AI Assistant Prompt Card */}
          <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-zinc-900 dark:to-emerald-950/30 border-emerald-200/50 dark:border-emerald-800/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                  <BotMessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                    {isNepali ? 'AgroNep कृषि सहायक' : 'Ask AgroNep AI'}
                  </h3>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-medium">
                    {isNepali ? '२४/७ डिजिटल परामर्श' : '24/7 Digital Assistant'}
                  </p>
                </div>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
                {isNepali
                  ? 'बालीमा कुनै रोग, कीरा वा मल सम्बन्धी समस्या छ? नेपालीमा सिधै प्रश्न सोध्नुहोस्।'
                  : 'Have a query about crop disease, pest control or fertilizer dosage? Chat with our AI.'}
              </p>
            </div>

            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/ask')}
              className="mt-4 w-full bg-emerald-700 hover:bg-emerald-800 text-white"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 mr-1" />
              {isNepali ? 'प्रश्न सोध्नुहोस्' : 'Start Chat'}
            </Button>
          </Card>
        </div>
      </section>

      {/* 3. Quick Action Grid (Large Touch Targets) */}
      <section>
        <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white mb-3">
          {isNepali ? 'द्रुत सेवाहरू' : 'Quick Actions'}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { to: '/crops', icon: '🌱', label: t('qaCrops'), desc: t('qaCropsDesc') },
            { to: '/diseases', icon: '🐛', label: t('qaDiseases'), desc: t('qaDiseasesDesc') },
            { to: '/weather', icon: '☁️', label: t('qaWeather'), desc: t('qaWeatherDesc') },
            { to: '/market', icon: '💰', label: t('qaMarket'), desc: t('qaMarketDesc') },
            { to: '/calculators', icon: '🧪', label: t('qaFertilizer'), desc: t('qaFertilizerDesc') },
            { to: '/livestock', icon: '🐄', label: t('qaLivestock'), desc: t('qaLivestockDesc') },
          ].map((item, idx) => (
            <Link
              key={idx}
              to={item.to}
              className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-agrogreen-300 dark:hover:border-agrogreen-700 transition flex flex-col items-center text-center group"
            >
              <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {item.icon}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100">
                {item.label}
              </h4>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-1">
                {item.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Disease & Pest Alert Banner */}
      <section>
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
          <div className="p-2 rounded-xl bg-amber-500 text-white flex-shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <Badge variant="amber" size="xs">
                {isNepali ? 'उच्च सतर्कता' : 'High Alert'}
              </Badge>
              <span className="text-xs text-zinc-500">२०८१ भदौ</span>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              {isNepali ? 'मकैमा अमेरिकी फौजी कीरा र गोलभेडामा डढुवा रोगको सतर्कता' : 'Fall Armyworm in Maize & Late Blight Alert'}
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">
              {isNepali
                ? 'मौसम बदली भएका कारण चितवन, धादिङ, काभ्रे र झापा क्षेत्रमा डढुवा र फौजी कीराको फैलावट देखिएको छ। खेतबारीको नियमित निरीक्षण गर्नुहोस्।'
                : 'Recent overcast weather triggers high risk of blights and caterpillar infestation. Regularly inspect leaf whorls.'}
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/diseases')}
            className="hidden sm:inline-flex flex-shrink-0 text-xs"
          >
            {isNepali ? 'पहिचान गर्नुहोस्' : 'Check Remedies'}
          </Button>
        </div>
      </section>

      {/* 5. Today's Farming Advisories (आजको कृषि सल्लाह) */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">
              {t('todayAdvisories')}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isNepali ? 'नेपाल कृषि अनुसन्धान परिषद् (NARC) द्वारा प्रमाणित' : 'Certified recommendations from NARC'}
            </p>
          </div>
          <Link to="/advisory" className="text-xs font-semibold text-agrogreen-600 hover:underline">
            {t('viewAll')} →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topAdvisories.map((adv) => (
            <Card key={adv.id} className="flex flex-col justify-between hover:border-agrogreen-300">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg">{adv.icon}</span>
                    <span className="text-xs font-bold text-agrogreen-700 dark:text-agrogreen-300">
                      {isNepali ? adv.cropNameNe : adv.cropNameEn}
                    </span>
                  </div>
                  <Badge variant={adv.urgency === 'critical' ? 'red' : 'green'} size="xs">
                    {adv.urgency === 'critical' ? (isNepali ? 'अति जरुरी' : 'Critical') : (isNepali ? 'मौसमी' : 'Seasonal')}
                  </Badge>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white line-clamp-2">
                  {isNepali ? adv.titleNe : adv.titleEn}
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed line-clamp-3">
                  {isNepali ? adv.adviceNe : adv.adviceEn}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400">
                <span>{adv.date}</span>
                <span className="truncate max-w-[140px]">{adv.source}</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. Live Wholesale Market Prices (बजार मूल्य स्न्यापसट) */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">
              {isNepali ? 'आजको थोक बजार मूल्य (कालीमाटी)' : "Today's Wholesale Market Prices (Kalimati)"}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isNepali ? 'कालीमाटी बजार विकास समिति - अन्तिम अपडेट बिहान ०६:३० बजे' : 'Kalimati Market Board - Updated 06:30 AM'}
            </p>
          </div>
          <Link to="/market" className="text-xs font-semibold text-agrogreen-600 hover:underline">
            {t('viewAll')} →
          </Link>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/60 text-zinc-500 dark:text-zinc-400 uppercase text-[11px] border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="px-4 py-3 font-semibold">{isNepali ? 'कृषि उपज' : 'Commodity'}</th>
                  <th className="px-4 py-3 font-semibold">{isNepali ? 'इकाई' : 'Unit'}</th>
                  <th className="px-4 py-3 font-semibold text-right">{isNepali ? 'न्यूनतम' : 'Min'}</th>
                  <th className="px-4 py-3 font-semibold text-right">{isNepali ? 'अधिकतम' : 'Max'}</th>
                  <th className="px-4 py-3 font-semibold text-right">{isNepali ? 'औसत दर' : 'Avg Price'}</th>
                  <th className="px-4 py-3 font-semibold text-right">{isNepali ? 'उतारचढाव' : 'Trend'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-medium">
                {featuredCommodities.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40 transition">
                    <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100 font-semibold">
                      {isNepali ? item.nameNe : item.nameEn}
                    </td>
                    <td className="px-4 py-3 text-zinc-500">
                      {item.unit}
                    </td>
                    <td className="px-4 py-3 text-right text-zinc-600 dark:text-zinc-400">
                      रु. {isNepali ? toNepaliNumber(item.minPrice) : item.minPrice}
                    </td>
                    <td className="px-4 py-3 text-right text-zinc-600 dark:text-zinc-400">
                      रु. {isNepali ? toNepaliNumber(item.maxPrice) : item.maxPrice}
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-agrogreen-700 dark:text-agrogreen-400">
                      रु. {isNepali ? toNepaliNumber(item.avgPrice) : item.avgPrice}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
                        item.trend === 'up' ? 'text-red-600 dark:text-red-400' :
                        item.trend === 'down' ? 'text-emerald-600 dark:text-emerald-400' :
                        'text-zinc-400'
                      }`}>
                        {item.trend === 'up' && <TrendingUp className="w-3.5 h-3.5" />}
                        {item.trend === 'down' && <TrendingDown className="w-3.5 h-3.5" />}
                        {item.changePercent !== 0 ? `${Math.abs(item.changePercent)}%` : '—'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Popular Nepali Crops Grid */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">
              {isNepali ? 'लोकप्रिय बालीहरू' : 'Popular Crops'}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {isNepali ? 'खेती प्रविधि, मलखाद, सिंचाइ र बीउ छनोट' : 'Cultivation practices, fertilizers, and certified seeds'}
            </p>
          </div>
          <Link to="/crops" className="text-xs font-semibold text-agrogreen-600 hover:underline">
            {isNepali ? 'सबै २५+ बाली' : 'All 25+ Crops'} →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {featuredCrops.map(crop => (
            <Link
              key={crop.id}
              to={`/crops/${crop.id}`}
              className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-agrogreen-300 dark:hover:border-agrogreen-700 transition flex flex-col justify-between group"
            >
              <div>
                <span className="text-3xl block mb-2 group-hover:scale-110 transition-transform">
                  {crop.icon}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                  {isNepali ? crop.nameNe : crop.nameEn}
                </h4>
                <p className="text-[10px] text-zinc-400 mt-0.5 truncate">
                  {crop.scientificName}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-agrogreen-600 dark:text-agrogreen-400 font-semibold flex items-center justify-between">
                <span>{isNepali ? crop.badgeNe : crop.badgeEn}</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Latest Agriculture News */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">
              {isNepali ? 'कृषि समाचार तथा ताजा सूचना' : 'Agricultural News & Updates'}
            </h2>
          </div>
          <Link to="/news" className="text-xs font-semibold text-agrogreen-600 hover:underline">
            {t('viewAll')} →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topNews.map(news => (
            <Link
              key={news.id}
              to={`/news/${news.id}`}
              className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-agrogreen-300 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="green" size="xs">
                    {news.categoryNe}
                  </Badge>
                  <span className="text-[11px] text-zinc-400">{news.date}</span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white leading-snug line-clamp-2">
                  {isNepali ? news.titleNe : news.titleEn}
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                  {isNepali ? news.summaryNe : news.summaryEn}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px] font-semibold text-agrogreen-600 dark:text-agrogreen-400 flex items-center justify-between">
                <span>{news.source}</span>
                <span>{isNepali ? 'थप पढ्नुहोस्' : 'Read more'} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
