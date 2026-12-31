import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { SOIL_TYPES_NEPAL, PH_GUIDE, NUTRIENTS_INFO, SOIL_TEST_CENTERS } from '../data/soilData';
import { Card, Badge, Button } from '../components/common/UIElements';
import { Layers, TestTube, MapPin, CheckCircle2, AlertCircle, Phone, Info } from 'lucide-react';

export function SoilPage() {
  const { isNepali } = useLanguage();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          {isNepali ? 'माटो तथा पोषण व्यवस्थापन' : 'Soil Health & Plant Nutrition'}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {isNepali
            ? 'नेपालका माटोको प्रकार, अम्लीयपन (pH) सुधार, नाइट्रोजन-फस्फोरस-पोटास (NPK) को भूमिका र माटो परीक्षण प्रयोगशालाहरूको सूची।'
            : 'Soil classification across Nepal, pH correction with agricultural lime, nutrient deficiency charts, and lab directory.'}
        </p>
      </div>

      {/* 1. Soil Types of Nepal */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-agrogreen-600" />
          <span>{isNepali ? 'नेपालका मुख्य माटोका प्रकारहरू' : 'Major Soil Types in Nepal'}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SOIL_TYPES_NEPAL.map(soil => (
            <Card key={soil.id} className="p-5 space-y-2 border-t-4 border-t-agrogreen-600">
              <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                {isNepali ? soil.nameNe : soil.nameEn}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {soil.descriptionNe}
              </p>
              <div className="pt-2 text-xs text-zinc-500 space-y-1">
                <div><strong>{isNepali ? 'मुख्य क्षेत्र:' : 'Regions:'}</strong> {soil.regionsNe}</div>
                <div><strong>{isNepali ? 'बनोट:' : 'Texture:'}</strong> {soil.textureNe}</div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 2. Soil pH Scale & Liming Guide */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <TestTube className="w-5 h-5 text-blue-600" />
          <span>{isNepali ? 'माटोको pH मान र सुधार विधि (कृषि चुन)' : 'Soil pH & Liming Management'}</span>
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-800 text-zinc-500 uppercase text-[11px]">
              <tr>
                <th className="p-3.5 font-bold">{isNepali ? 'pH मान' : 'pH Range'}</th>
                <th className="p-3.5 font-bold">{isNepali ? 'अवस्था' : 'Status'}</th>
                <th className="p-3.5 font-bold">{isNepali ? 'सुधारका लागि गर्नुपर्ने कार्य' : 'Action Required'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-medium">
              {PH_GUIDE.map((item, idx) => (
                <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="p-3.5 font-mono font-bold text-zinc-900 dark:text-zinc-100">{item.range}</td>
                  <td className="p-3.5 font-bold text-agrogreen-700 dark:text-agrogreen-300">{item.statusNe}</td>
                  <td className="p-3.5 text-zinc-600 dark:text-zinc-300">{item.actionNe}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Essential Nutrients & Deficiencies */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{isNepali ? 'पोषक तत्वहरूको भूमिका र कमीका लक्षणहरू' : 'Plant Nutrients & Deficiencies'}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {NUTRIENTS_INFO.map(n => (
            <Card key={n.symbol} className="p-4 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center font-black text-sm text-agrogreen-600 dark:text-agrogreen-400">
                  {n.symbol}
                </span>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white">{n.nameNe}</h4>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                <strong>{isNepali ? 'भूमिका:' : 'Role:'}</strong> {n.roleNe}
              </p>
              <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 p-2 rounded-xl">
                <strong>{isNepali ? 'कमीका लक्षण:' : 'Deficiency:'}</strong> {n.deficiencyNe}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. Soil Testing Labs Directory */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <MapPin className="w-5 h-5 text-red-500" />
          <span>{isNepali ? 'नेपालका मुख्य माटो परीक्षण प्रयोगशालाहरू' : 'Soil Testing Laboratories'}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SOIL_TEST_CENTERS.map((lab, i) => (
            <Card key={i} className="p-3.5 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white">{lab.nameNe}</h4>
                <p className="text-xs text-zinc-500 mt-1">{lab.locationNe}</p>
              </div>
              <div className="mt-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <a
                  href={`tel:${lab.phone}`}
                  className="text-xs font-semibold text-agrogreen-600 hover:underline flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{lab.phone}</span>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </section>

    </div>
  );
}
