import React, { useState } from 'react';
import { useLocation } from '../../contexts/LocationContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { NEPAL_PROVINCES } from '../../data/nepallimitsData';
import { MapPin, Sprout, Check, ArrowRight } from 'lucide-react';
import { Button } from './UIElements';

const POPULAR_CROPS = [
  { id: 'rice', nameNe: 'धान', nameEn: 'Rice', icon: '🌾' },
  { id: 'maize', nameNe: 'मकै', nameEn: 'Maize', icon: '🌽' },
  { id: 'wheat', nameNe: 'गहुँ', nameEn: 'Wheat', icon: '🌾' },
  { id: 'tomato', nameNe: 'गोलभेडा', nameEn: 'Tomato', icon: '🍅' },
  { id: 'potato', nameNe: 'आलु', nameEn: 'Potato', icon: '🥔' },
  { id: 'cauliflower', nameNe: 'काउली', nameEn: 'Cauliflower', icon: '🥦' },
  { id: 'ginger', nameNe: 'अदुवा', nameEn: 'Ginger', icon: '🫚' },
  { id: 'orange', nameNe: 'सुन्तला', nameEn: 'Orange', icon: '🍊' },
  { id: 'mustard', nameNe: 'तोरी', nameEn: 'Mustard', icon: '🌼' },
  { id: 'banana', nameNe: 'केरा', nameEn: 'Banana', icon: '🍌' },
];

export function OnboardingModal() {
  const { hasCompletedOnboarding, completeOnboarding, location } = useLocation();
  const { isNepali } = useLanguage();

  const [step, setStep] = useState(1);
  const [selectedProvinceId, setSelectedProvinceId] = useState(location.provinceId || 'bagmati');
  const [selectedDistrictId, setSelectedDistrictId] = useState(location.districtId || 'kathmandu');
  const [selectedMunicipality, setSelectedMunicipality] = useState(location.municipality || 'काठमाडौँ महानगरपालिका');
  const [selectedWard, setSelectedWard] = useState(location.ward || '१');
  const [chosenCrops, setChosenCrops] = useState(['rice', 'tomato', 'potato']);

  if (hasCompletedOnboarding) return null;

  const currentProvince = NEPAL_PROVINCES.find(p => p.id === selectedProvinceId) || NEPAL_PROVINCES[2];
  const currentDistricts = currentProvince.districts;
  const currentDistrict = currentDistricts.find(d => d.id === selectedDistrictId) || currentDistricts[0];
  const municipalities = currentDistrict?.municipalities || [];

  const handleProvinceChange = (e) => {
    const provId = e.target.value;
    setSelectedProvinceId(provId);
    const prov = NEPAL_PROVINCES.find(p => p.id === provId);
    if (prov && prov.districts.length > 0) {
      setSelectedDistrictId(prov.districts[0].id);
      setSelectedMunicipality(prov.districts[0].municipalities[0] || '');
    }
  };

  const handleDistrictChange = (e) => {
    const distId = e.target.value;
    setSelectedDistrictId(distId);
    const dist = currentDistricts.find(d => d.id === distId);
    if (dist && dist.municipalities.length > 0) {
      setSelectedMunicipality(dist.municipalities[0]);
    }
  };

  const toggleCrop = (cropId) => {
    setChosenCrops(prev =>
      prev.includes(cropId) ? prev.filter(id => id !== cropId) : [...prev, cropId]
    );
  };

  const handleFinish = () => {
    const newLoc = {
      provinceId: currentProvince.id,
      provinceNameNe: currentProvince.nameNe,
      provinceNameEn: currentProvince.nameEn,
      districtId: currentDistrict.id,
      districtNameNe: currentDistrict.nameNe,
      districtNameEn: currentDistrict.nameEn,
      municipality: selectedMunicipality,
      ward: selectedWard,
    };
    completeOnboarding(newLoc, chosenCrops);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-100 dark:border-zinc-800 p-6 sm:p-8">
        
        {/* Header Badge */}
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-agrogreen-100 dark:bg-agrogreen-900/50 flex items-center justify-center text-agrogreen-700 dark:text-agrogreen-300">
            {step === 1 ? <MapPin className="w-4 h-4" /> : <Sprout className="w-4 h-4" />}
          </div>
          <span className="text-xs font-semibold text-agrogreen-700 dark:text-agrogreen-400 uppercase tracking-wider">
            {isNepali ? `चरण ${step} / २` : `Step ${step} of 2`}
          </span>
        </div>

        {step === 1 ? (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
              {isNepali ? 'तपाईं कहाँबाट कृषि जानकारी हेर्न चाहनुहुन्छ?' : 'Select your farm location'}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {isNepali
                ? 'तपाईंको ठाउँ अनुसार स्थानीय मौसम, बजार मूल्य र सल्लाह अनुकूलित गरिनेछ।'
                : 'Local weather, wholesale prices and crop advisories will be tailored to your region.'}
            </p>

            <div className="mt-5 space-y-3.5">
              {/* Province */}
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'प्रदेश छान्नुहोस्' : 'Province'}
                </label>
                <select
                  value={selectedProvinceId}
                  onChange={handleProvinceChange}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
                >
                  {NEPAL_PROVINCES.map(p => (
                    <option key={p.id} value={p.id}>
                      {isNepali ? p.nameNe : p.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* District */}
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'जिल्ला छान्नुहोस्' : 'District'}
                </label>
                <select
                  value={selectedDistrictId}
                  onChange={handleDistrictChange}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
                >
                  {currentDistricts.map(d => (
                    <option key={d.id} value={d.id}>
                      {isNepali ? d.nameNe : d.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Municipality */}
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'पालिका (महानगर/उपमहानगर/नगर/गाउँपालिका)' : 'Municipality'}
                </label>
                <select
                  value={selectedMunicipality}
                  onChange={(e) => setSelectedMunicipality(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
                >
                  {municipalities.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              {/* Ward */}
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  {isNepali ? 'वडा नं. (ऐच्छिक)' : 'Ward No. (Optional)'}
                </label>
                <input
                  type="text"
                  value={selectedWard}
                  onChange={(e) => setSelectedWard(e.target.value)}
                  placeholder="१"
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2 text-sm text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                variant="primary"
                onClick={() => setStep(2)}
                className="w-full sm:w-auto"
              >
                {isNepali ? 'अगाडि बढ्नुहोस्' : 'Continue'}
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
              {isNepali ? 'तपाईं कुन-कुन बाली लगाउनुहुन्छ?' : 'Which crops do you grow?'}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {isNepali
                ? 'तपाईंले छान्नुभएका बाली सम्बन्धी जानकारी तपाईंको गृहपृष्ठमा प्राथमिकताका साथ देखाइनेछ।'
                : 'Selected crops will be highlighted on your daily farmer dashboard.'}
            </p>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto p-1">
              {POPULAR_CROPS.map(c => {
                const isSelected = chosenCrops.includes(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => toggleCrop(c.id)}
                    type="button"
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-agrogreen-600 bg-agrogreen-50/80 dark:bg-agrogreen-950/50 text-agrogreen-900 dark:text-agrogreen-200 font-semibold'
                        : 'border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300'
                    }`}
                  >
                    <span className="text-lg">{c.icon}</span>
                    <span className="text-xs truncate flex-1">{isNepali ? c.nameNe : c.nameEn}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-agrogreen-600 dark:text-agrogreen-400" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <Button
                variant="secondary"
                onClick={() => setStep(1)}
              >
                {isNepali ? 'पछाडि' : 'Back'}
              </Button>
              <Button
                variant="primary"
                onClick={handleFinish}
                className="flex-1 sm:flex-initial"
              >
                {isNepali ? 'सुरु गर्नुहोस्' : 'Get Started'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
