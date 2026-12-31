import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useLocation } from '../contexts/LocationContext';
import { NEPAL_PROVINCES } from '../data/nepallimitsData';
import { Card, Badge, Button } from '../components/common/UIElements';
import { User, Phone, MapPin, Globe, Moon, ShieldCheck, CheckCircle2, Save } from 'lucide-react';

export function ProfilePage() {
  const { isNepali, lang, toggleLanguage } = useLanguage();
  const { location, updateLocation, selectedCrops, setSelectedCrops } = useLocation();

  const [farmerName, setFarmerName] = useState(() => localStorage.getItem('agronep_farmer_name') || 'राम प्रसाद शर्मा');
  const [farmerPhone, setFarmerPhone] = useState(() => localStorage.getItem('agronep_farmer_phone') || '९८४१२३४५६७');
  const [preferredUnit, setPreferredUnit] = useState(() => localStorage.getItem('agronep_unit') || 'ropani');
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem('agronep_farmer_name', farmerName);
    localStorage.setItem('agronep_farmer_phone', farmerPhone);
    localStorage.setItem('agronep_unit', preferredUnit);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'किसान प्रोफाइल तथा सेटिङ' : 'Farmer Profile & Preferences'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'तपाईंको फार्मको व्यक्तिगत जानकारी र एप प्राथमिकताहरू सुरक्षित गर्नुहोस्।'
            : 'Manage farmer registration, regional units, and language preferences.'}
        </p>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        
        {/* Profile Card */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <div className="w-12 h-12 rounded-2xl bg-agrogreen-100 dark:bg-agrogreen-900/50 text-agrogreen-700 dark:text-agrogreen-300 flex items-center justify-center font-bold text-lg">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-white">
                {isNepali ? 'व्यक्तिगत तथा फार्म विवरण' : 'Personal & Farm Information'}
              </h2>
              <p className="text-xs text-zinc-500">
                {isNepali ? 'स्थान तथा किसान सम्पर्क' : 'Location & contact details'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold mb-1 text-zinc-700 dark:text-zinc-300">
                {isNepali ? 'किसानको नाम:' : 'Farmer Full Name:'}
              </label>
              <input
                type="text"
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1 text-zinc-700 dark:text-zinc-300">
                {isNepali ? 'सम्पर्क मोबाइल नं.:' : 'Mobile Number:'}
              </label>
              <input
                type="text"
                value={farmerPhone}
                onChange={(e) => setFarmerPhone(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1 text-zinc-700 dark:text-zinc-300">
                {isNepali ? 'जिल्ला:' : 'District:'}
              </label>
              <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold">
                {isNepali ? location.districtNameNe : location.districtNameEn}
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1 text-zinc-700 dark:text-zinc-300">
                {isNepali ? 'स्थानीय तह (पालिका):' : 'Municipality:'}
              </label>
              <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold">
                {location.municipality || '—'}
              </div>
            </div>
          </div>
        </Card>

        {/* Preferences Card */}
        <Card className="p-6 space-y-4">
          <h2 className="text-base font-bold text-zinc-900 dark:text-white pb-3 border-b border-zinc-100 dark:border-zinc-800">
            {isNepali ? 'एप प्राथमिकताहरू' : 'App Preferences'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            {/* Preferred Area Unit */}
            <div>
              <label className="block font-semibold mb-1 text-zinc-700 dark:text-zinc-300">
                {isNepali ? 'जग्गा मापन प्रणाली:' : 'Preferred Area Unit:'}
              </label>
              <select
                value={preferredUnit}
                onChange={(e) => setPreferredUnit(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 font-bold"
              >
                <option value="ropani">{isNepali ? 'रोपनी / आना (पहाडी प्रणाली)' : 'Ropani / Aana (Hills)'}</option>
                <option value="bigha">{isNepali ? 'बिघा / कट्ठा (तराई प्रणाली)' : 'Bigha / Kattha (Terai)'}</option>
                <option value="hectare">{isNepali ? 'हेक्टर (अन्तर्राष्ट्रिय)' : 'Hectare (Metric)'}</option>
              </select>
            </div>

            {/* Language Switch */}
            <div>
              <label className="block font-semibold mb-1 text-zinc-700 dark:text-zinc-300">
                {isNepali ? 'भाषा (Language):' : 'Language:'}
              </label>
              <button
                type="button"
                onClick={toggleLanguage}
                className="w-full p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold text-left flex items-center justify-between"
              >
                <span>{isNepali ? 'नेपाली (Nepali)' : 'English'}</span>
                <span className="text-xs text-agrogreen-600 underline">{isNepali ? 'बदल्नुहोस्' : 'Switch'}</span>
              </button>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex items-center justify-end gap-3">
          {isSaved && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              {isNepali ? 'विवरण सुरक्षित गरियो!' : 'Profile Saved!'}
            </span>
          )}
          <Button type="submit" variant="primary">
            <Save className="w-4 h-4 mr-1.5" />
            {isNepali ? 'विवरण सुरक्षित गर्नुहोस्' : 'Save Changes'}
          </Button>
        </div>

      </form>

    </div>
  );
}
