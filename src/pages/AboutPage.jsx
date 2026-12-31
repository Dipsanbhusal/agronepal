import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, Badge, Button } from '../components/common/UIElements';
import { Sprout, ShieldCheck, PhoneCall, Globe, CheckCircle2, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  const { isNepali } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Hero */}
      <div className="text-center py-6 space-y-3">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-agrogreen-500 to-agrogreen-700 text-white mx-auto flex items-center justify-center text-3xl shadow-md">
          🌱
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
          AgroNep <span className="text-agrogreen-600">एग्रोनेपाल</span>
        </h1>
        <p className="text-base text-zinc-600 dark:text-zinc-300 max-w-lg mx-auto font-medium">
          {isNepali ? 'स्मार्ट कृषि। उन्नत खेती।' : 'Smart Agriculture. Better Farming.'}
        </p>
      </div>

      {/* Mission Card */}
      <Card className="p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white pb-2 border-b border-zinc-100 dark:border-zinc-800">
          {isNepali ? 'हाम्रो उद्देश्य (Our Mission)' : 'Our Mission'}
        </h2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          {isNepali
            ? 'AgroNep नेपालका किसान, कृषि प्राविधिक र उद्यमीहरूका लागि निर्माण गरिएको एक आधुनिक, भरपर्दो र सुलभ कृषि सूचना प्रणाली हो। प्राविधिक ज्ञानको कमी, असन्तुलित मलखाद प्रयोग, अज्ञात रोग तथा कीराको क्षति र बिचौलियाका कारण किसानले उचित मूल्य नपाउने समस्याको समाधान गर्न यो प्रणाली समर्पित छ।'
            : 'AgroNep is an integrated Nepali agricultural platform designed to bridge technical extension knowledge, disease diagnosis, real-time wholesale price transparency, and agro-meteorological advisories for farmers nationwide.'}
        </p>
      </Card>

      {/* Verified Data Sources */}
      <Card className="p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white pb-2 border-b border-zinc-100 dark:border-zinc-800 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-agrogreen-600" />
          <span>{isNepali ? 'तथ्याङ्क तथा आधिकारिक स्रोतहरू' : 'Data Transparency & Sources'}</span>
        </h2>
        <div className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
            <div>
              <strong>नेपाल कृषि अनुसन्धान परिषद् (NARC):</strong>{' '}
              {isNepali ? 'प्रमाणित बीउ जात, रोग तथा कीराको रोकथाम र मलखाद सिफारिस।' : 'Certified varieties, IPM recommendations, and fertilizer regimes.'}
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
            <div>
              <strong>कालीमाटी फलफूल तथा तरकारी बजार विकास समिति:</strong>{' '}
              {isNepali ? 'दैनिक कृषि थोक बजार मूल्य र आगमन परिमाण।' : 'Daily wholesale commodity auctions and arrival statistics.'}
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
            <div>
              <strong>जल तथा मौसम विज्ञान विभाग (DHM):</strong>{' '}
              {isNepali ? 'स्थानीय वर्षा, तापक्रम र कृषि मौसम बुलेटिन।' : 'District precipitation forecasts and agro-meteorological bulletins.'}
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
            <div>
              <strong>कृषि तथा पशुपन्छी विकास मन्त्रालय (MoALD):</strong>{' '}
              {isNepali ? 'सरकारी कृषि नीति, अनुदान कार्यक्रम र बीमा व्यवस्था।' : 'National agriculture programs, subsidies, and insurance protocols.'}
            </div>
          </div>
        </div>
      </Card>

      {/* Emergency Helpline Contacts */}
      <Card className="p-6 bg-gradient-to-br from-agrogreen-50 via-white to-white dark:from-agrogreen-950/30 dark:to-zinc-900 border-agrogreen-200 dark:border-agrogreen-800 space-y-3">
        <h3 className="text-base font-bold text-agrogreen-900 dark:text-agrogreen-200 flex items-center gap-2">
          <PhoneCall className="w-5 h-5 text-agrogreen-600" />
          <span>{isNepali ? 'आकस्मिक कृषि परामर्श सम्पर्क' : 'Farmer Emergency Hotlines'}</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          {isNepali
            ? 'कुनै पनि बाली रोग वा पशु महामारीको समयमा तत्काल निःशुल्क कल सेन्टरमा फोन गर्नुहोस्:'
            : 'For critical livestock illness or crop disease outbreaks, dial national toll-free helplines:'}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="tel:1161"
            className="px-4 py-2 rounded-xl bg-agrogreen-600 text-white font-bold text-xs shadow-sm hover:bg-agrogreen-700 transition flex items-center gap-1.5"
          >
            <span>किसान कल सेन्टर: ११६१</span>
          </a>
          <a
            href="tel:16600195000"
            className="px-4 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs hover:bg-zinc-100 transition flex items-center gap-1.5"
          >
            <span>टोल-फ्री: १६६००१९५०००</span>
          </a>
        </div>
      </Card>

    </div>
  );
}
