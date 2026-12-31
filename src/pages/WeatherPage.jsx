import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useLocation } from '../contexts/LocationContext';
import { toNepaliNumber } from '../utils/nepaliDate';
import { getWeatherForDistrict, DISTRICT_WEATHER_DATA } from '../data/weatherData';
import { NEPAL_PROVINCES, getAllDistricts } from '../data/nepallimitsData';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  CloudSun,
  Droplets,
  CloudRain,
  Wind,
  Sun,
  Sunrise,
  Sunset,
  Sparkles,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Info
} from 'lucide-react';

export function WeatherPage() {
  const { isNepali, t } = useLanguage();
  const { location, updateLocation } = useLocation();

  const [selectedDistrictId, setSelectedDistrictId] = useState(location.districtId || 'kathmandu');

  const districts = getAllDistricts();
  const weather = getWeatherForDistrict(selectedDistrictId);

  const handleDistrictChange = (e) => {
    const dId = e.target.value;
    setSelectedDistrictId(dId);
    const found = districts.find(d => d.id === dId);
    if (found) {
      updateLocation({
        districtId: found.id,
        districtNameNe: found.nameNe,
        districtNameEn: found.nameEn,
        provinceId: found.provinceId,
        provinceNameNe: found.provinceNameNe,
        provinceNameEn: found.provinceNameEn
      });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Location Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
            {isNepali ? 'स्थानीय कृषि मौसम तथा पूर्वानुमान' : 'Agro-Meteorological Forecast'}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            {isNepali
              ? 'खेतीबाली, सिंचाइ, विषादी स्प्रे र बाली स्याहार्न आवश्यक मौसम सल्लाह।'
              : 'Local precipitation, temperature, humidity and optimal spray advisory for farm operations.'}
          </p>
        </div>

        {/* District Selector */}
        <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-2 shadow-sm">
          <MapPin className="w-4 h-4 text-agrogreen-600 ml-1.5 flex-shrink-0" />
          <select
            value={selectedDistrictId}
            onChange={handleDistrictChange}
            className="bg-transparent text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-200 focus:outline-none pr-3"
          >
            {districts.map(d => (
              <option key={d.id} value={d.id}>
                {isNepali ? d.nameNe : d.nameEn} ({isNepali ? d.provinceNameNe : d.provinceNameEn})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Today Weather Card */}
      <Card className="p-6 sm:p-8 bg-gradient-to-br from-agrogreen-700 via-agrogreen-800 to-agrogreen-900 text-white shadow-lg overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-agrogreen-200 mb-2">
              <Sun className="w-3.5 h-3.5" />
              <span>{isNepali ? weather.nameNe : weather.nameEn} • {isNepali ? 'आजको मौसम' : 'Today'}</span>
            </div>

            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-5xl sm:text-6xl font-black">
                {isNepali ? toNepaliNumber(weather.temp) : weather.temp}°C
              </span>
              <span className="text-sm sm:text-base text-agrogreen-200">
                {isNepali ? weather.conditionNe : weather.conditionEn}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-agrogreen-100/90 mt-2">
              {isNepali ? 'न्यूनतम:' : 'Min:'} {isNepali ? toNepaliNumber(weather.tempMin) : weather.tempMin}°C • {isNepali ? 'अधिकतम:' : 'Max:'} {isNepali ? toNepaliNumber(weather.tempMax) : weather.tempMax}°C
            </p>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-black/20 backdrop-blur-md p-4 rounded-2xl">
            <div className="space-y-1">
              <span className="text-agrogreen-200 text-[10px] uppercase font-semibold flex items-center gap-1">
                <Droplets className="w-3 h-3 text-cyan-300" />
                {t('humidity')}
              </span>
              <span className="text-base font-bold">
                {isNepali ? toNepaliNumber(weather.humidity) : weather.humidity}%
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-agrogreen-200 text-[10px] uppercase font-semibold flex items-center gap-1">
                <CloudRain className="w-3 h-3 text-blue-300" />
                {t('rainProbability')}
              </span>
              <span className="text-base font-bold">
                {isNepali ? toNepaliNumber(weather.rainProbability) : weather.rainProbability}%
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-agrogreen-200 text-[10px] uppercase font-semibold flex items-center gap-1">
                <Wind className="w-3 h-3 text-emerald-300" />
                {t('wind')}
              </span>
              <span className="text-base font-bold">
                {isNepali ? toNepaliNumber(weather.windKmh) : weather.windKmh} km/h
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-agrogreen-200 text-[10px] uppercase font-semibold flex items-center gap-1">
                <Sunrise className="w-3 h-3 text-yellow-300" />
                {t('sunrise')}
              </span>
              <span className="text-xs font-bold truncate block">
                {weather.sunrise}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Agriculture Weather Advisory Section (कृषि मौसम सल्लाह) */}
      <section className="space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-agrogreen-600" />
          <span>{isNepali ? 'आजको कृषि मौसम सल्लाह (Agri Weather Advice)' : 'Agricultural Weather Advisories'}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Spray Index Card */}
          <Card className="border-l-4 border-l-agrogreen-600 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                {isNepali ? 'विषादी स्प्रे उपयुक्तता सूचकांक' : 'Spray Suitability Index'}
              </h3>
              <Badge variant={weather.sprayStatus === 'good' ? 'green' : weather.sprayStatus === 'caution' ? 'amber' : 'red'}>
                {weather.sprayStatus === 'good' ? (isNepali ? 'उत्तम अवस्था' : 'Optimal') :
                 weather.sprayStatus === 'caution' ? (isNepali ? 'सावधानी आवश्यक' : 'Caution') :
                 (isNepali ? 'प्रतिकूल अवस्था' : 'Unfavorable')}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
              {isNepali ? weather.spraySuitabilityNe : weather.spraySuitabilityEn}
            </p>
          </Card>

          {/* Irrigation Suitability Card */}
          <Card className="border-l-4 border-l-blue-600 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                {isNepali ? 'सिंचाइ परामर्श' : 'Irrigation Advisory'}
              </h3>
              <Badge variant="blue">
                {isNepali ? 'चिस्यान अवस्था' : 'Moisture Status'}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
              {isNepali ? weather.irrigationAdviceNe : weather.irrigationAdviceEn}
            </p>
          </Card>
        </div>
      </section>

      {/* 7-Day Forecast */}
      <section className="space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-agrogreen-600" />
          <span>{isNepali ? 'आगामी ७ दिनको मौसम पूर्वानुमान' : '7-Day Extended Forecast'}</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {weather.forecast7Days.map((day, idx) => (
            <Card key={idx} className="p-3.5 flex flex-col items-center text-center space-y-2">
              <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                {isNepali ? day.dayNe : day.dayEn}
              </span>
              <span className="text-3xl">
                {day.icon.includes('rain') ? '🌧️' : day.icon.includes('sun') ? '☀️' : '⛅'}
              </span>
              <div>
                <span className="text-sm font-black text-zinc-800 dark:text-zinc-200">
                  {isNepali ? toNepaliNumber(day.tempMax) : day.tempMax}°
                </span>
                <span className="text-xs text-zinc-400 ml-1">
                  {isNepali ? toNepaliNumber(day.tempMin) : day.tempMin}°
                </span>
              </div>
              <div className="text-[11px] flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-semibold">
                <Droplets className="w-3 h-3" />
                <span>{isNepali ? toNepaliNumber(day.rainProb) : day.rainProb}%</span>
              </div>
              <span className="text-[10px] text-zinc-500 truncate max-w-[80px]">
                {day.conditionNe}
              </span>
            </Card>
          ))}
        </div>
      </section>

      {/* Weather Data Transparency Notice */}
      <div className="p-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/60 text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
        <Info className="w-4 h-4 flex-shrink-0 text-zinc-400" />
        <p>
          {isNepali
            ? 'मौसम तथ्याङ्क जल तथा मौसम विज्ञान विभागको मोडल र उपग्रह तथ्याङ्कमा आधारित नमुना विश्लेषण हो।'
            : 'Forecasts derived from regional agro-meteorological models and satellite precipitation feeds.'}
        </p>
      </div>

    </div>
  );
}
