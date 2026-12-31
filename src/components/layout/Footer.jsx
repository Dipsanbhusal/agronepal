import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { PhoneCall, ShieldCheck, Heart } from 'lucide-react';

export function Footer() {
  const { isNepali } = useLanguage();

  return (
    <footer className="bg-white dark:bg-zinc-900 border-t border-zinc-200/80 dark:border-zinc-800 mt-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              <span className="text-xl font-black text-zinc-900 dark:text-white tracking-tight">
                AgroNep <span className="text-sm font-semibold text-agrogreen-600 dark:text-agrogreen-400">एग्रोनेपाल</span>
              </span>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
              {isNepali
                ? 'नेपाली किसान र कृषि व्यवसायीहरूलाई समर्पित डिजिटल कृषि सहायता प्रणाली। सही सूचना, समयमै सल्लाह र सहज बजार पहुँच।'
                : 'Digital agricultural platform empowering Nepali farmers with timely weather intelligence, disease identification, wholesale rates, and sustainable practices.'}
            </p>
            <p className="text-xs font-semibold text-agrogreen-700 dark:text-agrogreen-400">
              {isNepali ? 'कृषकका लागि प्रविधि र जानकारी' : 'Technology & Knowledge for Farmers'}
            </p>

            {/* Helpline banner */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-agrogreen-50 dark:bg-agrogreen-950/60 border border-agrogreen-200 dark:border-agrogreen-800 text-xs font-semibold text-agrogreen-800 dark:text-agrogreen-300 mt-2">
              <PhoneCall className="w-4 h-4 text-agrogreen-600" />
              <span>{isNepali ? 'राष्ट्रिय किसान कल सेन्टर टोल-फ्री: ११६१ / १६६००१९५०००' : 'National Farmer Call Center: 1161 (Toll-Free)'}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider mb-3">
              {isNepali ? 'उपयोगी लिङ्कहरू' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link to="/crops" className="hover:text-agrogreen-600 transition">
                  {isNepali ? 'बाली उत्पादन निर्देशिका' : 'Crop Library'}
                </Link>
              </li>
              <li>
                <Link to="/diseases" className="hover:text-agrogreen-600 transition">
                  {isNepali ? 'रोग तथा कीरा पहिचान' : 'Pest Identification'}
                </Link>
              </li>
              <li>
                <Link to="/market" className="hover:text-agrogreen-600 transition">
                  {isNepali ? 'कालीमाटी थोक बजार मूल्य' : 'Wholesale Market Rates'}
                </Link>
              </li>
              <li>
                <Link to="/calendar" className="hover:text-agrogreen-600 transition">
                  {isNepali ? 'कृषि पात्रो (१२ महिना)' : 'Krishi Patro Calendar'}
                </Link>
              </li>
              <li>
                <Link to="/calculators" className="hover:text-agrogreen-600 transition">
                  {isNepali ? 'बीउ तथा मल क्याल्कुलेटर' : 'Agri Calculators'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Official & Legal */}
          <div>
            <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider mb-3">
              {isNepali ? 'संस्थागत तथा स्रोत' : 'About & Sources'}
            </h4>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link to="/about" className="hover:text-agrogreen-600 transition">
                  {isNepali ? 'हाम्रो बारेमा' : 'About AgroNep'}
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-agrogreen-600 transition">
                  {isNepali ? 'सरकारी कृषि अनुदान' : 'Government Programs'}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-agrogreen-600 transition">
                  {isNepali ? 'कृषि ज्ञान केन्द्र सम्पर्क' : 'Krishi Gyan Kendra'}
                </Link>
              </li>
              <li>
                <span className="text-xs text-zinc-400 block pt-1">
                  {isNepali ? 'स्रोत: NARC, कृषि मन्त्रालय, कालीमाटी बजार' : 'Sources: NARC, MoALD, Kalimati Board'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <p className="flex items-center gap-1">
            <span>© २०८१ AgroNep (एग्रोनेपाल). सर्वाधिकार सुरक्षित।</span>
          </p>
          <p className="flex items-center gap-1 text-[11px] text-zinc-400">
            <ShieldCheck className="w-3.5 h-3.5 text-agrogreen-600" />
            <span>{isNepali ? 'प्रामाणिक र सुरक्षित कृषि सूचना' : 'Verified Nepali Agronomic Information'}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
