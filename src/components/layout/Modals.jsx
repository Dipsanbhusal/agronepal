import React, { useState } from 'react';
import { useLocation } from '../../contexts/LocationContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { NEPAL_PROVINCES } from '../../data/nepallimitsData';
import { Modal } from '../common/FeedbackModals';
import { Button } from '../common/UIElements';
import { MapPin } from 'lucide-react';

export function LocationModal({ isOpen, onClose }) {
  const { location, updateLocation } = useLocation();
  const { isNepali } = useLanguage();

  const [provinceId, setProvinceId] = useState(location.provinceId || 'bagmati');
  const [districtId, setDistrictId] = useState(location.districtId || 'kathmandu');
  const [municipality, setMunicipality] = useState(location.municipality || 'काठमाडौँ महानगरपालिका');
  const [ward, setWard] = useState(location.ward || '१');

  const selectedProv = NEPAL_PROVINCES.find(p => p.id === provinceId) || NEPAL_PROVINCES[2];
  const currentDistricts = selectedProv.districts;
  const selectedDist = currentDistricts.find(d => d.id === districtId) || currentDistricts[0];
  const municipalities = selectedDist?.municipalities || [];

  const handleProvinceChange = (e) => {
    const pId = e.target.value;
    setProvinceId(pId);
    const p = NEPAL_PROVINCES.find(item => item.id === pId);
    if (p && p.districts.length > 0) {
      setDistrictId(p.districts[0].id);
      setMunicipality(p.districts[0].municipalities[0] || '');
    }
  };

  const handleDistrictChange = (e) => {
    const dId = e.target.value;
    setDistrictId(dId);
    const d = currentDistricts.find(item => item.id === dId);
    if (d && d.municipalities.length > 0) {
      setMunicipality(d.municipalities[0]);
    }
  };

  const handleSave = () => {
    updateLocation({
      provinceId: selectedProv.id,
      provinceNameNe: selectedProv.nameNe,
      provinceNameEn: selectedProv.nameEn,
      districtId: selectedDist.id,
      districtNameNe: selectedDist.nameNe,
      districtNameEn: selectedDist.nameEn,
      municipality,
      ward
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isNepali ? 'स्थान छनोट गर्नुहोस्' : 'Select Farm Location'}
    >
      <div className="space-y-4 text-sm">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {isNepali
            ? 'तपाईंले रोज्नुभएको जिल्ला अनुसार मौसम पूर्वानुमान, बजार मूल्य र कृषि सेवाहरू देखा पर्नेछन्।'
            : 'Weather forecasts, market prices, and agro-services will be customized for your selected district.'}
        </p>

        {/* Province */}
        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            {isNepali ? 'प्रदेश' : 'Province'}
          </label>
          <select
            value={provinceId}
            onChange={handleProvinceChange}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2.5 font-medium text-zinc-800 dark:text-zinc-200"
          >
            {NEPAL_PROVINCES.map(p => (
              <option key={p.id} value={p.id}>{isNepali ? p.nameNe : p.nameEn}</option>
            ))}
          </select>
        </div>

        {/* District */}
        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            {isNepali ? 'जिल्ला' : 'District'}
          </label>
          <select
            value={districtId}
            onChange={handleDistrictChange}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2.5 font-medium text-zinc-800 dark:text-zinc-200"
          >
            {currentDistricts.map(d => (
              <option key={d.id} value={d.id}>{isNepali ? d.nameNe : d.nameEn}</option>
            ))}
          </select>
        </div>

        {/* Municipality */}
        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            {isNepali ? 'पालिका' : 'Municipality'}
          </label>
          <select
            value={municipality}
            onChange={(e) => setMunicipality(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2.5 font-medium text-zinc-800 dark:text-zinc-200"
          >
            {municipalities.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Ward */}
        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            {isNepali ? 'वडा नं.' : 'Ward No.'}
          </label>
          <input
            type="text"
            value={ward}
            onChange={(e) => setWard(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2 font-medium text-zinc-800 dark:text-zinc-200"
          />
        </div>

        <div className="pt-2 flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            {isNepali ? 'रद्द गर्नुहोस्' : 'Cancel'}
          </Button>
          <Button variant="primary" onClick={handleSave}>
            {isNepali ? 'सुरक्षित गर्नुहोस्' : 'Save Location'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export function NotificationModal({ isOpen, onClose }) {
  const { isNepali } = useLanguage();

  const mockNotifications = [
    {
      id: 'n1',
      titleNe: '🔔 मौसम चेतावनी: भारी वर्षा सम्भावना',
      titleEn: '🔔 Weather Alert: Heavy Rain Warning',
      descNe: 'काठमाडौँ तथा आसपासका पहाडी क्षेत्रमा आज अपराह्न मेघगर्जनसहित पानी पर्ने सम्भावना भएकाले स्प्रे कार्य स्थगित गर्नुहोस्।',
      descEn: 'Afternoon thunderstorms expected in valley and surrounding hills. Suspend spraying operations.',
      timeNe: '१ घण्टा अगाडि',
      timeEn: '1 hour ago',
      urgent: true
    },
    {
      id: 'n2',
      titleNe: '🌾 कृषि सल्लाह: धानमा युरिया टपड्रेसिङ',
      titleEn: '🌾 Farm Advisory: Urea Top Dressing',
      descNe: 'रोपाइँ भएको ३० दिन पुगेका खेतमा दोस्रो पटक युरिया मल टपड्रेसिङ गर्ने उपयुक्त समय भएको छ।',
      descEn: 'Optimal time for second top-dressing of Urea for 30-day paddy tillers.',
      timeNe: '५ घण्टा अगाडि',
      timeEn: '5 hours ago',
      urgent: false
    },
    {
      id: 'n3',
      titleNe: '💰 बजार मूल्य: गोलभेडाको भाउ वृद्धि',
      titleEn: '💰 Market Price: Tomato Rates Surged',
      descNe: 'कालीमाटी बजारमा लोकल गोलभेडाको औसत थोक मूल्य प्रतिकेजी रु. ५२ पुगेको छ (+८%)।',
      descEn: 'Local tomato wholesale price reached Rs. 52/kg at Kalimati (+8%).',
      timeNe: 'आज बिहान ०६:३०',
      timeEn: 'Today 06:30 AM',
      urgent: false
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isNepali ? 'सूचना तथा अलर्टहरू' : 'Notifications & Alerts'}
    >
      <div className="space-y-3">
        {mockNotifications.map(n => (
          <div
            key={n.id}
            className={`p-3.5 rounded-2xl border ${
              n.urgent
                ? 'bg-red-50/60 dark:bg-red-950/40 border-red-200 dark:border-red-900/50'
                : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                {isNepali ? n.titleNe : n.titleEn}
              </h4>
              <span className="text-[10px] text-zinc-400 font-medium">
                {isNepali ? n.timeNe : n.timeEn}
              </span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1">
              {isNepali ? n.descNe : n.descEn}
            </p>
          </div>
        ))}

        <div className="pt-2 flex justify-end">
          <Button variant="secondary" size="sm" onClick={onClose}>
            {isNepali ? 'बन्द गर्नुहोस्' : 'Close'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
