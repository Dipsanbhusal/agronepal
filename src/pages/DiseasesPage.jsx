import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { DISEASES_DATA, MOCK_SCAN_SAMPLES } from '../data/diseasesData';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  Camera,
  Upload,
  Search,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  RefreshCw,
  ChevronRight,
  ShieldAlert,
  Info
} from 'lucide-react';

export function DiseasesPage() {
  const { isNepali } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('identifier'); // 'identifier' or 'library'
  const [selectedSample, setSelectedSample] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const filteredDiseases = DISEASES_DATA.filter(d => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      d.nameNe.toLowerCase().includes(q) ||
      d.nameEn.toLowerCase().includes(q) ||
      d.pathogen.toLowerCase().includes(q) ||
      d.affectedCropsNe.some(c => c.includes(q))
    );
  });

  const handleScanSample = (sample) => {
    setSelectedSample(sample);
    setIsScanning(true);
    setScanResult(null);

    // Simulate realistic AI analysis latency
    setTimeout(() => {
      setIsScanning(false);
      setScanResult(sample);
    }, 1500);
  };

  const handleResetScan = () => {
    setSelectedSample(null);
    setScanResult(null);
    setIsScanning(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'रोग तथा कीरा पहिचान र नियन्त्रण' : 'Pest & Disease Identification'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'बिरुवाको बिरामी पातको फोटो खिचेर वा छनोट गरी तत्काल सम्भावित रोग पत्ता लगाउनुहोस् र एकीकृत शत्रुजीव व्यवस्थापन (IPM) विधि अपनाउनुहोस्।'
            : 'Capture or upload diseased plant photos for simulated AI diagnosis and practical IPM remediation.'}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 gap-6 text-sm font-bold">
        <button
          onClick={() => setActiveTab('identifier')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'identifier'
              ? 'border-agrogreen-600 text-agrogreen-600 dark:text-agrogreen-400'
              : 'border-transparent text-zinc-400 hover:text-zinc-700'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>{isNepali ? 'AI फोटो पहिचान' : 'AI Image Identifier'}</span>
        </button>
        <button
          onClick={() => setActiveTab('library')}
          className={`pb-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'library'
              ? 'border-agrogreen-600 text-agrogreen-600 dark:text-agrogreen-400'
              : 'border-transparent text-zinc-400 hover:text-zinc-700'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>{isNepali ? 'रोग तथा कीरा पुस्तकालय' : 'Disease Database'}</span>
        </button>
      </div>

      {activeTab === 'identifier' ? (
        <div className="space-y-6">
          
          {/* Scanner Box Card */}
          <Card className="p-6 sm:p-8 bg-gradient-to-b from-white to-zinc-50/50 dark:from-zinc-900 dark:to-zinc-900/60 border-2 border-dashed border-zinc-300 dark:border-zinc-700 text-center">
            
            {!scanResult && !isScanning ? (
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-agrogreen-50 dark:bg-agrogreen-950/60 text-agrogreen-600 dark:text-agrogreen-400 mx-auto flex items-center justify-center">
                  <Camera className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {isNepali ? 'रोगग्रस्त पात वा फलको फोटो जाँच्नुहोस्' : 'Scan Diseased Leaf or Crop'}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {isNepali
                      ? 'स्पष्ट, उज्यालो प्रकाशमा दाग वा कीरा देखिने गरी फोटो लिनुहोस्।'
                      : 'Take a clear, well-lit close-up photo showing symptoms.'}
                  </p>
                </div>

                {/* Simulated Camera & Upload triggers */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <Button
                    variant="primary"
                    onClick={() => handleScanSample(MOCK_SCAN_SAMPLES[0])}
                    className="w-full sm:w-auto"
                  >
                    <Camera className="w-4 h-4 mr-1.5" />
                    {isNepali ? '📷 फोटो खिच्नुहोस्' : 'Take Photo'}
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handleScanSample(MOCK_SCAN_SAMPLES[1])}
                    className="w-full sm:w-auto"
                  >
                    <Upload className="w-4 h-4 mr-1.5" />
                    {isNepali ? '🖼️ ग्यालरीबाट छान्नुहोस्' : 'Upload Image'}
                  </Button>
                </div>

                {/* Sample selection quick pills */}
                <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800">
                  <span className="text-xs font-semibold text-zinc-400 block mb-2">
                    {isNepali ? 'वा डेमो नमुना छानेर हेर्नुहोस्:' : 'Or try demo specimen scan:'}
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {MOCK_SCAN_SAMPLES.map(sample => (
                      <button
                        key={sample.sampleId}
                        onClick={() => handleScanSample(sample)}
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-agrogreen-500 transition"
                      >
                        {sample.cropNe}: {sample.diseaseNameNe}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : isScanning ? (
              /* Scanning Animation State */
              <div className="py-12 flex flex-col items-center justify-center space-y-4">
                <div className="relative w-20 h-20 rounded-full border-4 border-agrogreen-200 border-t-agrogreen-600 animate-spin flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-agrogreen-600" />
                </div>
                <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200 animate-pulse">
                  {isNepali ? 'कृषि एआईले लक्षण विश्लेषण गर्दैछ...' : 'AI analyzing leaf patterns...'}
                </h3>
                <p className="text-xs text-zinc-400 max-w-xs">
                  {isNepali
                    ? 'पातका दाग, ढुसीको संरचना र रंगको गहन विश्लेषण भइरहेको छ।'
                    : 'Extracting lesion geometry, color variances, and pathology markers.'}
                </p>
              </div>
            ) : (
              /* Diagnosis Result Display */
              <div className="max-w-2xl mx-auto text-left space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                      {isNepali ? 'विश्लेषण सम्पन्न' : 'Analysis Complete'}
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={handleResetScan} className="text-xs">
                    <RefreshCw className="w-3.5 h-3.5 mr-1" />
                    {isNepali ? 'अर्को फोटो' : 'Scan New'}
                  </Button>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-zinc-400 uppercase">
                        {isNepali ? 'सम्भावित रोग पहिचान:' : 'Identified Disease:'}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
                        {scanResult.diseaseNameNe}
                      </h2>
                      <span className="text-xs text-zinc-500">
                        {isNepali ? 'बाली' : 'Crop'}: <strong className="text-zinc-800 dark:text-zinc-200">{scanResult.cropNe}</strong>
                      </span>
                    </div>

                    <div className="sm:text-right">
                      <span className="text-[10px] text-zinc-400 uppercase block">
                        {isNepali ? 'विश्वास स्तर (Confidence):' : 'Confidence Level:'}
                      </span>
                      <span className="text-2xl sm:text-3xl font-black text-emerald-700 dark:text-emerald-400">
                        {scanResult.confidence}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Detected Symptoms */}
                <div>
                  <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
                    {isNepali ? 'पत्ता लागेका लक्षणहरू' : 'Detected Symptoms'}
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                    {scanResult.detectedSymptomsNe.map((sym, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Immediate Action */}
                <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-agrogreen-600" />
                    <span>{isNepali ? 'तात्कालिक सिफारिस' : 'Recommended Management'}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {scanResult.recommendedActionNe}
                  </p>
                </div>

                {/* Link to Full Disease Profile */}
                <div className="pt-2 flex justify-between items-center">
                  <Link
                    to={`/diseases/${scanResult.diseaseId}`}
                    className="text-xs sm:text-sm font-bold text-agrogreen-600 dark:text-agrogreen-400 hover:underline flex items-center gap-1"
                  >
                    <span>{isNepali ? 'विस्तृत रोकथाम तथा औषधि विधि हेर्नुहोस्' : 'View Full IPM Guide & Dosages'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Important Disclaimer */}
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-[11px] text-amber-800 dark:text-amber-300 flex items-start gap-2">
                  <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p>
                    {isNepali
                      ? 'नोट: यो एआई नमुना विश्लेषण हो। खेतमा व्यापक प्रकोप देखिएमा नजिकैको कृषि ज्ञान केन्द्रका प्राविधिकसँग प्रत्यक्ष सल्लाह लिनुहोस्।'
                      : 'Notice: This is demonstration AI diagnostic output. For severe infestations, consult your district Krishi Gyan Kendra.'}
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>
      ) : (
        /* Disease Library Database Tab */
        <div className="space-y-4">
          
          {/* Search Bar */}
          <div className="relative max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isNepali ? 'रोग वा कीराको नाम खोज्नुहोस्...' : 'Search disease or pest...'}
              className="w-full bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 rounded-xl pl-9 pr-4 py-2.5 text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-agrogreen-500"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDiseases.map(disease => (
              <Card key={disease.id} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-3xl">{disease.icon}</span>
                      <div>
                        <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                          {isNepali ? disease.nameNe : disease.nameEn}
                        </h3>
                        <p className="text-xs text-zinc-400 italic">{disease.pathogen}</p>
                      </div>
                    </div>
                    <Badge variant={disease.severity === 'critical' ? 'red' : 'amber'} size="xs">
                      {disease.severity === 'critical' ? (isNepali ? 'गम्भीर' : 'Critical') : (isNepali ? 'उच्च' : 'High')}
                    </Badge>
                  </div>

                  {/* Affected Crops */}
                  <div className="flex items-center gap-1.5 flex-wrap my-2">
                    <span className="text-[11px] text-zinc-400 font-medium">{isNepali ? 'प्रभावित बाली:' : 'Crops:'}</span>
                    {disease.affectedCropsNe.map((c, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 font-semibold">
                        {c}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2 leading-relaxed mt-2">
                    {isNepali ? disease.symptomsNe[0] : disease.symptomsEn[0]}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                  <span className="text-[11px] text-zinc-400 truncate max-w-[180px]">{disease.source}</span>
                  <Link
                    to={`/diseases/${disease.id}`}
                    className="text-xs font-semibold text-agrogreen-600 hover:text-agrogreen-700 dark:text-agrogreen-400 flex items-center gap-1"
                  >
                    <span>{isNepali ? 'पूर्ण उपचार विधि' : 'Full Guide'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
