import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { toNepaliNumber } from '../utils/nepaliDate';
import { formatCurrency, formatWeight } from '../utils/formatters';
import { toSquareMeters, SQM_PER_ROPANI } from '../utils/unitConverters';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  Calculator,
  Sprout,
  Layers,
  TrendingUp,
  DollarSign,
  Info,
  RotateCcw
} from 'lucide-react';

const CROP_CALC_DATA = {
  rice: {
    nameNe: 'धान',
    nameEn: 'Rice',
    seedPerRopaniKg: 2.2,
    compostPerRopaniKg: 500,
    dapPerRopaniKg: 5.5,
    ureaPerRopaniKg: 5.0,
    potashPerRopaniKg: 3.5,
    yieldPerRopaniKg: 200,
    avgPricePerKg: 35
  },
  maize: {
    nameNe: 'मकै',
    nameEn: 'Maize',
    seedPerRopaniKg: 1.1,
    compostPerRopaniKg: 500,
    dapPerRopaniKg: 6.0,
    ureaPerRopaniKg: 7.0,
    potashPerRopaniKg: 3.0,
    yieldPerRopaniKg: 220,
    avgPricePerKg: 32
  },
  wheat: {
    nameNe: 'गहुँ',
    nameEn: 'Wheat',
    seedPerRopaniKg: 5.5,
    compostPerRopaniKg: 400,
    dapPerRopaniKg: 5.0,
    ureaPerRopaniKg: 5.0,
    potashPerRopaniKg: 3.0,
    yieldPerRopaniKg: 160,
    avgPricePerKg: 40
  },
  potato: {
    nameNe: 'आलु',
    nameEn: 'Potato',
    seedPerRopaniKg: 85,
    compostPerRopaniKg: 1000,
    dapPerRopaniKg: 11.0,
    ureaPerRopaniKg: 10.0,
    potashPerRopaniKg: 10.0,
    yieldPerRopaniKg: 1000,
    avgPricePerKg: 45
  },
  tomato: {
    nameNe: 'गोलभेडा',
    nameEn: 'Tomato',
    seedPerRopaniKg: 0.01, // 10 grams
    compostPerRopaniKg: 1000,
    dapPerRopaniKg: 10.0,
    ureaPerRopaniKg: 8.0,
    potashPerRopaniKg: 8.0,
    yieldPerRopaniKg: 1400,
    avgPricePerKg: 50
  },
  cauliflower: {
    nameNe: 'काउली',
    nameEn: 'Cauliflower',
    seedPerRopaniKg: 0.025, // 25 grams
    compostPerRopaniKg: 800,
    dapPerRopaniKg: 8.0,
    ureaPerRopaniKg: 7.0,
    potashPerRopaniKg: 6.0,
    yieldPerRopaniKg: 1000,
    avgPricePerKg: 55
  },
  ginger: {
    nameNe: 'अदुवा',
    nameEn: 'Ginger',
    seedPerRopaniKg: 110,
    compostPerRopaniKg: 1000,
    dapPerRopaniKg: 8.0,
    ureaPerRopaniKg: 6.0,
    potashPerRopaniKg: 6.0,
    yieldPerRopaniKg: 900,
    avgPricePerKg: 100
  },
  mustard: {
    nameNe: 'तोरी',
    nameEn: 'Mustard',
    seedPerRopaniKg: 0.45,
    compostPerRopaniKg: 400,
    dapPerRopaniKg: 4.0,
    ureaPerRopaniKg: 4.0,
    potashPerRopaniKg: 3.0,
    yieldPerRopaniKg: 80,
    avgPricePerKg: 120
  }
};

export function CalculatorsPage() {
  const { isNepali } = useLanguage();

  const [activeTab, setActiveTab] = useState('seed_fertilizer'); // 'seed_fertilizer' or 'profit'
  const [selectedCropKey, setSelectedCropKey] = useState('rice');
  const [landArea, setLandArea] = useState('4');
  const [landUnit, setLandUnit] = useState('ropani');

  // Profit inputs
  const [customProduction, setCustomProduction] = useState('800');
  const [sellingRate, setSellingRate] = useState('45');
  const [totalCost, setTotalCost] = useState('18000');

  // Calculations
  const cropData = CROP_CALC_DATA[selectedCropKey] || CROP_CALC_DATA.rice;
  const areaInSqm = toSquareMeters(landArea, landUnit);
  const areaInRopani = areaInSqm / SQM_PER_ROPANI;

  // Outputs
  const requiredSeed = (cropData.seedPerRopaniKg * areaInRopani);
  const requiredCompost = Math.round(cropData.compostPerRopaniKg * areaInRopani);
  const requiredDap = (cropData.dapPerRopaniKg * areaInRopani).toFixed(1);
  const requiredUrea = (cropData.ureaPerRopaniKg * areaInRopani).toFixed(1);
  const requiredPotash = (cropData.potashPerRopaniKg * areaInRopani).toFixed(1);
  const estimatedYield = Math.round(cropData.yieldPerRopaniKg * areaInRopani);

  // Profit/Revenue calculation
  const prodVal = parseFloat(customProduction) || 0;
  const rateVal = parseFloat(sellingRate) || 0;
  const costVal = parseFloat(totalCost) || 0;
  const grossRevenue = prodVal * rateVal;
  const netProfit = grossRevenue - costVal;
  const profitMargin = grossRevenue > 0 ? Math.round((netProfit / grossRevenue) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'कृषि क्याल्कुलेटर (Agri Calculators)' : 'Agricultural Calculators'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'जग्गाको क्षेत्रफल (रोपनी वा बिघा) अनुसार आवश्यक बीउ, रासायनिक तथा प्राङ्गारिक मलको दर र आम्दानी हिसाब गर्नुहोस्।'
            : 'Estimate exact seed rates, fertilizer regimes (NPK), projected yields, and profit margins.'}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 gap-6 text-sm font-bold">
        <button
          onClick={() => setActiveTab('seed_fertilizer')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'seed_fertilizer'
              ? 'border-agrogreen-600 text-agrogreen-600 dark:text-agrogreen-400'
              : 'border-transparent text-zinc-400 hover:text-zinc-700'
          }`}
        >
          <Sprout className="w-4 h-4" />
          <span>{isNepali ? 'बीउ तथा मलखाद क्याल्कुलेटर' : 'Seed & Fertilizer Calculator'}</span>
        </button>
        <button
          onClick={() => setActiveTab('profit')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'profit'
              ? 'border-agrogreen-600 text-agrogreen-600 dark:text-agrogreen-400'
              : 'border-transparent text-zinc-400 hover:text-zinc-700'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>{isNepali ? 'नाफा तथा आम्दानी अनुमान' : 'Profit & Margin Estimator'}</span>
        </button>
      </div>

      {activeTab === 'seed_fertilizer' ? (
        <div className="space-y-6">
          
          {/* Inputs Card */}
          <Card className="p-5 sm:p-6 bg-white dark:bg-zinc-900 space-y-4">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              {isNepali ? '१. बाली र जग्गाको विवरण प्रविष्ट गर्नुहोस्' : '1. Enter Crop & Area Details'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Crop Select */}
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'बाली छान्नुहोस्:' : 'Select Crop:'}
                </label>
                <select
                  value={selectedCropKey}
                  onChange={(e) => setSelectedCropKey(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-agrogreen-500"
                >
                  {Object.entries(CROP_CALC_DATA).map(([key, data]) => (
                    <option key={key} value={key}>
                      {isNepali ? data.nameNe : data.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Land Area Amount */}
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'क्षेत्रफल (Area):' : 'Area Amount:'}
                </label>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={landArea}
                  onChange={(e) => setLandArea(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-agrogreen-500"
                />
              </div>

              {/* Land Unit */}
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'इकाई (Unit):' : 'Unit:'}
                </label>
                <select
                  value={landUnit}
                  onChange={(e) => setLandUnit(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-agrogreen-500"
                >
                  <option value="ropani">{isNepali ? 'रोपनी (Ropani - पहाड)' : 'Ropani'}</option>
                  <option value="aana">{isNepali ? 'आना (Aana)' : 'Aana'}</option>
                  <option value="bigha">{isNepali ? 'बिघा (Bigha - तराई)' : 'Bigha'}</option>
                  <option value="kattha">{isNepali ? 'कट्ठा (Kattha)' : 'Kattha'}</option>
                  <option value="hectare">{isNepali ? 'हेक्टर (Hectare)' : 'Hectare'}</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Results Display */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              {isNepali ? '२. हिसाब गरिएको परिणाम (अनुमानित)' : '2. Calculated Recommendations'}
            </h3>

            {/* Seed & Yield Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-agrogreen-50 via-white to-white dark:from-zinc-900 dark:to-zinc-900 border-agrogreen-200 p-5">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  {isNepali ? 'आवश्यक बीउ परिमाण' : 'Required Seed Quantity'}
                </span>
                <p className="text-3xl font-black text-agrogreen-700 dark:text-agrogreen-400 mt-1">
                  {requiredSeed < 1 ? (
                    `${Math.round(requiredSeed * 1000)} ग्राम`
                  ) : (
                    `${requiredSeed.toFixed(1)} के.जी.`
                  )}
                </p>
                <span className="text-xs text-zinc-500 mt-1 block">
                  {cropData.nameNe} • {landArea} {landUnit} को लागि
                </span>
              </Card>

              <Card className="bg-gradient-to-br from-emerald-50 via-white to-white dark:from-zinc-900 dark:to-zinc-900 border-emerald-200 p-5">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  {isNepali ? 'अनुमानित कुल उत्पादन' : 'Expected Yield'}
                </span>
                <p className="text-3xl font-black text-emerald-700 dark:text-emerald-400 mt-1">
                  {estimatedYield >= 1000 ? (
                    `${(estimatedYield / 100).toFixed(1)} क्विन्टल (${estimatedYield} kg)`
                  ) : (
                    `${estimatedYield} के.जी.`
                  )}
                </p>
                <span className="text-xs text-zinc-500 mt-1 block">
                  {isNepali ? 'अनुकूल मौसम तथा सन्तुलित मलखाद अवस्थामा' : 'Under optimal management'}
                </span>
              </Card>
            </div>

            {/* Fertilizer Regimes breakdown */}
            <Card className="p-5 space-y-3">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                {isNepali ? 'आवश्यक रासायनिक तथा कम्पोस्ट मलखाद' : 'Nutrient & Fertilizer Split'}
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 rounded-xl bg-amber-50/60 dark:bg-zinc-800/60 border border-amber-200/60">
                  <span className="text-xs text-zinc-500 block">{isNepali ? 'गोबर / कम्पोस्ट' : 'Compost'}</span>
                  <p className="text-lg font-black text-amber-900 dark:text-amber-300 mt-0.5">
                    {requiredCompost} kg
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-blue-50/60 dark:bg-zinc-800/60 border border-blue-200/60">
                  <span className="text-xs text-zinc-500 block">डी.ए.पी. (DAP)</span>
                  <p className="text-lg font-black text-blue-900 dark:text-blue-300 mt-0.5">
                    {requiredDap} kg
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-green-50/60 dark:bg-zinc-800/60 border border-green-200/60">
                  <span className="text-xs text-zinc-500 block">युरिया (Urea)</span>
                  <p className="text-lg font-black text-green-900 dark:text-green-300 mt-0.5">
                    {requiredUrea} kg
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-purple-50/60 dark:bg-zinc-800/60 border border-purple-200/60">
                  <span className="text-xs text-zinc-500 block">पोटास (Potash)</span>
                  <p className="text-lg font-black text-purple-900 dark:text-purple-300 mt-0.5">
                    {requiredPotash} kg
                  </p>
                </div>
              </div>
            </Card>

          </div>
        </div>
      ) : (
        /* Profit / Margin Estimator Tab */
        <div className="space-y-6">
          <Card className="p-5 sm:p-6 space-y-4">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              {isNepali ? 'नाफा तथा आम्दानी हिसाब गर्नुहोस्' : 'Calculate Farm Profit / Loss'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'कुल उत्पादन (के.जी.):' : 'Total Production (kg):'}
                </label>
                <input
                  type="number"
                  value={customProduction}
                  onChange={(e) => setCustomProduction(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'बिक्री दर (रु. प्रति के.जी.):' : 'Selling Price (Rs./kg):'}
                </label>
                <input
                  type="number"
                  value={sellingRate}
                  onChange={(e) => setSellingRate(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'कुल लागत खर्च (रु.):' : 'Total Input Cost (Rs.):'}
                </label>
                <input
                  type="number"
                  value={totalCost}
                  onChange={(e) => setTotalCost(e.target.value)}
                  placeholder="बीउ, मल, ज्याला, जोताई"
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm font-bold"
                />
              </div>
            </div>
          </Card>

          {/* Profit Output Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="p-5 text-center">
              <span className="text-xs font-bold text-zinc-400 uppercase">
                {isNepali ? 'कुल बिक्री आम्दानी' : 'Gross Revenue'}
              </span>
              <p className="text-2xl font-black text-zinc-900 dark:text-white mt-1">
                {formatCurrency(grossRevenue, isNepali)}
              </p>
            </Card>

            <Card className="p-5 text-center">
              <span className="text-xs font-bold text-zinc-400 uppercase">
                {isNepali ? 'कुल लगानी खर्च' : 'Total Costs'}
              </span>
              <p className="text-2xl font-black text-zinc-600 dark:text-zinc-300 mt-1">
                {formatCurrency(costVal, isNepali)}
              </p>
            </Card>

            <Card className={`p-5 text-center border-2 ${
              netProfit >= 0
                ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-500'
                : 'bg-red-50/60 dark:bg-red-950/30 border-red-500'
            }`}>
              <span className="text-xs font-bold uppercase block">
                {netProfit >= 0 ? (isNepali ? 'खुद नाफा (Net Profit)' : 'Net Profit') : (isNepali ? 'नोक्सान (Net Loss)' : 'Net Loss')}
              </span>
              <p className={`text-2xl sm:text-3xl font-black mt-1 ${netProfit >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600'}`}>
                {formatCurrency(netProfit, isNepali)}
              </p>
              <span className="text-xs font-semibold mt-1 block">
                {isNepali ? 'नाफा प्रतिशत:' : 'Margin:'} {profitMargin}%
              </span>
            </Card>
          </div>
        </div>
      )}

      {/* Disclaimers */}
      <div className="p-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/60 text-xs text-zinc-500 flex items-start gap-2">
        <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <p>
          {isNepali
            ? 'सूचना: यी हिसाबहरू नेपाल कृषि अनुसन्धान परिषद् (NARC) को मानक प्रति हेक्टर/रोपनी सिफारिसमा आधारित औसत अनुमान हुन्। माटोको उर्वराशक्ति र मौसम अनुसार वास्तविक परिणाम केही फरक हुन सक्छ।'
            : 'Calculations are estimates based on standard NARC agronomic recommendations. Actual requirements vary based on individual soil test reports.'}
        </p>
      </div>

    </div>
  );
}
