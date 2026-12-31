import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  ne: {
    // App Branding
    appName: 'AgroNep',
    appSubName: 'एग्रोनेपाल',
    tagline: 'स्मार्ट कृषि। उन्नत खेती।',
    greeting: 'नमस्कार किसान! 👋',
    greetingSub: 'तपाईंको खेतीका लागि आवश्यक जानकारी एकै ठाउँमा।',
    
    // Navigation
    navHome: 'गृहपृष्ठ',
    navCrops: 'बाली',
    navDiseases: 'रोग तथा कीरा',
    navWeather: 'मौसम',
    navMarket: 'बजार मूल्य',
    navServices: 'कृषि सेवा',
    navPrograms: 'सरकारी कार्यक्रम',
    navLivestock: 'पशुपालन',
    navNews: 'कृषि समाचार',
    navAdvisory: 'कृषि सल्लाह',
    navAskAI: 'AgroNep सहायक',
    navCalendar: 'कृषि पात्रो',
    navCalculators: 'कृषि क्याल्कुलेटर',
    navSoil: 'माटो तथा पोषण',
    navSeeds: 'बीउ जानकारी',
    navFarm: 'मेरो खेतबारी',
    navFavorites: 'सुरक्षित सामग्री',
    navProfile: 'किसान प्रोफाइल',
    navAbout: 'हाम्रो बारेमा',
    navMore: 'थप',

    // Quick Actions
    qaCrops: 'बाली',
    qaCropsDesc: 'उत्पादन तथा खेती प्रविधि',
    qaDiseases: 'रोग तथा कीरा',
    qaDiseasesDesc: 'पहिचान तथा रोकथाम',
    qaWeather: 'मौसम',
    qaWeatherDesc: 'स्थानीय मौसम र पूर्वानुमान',
    qaMarket: 'बजार मूल्य',
    qaMarketDesc: 'आजको थोक बजार दर',
    qaFertilizer: 'मल तथा पोषण',
    qaFertilizerDesc: 'सन्तुलित पोषक तत्व',
    qaLivestock: 'पशुपालन',
    qaLivestockDesc: 'गाई, बाख्रा, कुखुरा आदि',

    // Search
    searchPlaceholder: 'तपाईंलाई के जानकारी चाहिन्छ? (उदा. धानको रोग, आजको गोलभेडा मूल्य)',
    searchHeading: 'खोजी गर्नुहोस्',
    noResults: 'कुनै परिणाम फेला परेन।',

    // Weather section
    todayWeather: 'आजको कृषि मौसम',
    humidity: 'आर्द्रता',
    rainProbability: 'वर्षाको सम्भावना',
    wind: 'हावाको गति',
    sunrise: 'सूर्योदय',
    sunset: 'सूर्यास्त',
    weatherAdvisory: 'कृषि मौसम सल्लाह',

    // Advisories
    todayAdvisories: 'आजको मुख्य कृषि सल्लाह',
    viewAll: 'सबै हेर्नुहोस्',
    details: 'विस्तृत हेर्नुहोस्',

    // Common Buttons & Labels
    save: 'सुरक्षित गर्नुहोस्',
    saved: 'सुरक्षित गरिएको',
    share: 'साझा गर्नुहोस्',
    cancel: 'रद्द गर्नुहोस्',
    submit: 'पेश गर्नुहोस्',
    calculate: 'हिसाब गर्नुहोस्',
    filter: 'फिल्टर',
    category: 'वर्ग',
    source: 'स्रोत',
    lastUpdated: 'अन्तिम अपडेट',
    demoNotice: 'यो नमुना (डेमो) तथ्याङ्क हो।',
    learnMore: 'थप जान्नुहोस्',
    retry: 'पुनः प्रयास गर्नुहोस्',
    loading: 'लोड हुँदैछ...',
    errorLoading: 'जानकारी लोड गर्न समस्या भयो।',
    emptyState: 'हाल कुनै जानकारी उपलब्ध छैन।',
  },
  en: {
    // App Branding
    appName: 'AgroNep',
    appSubName: 'AgroNep',
    tagline: 'Smart Agriculture. Better Farming.',
    greeting: 'Namaskar Farmer! 👋',
    greetingSub: 'All essential information for your farm in one place.',
    
    // Navigation
    navHome: 'Home',
    navCrops: 'Crops',
    navDiseases: 'Disease & Pest',
    navWeather: 'Weather',
    navMarket: 'Market Prices',
    navServices: 'Agri Services',
    navPrograms: 'Govt Programs',
    navLivestock: 'Livestock',
    navNews: 'Agri News',
    navAdvisory: 'Advisory',
    navAskAI: 'Ask AgroNep',
    navCalendar: 'Farm Calendar',
    navCalculators: 'Calculators',
    navSoil: 'Soil & Nutrition',
    navSeeds: 'Seed Info',
    navFarm: 'My Farm',
    navFavorites: 'Saved Items',
    navProfile: 'Farmer Profile',
    navAbout: 'About AgroNep',
    navMore: 'More',

    // Quick Actions
    qaCrops: 'Crops',
    qaCropsDesc: 'Cultivation & production guides',
    qaDiseases: 'Disease & Pest',
    qaDiseasesDesc: 'Identify & treatment',
    qaWeather: 'Weather',
    qaWeatherDesc: 'Local forecast & alerts',
    qaMarket: 'Market Prices',
    qaMarketDesc: 'Today wholesale prices',
    qaFertilizer: 'Fertilizer & Soil',
    qaFertilizerDesc: 'Nutrient recommendations',
    qaLivestock: 'Livestock',
    qaLivestockDesc: 'Cattle, poultry, fish & more',

    // Search
    searchPlaceholder: 'What information are you looking for? (e.g. Rice blast, Tomato prices)',
    searchHeading: 'Search',
    noResults: 'No results found.',

    // Weather section
    todayWeather: "Today's Agri Weather",
    humidity: 'Humidity',
    rainProbability: 'Rain Probability',
    wind: 'Wind Speed',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    weatherAdvisory: 'Agri Weather Advisory',

    // Advisories
    todayAdvisories: "Today's Key Farm Advisories",
    viewAll: 'View All',
    details: 'View Details',

    // Common Buttons & Labels
    save: 'Bookmark',
    saved: 'Saved',
    share: 'Share',
    cancel: 'Cancel',
    submit: 'Submit',
    calculate: 'Calculate',
    filter: 'Filter',
    category: 'Category',
    source: 'Source',
    lastUpdated: 'Last Updated',
    demoNotice: 'Demonstration / sample data.',
    learnMore: 'Learn More',
    retry: 'Retry',
    loading: 'Loading...',
    errorLoading: 'Could not load data.',
    emptyState: 'No information available right now.',
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('agronep_lang') || 'ne';
  });

  useEffect(() => {
    localStorage.setItem('agronep_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    setLang(prev => (prev === 'ne' ? 'en' : 'ne'));
  };

  const t = (key, fallback = '') => {
    return translations[lang]?.[key] || translations['ne']?.[key] || fallback || key;
  };

  const isNepali = lang === 'ne';

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t, isNepali }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
