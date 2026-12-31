import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { PROGRAMS_DATA } from '../data/programsData';
import { Card, Badge, Button } from '../components/common/UIElements';
import {
  Award,
  CheckCircle2,
  FileText,
  Building,
  HelpCircle,
  ExternalLink,
  ShieldAlert,
  Info
} from 'lucide-react';

export function ProgramsPage() {
  const { isNepali } = useLanguage();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'सरकारी कृषि कार्यक्रम तथा अनुदान' : 'Government Agricultural Grants & Programs'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'नेपाल सरकार, प्रदेश सरकार र स्थानीय तहद्वारा कृषकहरूलाई उपलब्ध गराइने अनुदान, बीमा प्रिमियम छुट र साना सिंचाइ योजनाहरू।'
            : 'Explore official government subsidies, PMAMP modernization projects, crop insurance grants, and youth agri-credits.'}
        </p>
      </div>

      {/* Demo Notice Alert */}
      <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2.5">
        <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <p>
          {isNepali
            ? 'सूचना: तल प्रस्तुत कार्यक्रमहरू नेपाल सरकारका स्वीकृत नीति तथा कार्यक्रममा आधारित नमुना जानकारी हुन्। चालु आर्थिक वर्षको आवेदन मिति र विस्तृत सर्तका लागि सम्बन्धित कृषि ज्ञान केन्द्र वा स्थानीय पालिकाको कृषि शाखामा सम्पर्क गर्नुहोस्।'
            : 'Disclaimer: The subsidies detailed below outline official ministerial policies. Confirm active application rounds with your local municipality.'}
        </p>
      </div>

      {/* Programs List */}
      <div className="space-y-4">
        {PROGRAMS_DATA.map(program => (
          <Card key={program.id} className="p-5 sm:p-6 space-y-4 border-l-4 border-l-agrogreen-600">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="green" size="xs">
                    {program.subsidyPct} {isNepali ? 'सरकारी अनुदान' : 'Subsidy'}
                  </Badge>
                  <span className="text-xs text-zinc-400 font-medium">
                    {isNepali ? program.statusNe : program.statusEn}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white leading-snug">
                  {isNepali ? program.titleNe : program.titleEn}
                </h2>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-1">
                  <Building className="w-3.5 h-3.5 text-agrogreen-600" />
                  <span>{isNepali ? program.organizationNe : program.organizationEn}</span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {isNepali ? program.descriptionNe : program.descriptionEn}
            </p>

            {/* Eligibility & Documents Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
              
              {/* Eligibility */}
              <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-700/60">
                <span className="font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider block mb-1.5">
                  {isNepali ? 'योग्य किसान / मापदण्ड:' : 'Eligibility:'}
                </span>
                <ul className="space-y-1 text-zinc-600 dark:text-zinc-400">
                  {program.eligibilityNe.map((el, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-agrogreen-600 flex-shrink-0 mt-0.5" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Required Documents */}
              <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/70 dark:border-zinc-700/60">
                <span className="font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider block mb-1.5">
                  {isNepali ? 'आवश्यक कागजातहरू:' : 'Required Documents:'}
                </span>
                <ul className="space-y-1 text-zinc-600 dark:text-zinc-400">
                  {program.requiredDocsNe.map((doc, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Application Process */}
            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <strong className="text-zinc-800 dark:text-zinc-200">{isNepali ? 'आवेदन प्रक्रिया:' : 'Application:'}</strong>{' '}
                <span className="text-zinc-600 dark:text-zinc-400">{program.processNe}</span>
              </div>
              <span className="text-[11px] text-zinc-400 font-mono">
                {program.officialSource}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
