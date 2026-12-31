import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { DISEASES_DATA } from '../data/diseasesData';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  ArrowLeft,
  AlertTriangle,
  ShieldCheck,
  Leaf,
  Bug,
  AlertCircle,
  FlaskConical,
  ShieldAlert,
  Calendar,
  Share2
} from 'lucide-react';

export function DiseaseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isNepali } = useLanguage();

  const disease = DISEASES_DATA.find(d => d.id === id);

  if (!disease) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-200">
          {isNepali ? 'रोग विवरण फेला परेन' : 'Disease profile not found'}
        </h2>
        <Button variant="primary" size="sm" onClick={() => navigate('/diseases')} className="mt-4">
          {isNepali ? 'रोग सूचीमा फर्कनुहोस्' : 'Back to disease library'}
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Back navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/diseases"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-600 hover:text-agrogreen-600 dark:text-zinc-400 dark:hover:text-zinc-200 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isNepali ? 'रोग तथा कीरा सूची' : 'Back to diseases'}</span>
        </Link>
      </div>

      {/* Header Card */}
      <Card className="bg-gradient-to-br from-white to-zinc-50 dark:from-zinc-900 dark:to-zinc-900/60 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{disease.icon}</span>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <Badge variant={disease.severity === 'critical' ? 'red' : 'amber'} size="xs">
                  {disease.severity === 'critical' ? (isNepali ? 'अति संवेदनशील' : 'Critical') : (isNepali ? 'मध्यम/उच्च' : 'High')}
                </Badge>
                <span className="text-xs text-zinc-400 italic">{disease.pathogen}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
                {isNepali ? disease.nameNe : disease.nameEn}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-400 font-semibold">{isNepali ? 'प्रभावित बाली:' : 'Affected crops:'}</span>
            {disease.affectedCropsNe.map((c, i) => (
              <span key={i} className="text-xs px-2.5 py-1 rounded-xl bg-agrogreen-100 dark:bg-agrogreen-900/50 text-agrogreen-800 dark:text-agrogreen-300 font-bold">
                {c}
              </span>
            ))}
          </div>
        </div>
      </Card>

      {/* Symptoms */}
      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <span>{isNepali ? 'मुख्य लक्षणहरू (Symptoms)' : 'Symptoms'}</span>
        </h2>
        <Card className="space-y-2">
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
            {(isNepali ? disease.symptomsNe : disease.symptomsEn).map((sym, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                <span className="leading-relaxed">{sym}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* Favorable Conditions */}
      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Leaf className="w-5 h-5 text-agrogreen-600" />
          <span>{isNepali ? 'अनुकूल वातावरण (Favorable Conditions)' : 'Favorable Conditions'}</span>
        </h2>
        <Card>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {isNepali ? disease.favorableConditionsNe : disease.favorableConditionsEn}
          </p>
        </Card>
      </section>

      {/* Integrated Pest Management (IPM) Tabs/Cards */}
      <section className="space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>{isNepali ? 'रोकथाम तथा एकीकृत नियन्त्रण विधि (IPM)' : 'Management & Control'}</span>
        </h2>

        {/* 1. Cultural & Preventive */}
        <Card className="border-l-4 border-l-blue-500">
          <h3 className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider mb-2">
            {isNepali ? '१. भौतिक तथा सस्य व्यवस्थापन (Cultural Control)' : '1. Cultural & Agronomic Control'}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {isNepali ? disease.culturalControlNe : disease.culturalControlEn}
          </p>
          <div className="mt-3 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
            <strong>{isNepali ? 'पूर्वरोकथाम:' : 'Prevention:'}</strong>
            <ul className="mt-1 list-disc list-inside space-y-1">
              {(isNepali ? disease.preventionNe : disease.preventionEn).map((prev, idx) => (
                <li key={idx}>{prev}</li>
              ))}
            </ul>
          </div>
        </Card>

        {/* 2. Biological Control */}
        <Card className="border-l-4 border-l-emerald-500">
          <h3 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-2">
            {isNepali ? '२. जैविक नियन्त्रण (Biological Control)' : '2. Biological Control'}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {isNepali ? disease.biologicalControlNe : disease.biologicalControlEn}
          </p>
        </Card>

        {/* 3. Chemical Control with Warning */}
        <Card className="border-l-4 border-l-amber-500">
          <h3 className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <FlaskConical className="w-4 h-4 text-amber-600" />
            <span>{isNepali ? '३. रासायनिक उपचार (Chemical Control - अन्तिम विकल्प)' : '3. Chemical Control (Last Resort)'}</span>
          </h3>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {isNepali ? disease.chemicalControlNe : disease.chemicalControlEn}
          </p>

          {/* Safety Warning */}
          <div className="mt-4 p-3.5 rounded-xl bg-red-50/80 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-900 dark:text-red-300 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-600" />
            <div>
              <span className="font-bold block">{isNepali ? '⚠️ सुरक्षा तथा स्वास्थ्य सावधानी:' : '⚠️ Precaution & Safety:'}</span>
              <p className="mt-0.5">{isNepali ? disease.safetyWarningNe : disease.safetyWarningEn}</p>
            </div>
          </div>
        </Card>
      </section>

      {/* Footer Source */}
      <div className="text-xs text-zinc-400 p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-800/40 flex items-center justify-between">
        <span>{isNepali ? 'आधिकारिक स्रोत:' : 'Official Source:'} {disease.source}</span>
        <Button variant="secondary" size="sm" onClick={() => navigate('/ask')} className="text-xs">
          {isNepali ? 'AI लाई थप सोध्नुहोस्' : 'Ask AI'}
        </Button>
      </div>

    </div>
  );
}
