# 🛠️ AgroNep (एग्रोनेपाल) — Developer Guide & Implementation Roadmap

Welcome to the **AgroNep** developer documentation. This document serves as the technical blueprint for engineering teams and contributors to extend AgroNep from its current frontend foundation into a production-grade, cloud-connected agricultural ecosystem.

---

## 📑 Table of Contents
1. [Architecture Overview & Evolution](#1-architecture-overview--evolution)
2. [Real Data & External API Integrations](#2-real-data--external-api-integrations)
   - [A. Live Agro-Weather API (Open-Meteo / DHM)](#a-live-agro-weather-api-open-meteo--dhm)
   - [B. Kalimati & Regional Market Prices](#b-kalimati--regional-market-prices)
   - [C. Agricultural News Feeds](#c-agricultural-news-feeds)
3. [Firebase Cloud Sync & Google Authentication](#3-firebase-cloud-sync--google-authentication)
   - [A. Firebase Configuration](#a-firebase-configuration)
   - [B. Authentication (Google Sign-In)](#b-authentication-google-sign-in)
   - [C. Cloud Firestore Data Schema](#c-cloud-firestore-data-schema)
   - [D. Firestore Security Rules](#d-firestore-security-rules)
   - [E. Offline Persistence & Migration from LocalStorage](#e-offline-persistence--migration-from-localstorage)
4. [Expanding Agricultural Datasets](#4-expanding-agricultural-datasets)
   - [A. Crop Data Expansion Schema](#a-crop-data-expansion-schema)
   - [B. Pest & Disease Pathology Expansion](#b-pest--disease-pathology-expansion)
   - [C. Data Contribution Pipeline](#c-data-contribution-pipeline)
5. [AI Assistant (Ask AgroNep) & Gemini LLM Integration](#5-ai-assistant-ask-agronep--gemini-llm-integration)
   - [A. Architecture: Rule-Engine to Multimodal LLM](#a-architecture-rule-engine-to-multimodal-llm)
   - [B. Context-Aware Prompt Engineering](#b-context-aware-prompt-engineering)
   - [C. Agronomic Safety & Chemical Dosage Guardrails](#c-agronomic-safety--chemical-dosage-guardrails)
   - [D. Expanded Nepali Agricultural QA Knowledge Base](#d-expanded-nepali-agricultural-qa-knowledge-base)
6. [Environment Variables & Security](#6-environment-variables--security)
7. [Deployment & CI/CD](#7-deployment--cicd)

---

## 1. Architecture Overview & Evolution

```
┌────────────────────────────────────────────────────────────────────────┐
│                        AgroNep Client (React 18 + Vite)                │
├──────────────────────────────────┬─────────────────────────────────────┤
│ Presentation Layer (Tailwind CSS)│ State & Contexts                    │
│ - Responsive Mobile Bottom Nav   │ - LanguageContext (Bilingual ne/en) │
│ - Desktop Sidebar & Header       │ - LocationContext (77 Districts)    │
│ - Interactive Data Visualizers   │ - FarmContext (Cloud synced)        │
│ - Multimodal Photo Scanner       │ - FavoritesContext                  │
├──────────────────────────────────┼─────────────────────────────────────┤
│ Service Abstraction Layer        │ Data Sources                        │
│ - weatherService.js              │ ├── Open-Meteo / DHM API            │
│ - marketService.js               │ ├── Kalimati Board Live Scraping/API│
│ - newsService.js                 │ ├── Nepal Agri News RSS Aggregator  │
│ - aiService.js (Gemini API)      │ ├── Google Gemini 1.5/2.0 Multimodal│
│ - firebaseService.js             │ └── Cloud Firestore / Auth          │
└──────────────────────────────────┴─────────────────────────────────────┘
```

---

## 2. Real Data & External API Integrations

### A. Live Agro-Weather API (Open-Meteo / DHM)

To replace mock weather with live weather, use **Open-Meteo**. It requires **no API key**, supports high-precision GPS coordinates for all 77 districts of Nepal, and provides agricultural variables (soil moisture, precipitation probability, solar radiation, wind speed).

#### District Coordinates Mapping (`src/data/nepalCoordinates.js`):
```javascript
export const DISTRICT_COORDINATES = {
  kathmandu: { lat: 27.7172, lon: 85.3240, nameNe: 'काठमाडौँ' },
  chitwan: { lat: 27.5291, lon: 84.3542, nameNe: 'चितवन' },
  kaski: { lat: 28.2096, lon: 83.9856, nameNe: 'कास्की' },
  jhapa: { lat: 26.6437, lon: 87.9942, nameNe: 'झापा' },
  rupandehi: { lat: 27.6000, lon: 83.4500, nameNe: 'रुपन्देही' },
  jumla: { lat: 29.2747, lon: 82.1838, nameNe: 'जुम्ला' },
  kailali: { lat: 28.7118, lon: 80.5694, nameNe: 'कैलाली' },
  // Map remaining 70 districts similarly
};
```

#### Weather Service Implementation (`src/services/weatherService.js`):
```javascript
import { DISTRICT_COORDINATES } from '../data/nepalCoordinates';
import { DISTRICT_WEATHER_DATA } from '../data/weatherData'; // Fallback

export async function fetchLiveWeather(districtId = 'kathmandu') {
  const coords = DISTRICT_COORDINATES[districtId] || DISTRICT_COORDINATES.kathmandu;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKathmandu`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather network error');
    const data = await res.json();

    const current = data.current;
    const daily = data.daily;

    // Calculate Spray Suitability
    const isRaining = current.precipitation_probability > 40;
    const isWindy = current.wind_speed_10m > 15;
    let sprayStatus = 'good';
    let sprayAdviceNe = 'उत्तम अवस्था: हावा मन्द छ र वर्षाको सम्भावना न्यून छ।';
    if (isRaining) {
      sprayStatus = 'bad';
      sprayAdviceNe = 'प्रतिकूल: वर्षाको सम्भावना उच्च रहेकाले विषादी छर्कनबाट बच्नुहोस्।';
    } else if (isWindy) {
      sprayStatus = 'caution';
      sprayAdviceNe = 'सावधानी: हावाको गति बढी भएकाले विषादी उडेर खेर जान सक्छ।';
    }

    return {
      districtId,
      nameNe: coords.nameNe,
      temp: Math.round(current.temperature_2m),
      tempMin: Math.round(daily.temperature_2m_min[0]),
      tempMax: Math.round(daily.temperature_2m_max[0]),
      humidity: current.relative_humidity_2m,
      rainProbability: current.precipitation_probability || 0,
      windKmh: Math.round(current.wind_speed_10m),
      sprayStatus,
      spraySuitabilityNe: sprayAdviceNe,
      forecast7Days: daily.time.map((date, idx) => ({
        date,
        tempMax: Math.round(daily.temperature_2m_max[idx]),
        tempMin: Math.round(daily.temperature_2m_min[idx]),
        rainProb: daily.precipitation_probability_max[idx] || 0,
        weatherCode: daily.weather_code[idx]
      }))
    };
  } catch (error) {
    console.warn('Falling back to local agro-weather cache:', error);
    return DISTRICT_WEATHER_DATA[districtId] || DISTRICT_WEATHER_DATA.kathmandu;
  }
}
```

---

### B. Kalimati & Regional Market Prices

#### Source Architecture:
- **Kalimati Development Board API**: `https://kalimatimarket.gov.np/api/daily-prices/en` (or scrape `https://kalimatimarket.gov.np/price`).
- Because of browser CORS, route this through a serverless proxy (Cloudflare Worker, Next.js API route, or Firebase Function).

#### Proxy Function (`functions/getKalimatiPrices.js`):
```javascript
export async function onRequestGet() {
  const targetUrl = 'https://kalimatimarket.gov.np/api/daily-prices/en';
  const response = await fetch(targetUrl, {
    headers: { 'User-Agent': 'AgroNep-Platform/1.0' }
  });
  const data = await response.json();
  return new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
```

---

### C. Agricultural News Feeds

Integrate multiple agricultural RSS feeds:
1. **Ministry of Agriculture (MoALD)**: `https://moald.gov.np/feed/`
2. **NARC Bulletin**: `https://narc.gov.np/press-releases/feed/`
3. **Gorkhapatra Krishi Section**: Custom RSS scraper.
4. **Fallback Feed Aggregator**: Use `rss2json.com` or custom backend microservice to normalize feeds into the `NEWS_DATA` schema.

---

## 3. Firebase Cloud Sync & Google Authentication

### A. Firebase Configuration

Install Firebase SDK:
```bash
npm install firebase
```

Create `src/services/firebase.js`:
```javascript
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import {
  getFirestore,
  enableIndexedDbPersistence,
  collection,
  doc,
  setDoc,
  getDocs,
  onSnapshot,
  query,
  where
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

// Enable offline persistence for low-connectivity rural farm environments
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code === 'failed-precondition') {
    console.warn('Firestore offline persistence failed: Multiple tabs open.');
  } else if (err.code === 'unimplemented') {
    console.warn('Firestore offline persistence is not supported in this browser.');
  }
});
```

---

### B. Authentication (Google Sign-In)

Create `src/contexts/AuthContext.jsx`:
```javascript
import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, googleProvider } from '../services/firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error) {
      console.error('Google Sign-in failed:', error);
      throw error;
    }
  };

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
```

---

### C. Cloud Firestore Data Schema

Every farmer's records are isolated by `userId`:

```
firestore
├── users/ (Collection)
│   └── {userId}/ (Document)
│       ├── displayName: string
│       ├── email: string
│       ├── phone: string
│       ├── provinceId: string
│       ├── districtId: string
│       ├── municipality: string
│       ├── preferredUnit: "ropani" | "bigha" | "hectare"
│       ├── createdAt: timestamp
│       │
│       ├── fields/ (Sub-collection)
│       │   └── {fieldId}/
│       │       ├── nameNe: string
│       │       ├── area: number
│       │       ├── unit: string
│       │       ├── soilTypeNe: string
│       │       └── irrigationNe: string
│       │
│       ├── crops/ (Sub-collection)
│       │   └── {cropLogId}/
│       │       ├── fieldId: string
│       │       ├── cropId: string
│       │       ├── cropNameNe: string
│       │       ├── plantingDate: string
│       │       ├── expectedHarvest: string
│       │       └── statusNe: string
│       │
│       ├── expenses/ (Sub-collection)
│       │   └── {expenseId}/
│       │       ├── date: string
│       │       ├── categoryNe: "बीउ" | "मल" | "श्रम" | "सिंचाइ" | "विषादी"
│       │       ├── amount: number
│       │       └── descriptionNe: string
│       │
│       └── harvests/ (Sub-collection)
│           └── {harvestId}/
│               ├── date: string
│               ├── cropNe: string
│               ├── quantityKg: number
│               ├── sellingRate: number
│               ├── totalIncome: number
│               └── buyerMarketNe: string
```

---

### D. Firestore Security Rules (`firestore.rules`)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Only authenticated users can access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      match /{subcollection}/{document=**} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

---

### E. Upgrading `FarmContext.jsx` with Cloud Sync

Update `src/contexts/FarmContext.jsx` to dynamically switch between **Firestore** (when logged in) and **LocalStorage** (when guest), with an automatic one-click data migration:

```javascript
// Syncing onAuthStateChanged
useEffect(() => {
  if (user) {
    // 1. Subscribe to Firestore user collections
    const unsubFields = onSnapshot(collection(db, `users/${user.uid}/fields`), (snap) => {
      setFields(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    const unsubExpenses = onSnapshot(collection(db, `users/${user.uid}/expenses`), (snap) => {
      setExpenses(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => {
      unsubFields();
      unsubExpenses();
    };
  } else {
    // Load local storage fallback
  }
}, [user]);
```

---

## 4. Expanding Agricultural Datasets

### A. Crop Data Expansion Schema

To add 50+ new Nepali crops (Buckwheat/फापर, Soybean/भटमास, Cardamom varieties, Dragon fruit, Kiwi, Pecan nut, Walnut, Lentil/मुसुरो), use this standardized schema:

```typescript
interface CropDefinition {
  id: string;                       // Unique slug e.g. 'kiwi'
  nameNe: string;                   // 'किबी'
  nameEn: string;                   // 'Kiwi Fruit'
  scientificName: string;           // 'Actinidia deliciosa'
  category: 'cereal' | 'vegetable' | 'fruit' | 'cash';
  altitude: string;                 // '१००० देखि २५०० मिटर'
  durationDays: string;             // 'बहुवर्षीय'
  seasonsNe: string;
  climateNe: string;
  soilNe: string;
  seedRateNe: string;
  recommendedVarietiesNe: string[];
  fertilizer: {
    compost: string;
    dap: string;
    urea: string;
    potash: string;
    micronutrients?: string;
  };
  timeline: Array<{
    step: number;
    titleNe: string;
    titleEn: string;
    descNe: string;
  }>;
  expectedYieldNe: string;
  marketDemandTier: 'high' | 'medium' | 'export';
}
```

### B. Pest & Disease Pathology Expansion

Expand `src/data/diseasesData.js` to cover:
- **Cole crops**: Clubroot, Black rot (*Xanthomonas*), Diamondback moth.
- **Citrus**: Citrus Greening, Canker, Fruit Fly (*Bactrocera*), Powdery mildew.
- **Cereals**: Stem borer, Rice blast, False smut, Rust in wheat (*Puccinia*).
- **Legumes & Solanaceous**: Bacterial wilt (*Ralstonia*), Root knot nematode (*Meloidogyne*), Thrips & Mites.

---

## 5. AI Assistant (Ask AgroNep) & Gemini LLM Integration

### A. Architecture: Rule-Engine to Multimodal LLM

Currently, `src/services/aiService.js` uses intelligent keyword agronomic reasoning. To connect it directly to **Google Gemini (Gemini 1.5 Flash / Pro)**:

```bash
npm install @google/genai
```

Create `src/services/geminiAiService.js`:
```javascript
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

export async function askGeminiAgronomist(userQuery, context = {}, imageBase64 = null) {
  const model = 'gemini-1.5-flash';

  const systemInstruction = `
तपाईं "AgroNep कृषि सहायक" (AgroNep Agri AI Assistant) हुनुहुन्छ।
तपाईं नेपाल कृषि अनुसन्धान परिषद् (NARC) र कृषि मन्त्रालयका अनुमोदित मापदण्ड अनुसार नेपाली किसानहरूलाई सल्लाह दिने वरिष्ठ कृषि वैज्ञानिक तथा बागवानी विज्ञ हुनुहुन्छ।

नियमहरू:
१. सधैं सरल, स्पष्ट र व्यावहारिक नेपाली भाषामा जवाफ दिनुहोस् (आवश्यक परे प्राविधिक शब्द ब्र्याकेटमा राख्नुहोस्)।
२. रासायनिक विषादी अन्तिम विकल्पका रूपमा मात्र सिफारिस गर्नुहोस्। पहिले जैविक र भौतिक (IPM) विधि बताउनुहोस्।
३. अनुमानका आधारमा जोखिमपूर्ण रासायनिक मात्रा मनगढन्ते नबनाउनुहोस्। प्रति लिटर पानीमा वा प्रति रोपनीको सिफारिस मात्र दिनुहोस्।
४. गम्भीर प्रकोपमा नजिकैको "कृषि ज्ञान केन्द्र" वा "भेटेरिनरी अस्पताल" जान सिफारिस गर्नुहोस्।
५. प्रयोगकर्ताको वर्तमान स्थान: ${context.location?.districtNameNe || 'नेपाल'}।
६. किसानले लगाएका बालीहरू: ${context.crops?.join(', ') || 'तोकिएको छैन'}।
`;

  const contents = [];
  if (imageBase64) {
    contents.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: imageBase64
      }
    });
  }
  contents.push({ text: userQuery });

  try {
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.3, // Low temperature for high factual accuracy
        maxOutputTokens: 800
      }
    });

    return {
      text: response.text,
      confidence: 0.95
    };
  } catch (error) {
    console.error('Gemini API Error:', error);
    // Fallback to local rule engine
    return askAgricultureAI(userQuery, context);
  }
}
```

---

### B. Expanded Nepali Agricultural QA Knowledge Base

Add domain-specific few-shot QA pairs in `src/data/agriQABank.js`:

```javascript
export const AGRI_QA_BANK = [
  {
    topic: 'rice_blast',
    qNe: 'धानको पातमा आँखा आकारको खैरो दाग देखियो, के गर्ने?',
    aNe: 'यो धानको ब्लास्ट (मरुवा) रोग हो। तत्काल युरिया मल हाल्न बन्द गर्नुहोस्। खेतमा पानीको चिस्यान कायम राख्नुहोस्। जैविक नियन्त्रणका लागि ट्राइकोडर्मा ५ ग्राम/लिटर वा रासायनिक नियन्त्रणका लागि ट्राइसाइक्लाजोल ७५% डब्ल्यूपी १ ग्राम प्रति लिटर पानीमा मिसाएर छर्कनुहोस्।'
  },
  {
    topic: 'faw_maize',
    qNe: 'मकैको गुभोभित्र कीराले खाएर धुलो फालेको छ, कसरी जोगाउने?',
    aNe: 'यो अमेरिकी फौजी कीरा (FAW) को आक्रमण हो। बिहानको समयमा गुभोभित्र मसिनो बालुवा वा काठको खरानी हाल्नुहोस्। जैविक कीटनाशक (Neem Azadirachtin १५०० ppm) ५ मि.लि./लिटर वा इमामेक्टिन बेन्जोएट ५% एसजी ०.४ ग्राम/लिटर पानीमा मिसाएर गुभो भिज्ने गरी छर्कनुहोस्।'
  },
  {
    topic: 'urea_timing',
    qNe: 'धान रोपेको कति दिनमा युरिया मल हाल्नुपर्छ?',
    aNe: 'धानमा युरिया मल दुई पटक टपड्रेसिङ गर्नुपर्छ: पहिलो पटक रोपाइँको २१ देखि २५ दिनमा (पहिलो गोडमेलपछि) प्रति रोपनी २.५ के.जी., र दोस्रो पटक रोपाइँको ४० देखि ४५ दिनमा (गाँज हाल्ने बेला) प्रति रोपनी २.५ के.जी.।'
  },
  {
    topic: 'tomato_blight',
    qNe: 'टनेलको गोलभेडामा पात कालो भएर डढ्यो, कुन औषधि हाल्ने?',
    aNe: 'यो पछौटे डढुवा (Late Blight) हो। टनेलमा हावा ओहोरदोहोर गराउन प्लास्टिक खुला गर्नुहोस् र रोगी पात टिपेर नष्ट गर्नुहोस्। रोकथामका लागि म्यानकोजेब २.५ ग्राम/लिटर वा रोग फैलिसकेको भए साइमोक्सानिल + म्यानकोजेब (Secttin) २ ग्राम/लिटर पानीमा छर्कनुहोस्।'
  },
  {
    topic: 'ginger_rot',
    qNe: 'अदुवाको फेद गल्ने र पात पहेंलिने रोगको उपचार के हो?',
    aNe: 'यो गानो कुहिने (Rhizome Rot) रोग हो। खेतमा पानी जम्न नदिन ड्याङको निकास खोल्नुहोस्। रोगी बोट माटोसहित हटाएर चुना हाल्नुहोस् र फेद वरिपरि १% बोर्डो मिक्स्चर वा कपर अक्सिक्लोराइड ३ ग्राम/लिटर पानीको झोलले फेद भिजाउनुहोस् (Drenching)।'
  }
];
```

---

## 6. Environment Variables & Security

Create `.env.local` based on `.env.example`:

```env
# Open-Meteo Weather (No key required for standard use)
VITE_WEATHER_API_URL=https://api.open-meteo.com/v1

# Kalimati Wholesale Prices Proxy Endpoint
VITE_MARKET_API_URL=https://api.agronep.gov.np/kalimati

# Google Gemini API Key for Ask AgroNep AI
VITE_GEMINI_API_KEY=AIzaSyYourGeminiApiKeyHere

# Firebase Configuration
VITE_FIREBASE_API_KEY=AIzaSyYourFirebaseApiKey
VITE_FIREBASE_AUTH_DOMAIN=agronepal-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=agronepal-app
VITE_FIREBASE_STORAGE_BUCKET=agronepal-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

> [!CAUTION]
> Never commit `.env.local` to git repositories. For production releases, use environment secrets on Vercel, Cloudflare, or Google Cloud Secret Manager.

---

## 7. Deployment & CI/CD

### A. Production Build Verification
```bash
npm run build
```

### B. Deploying to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Select dist/ as the public directory, configure as single-page app (rewrite all to /index.html)
firebase deploy --only hosting
```

### C. Deploying to Cloudflare Pages / Vercel
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Framework Preset**: `Vite`

---

## 📞 Support & Community
- **Technical Questions**: Open a GitHub Discussion.
- **Agricultural Verification**: Supported by NARC researchers and regional extension officers.
- **National Farmer Toll-Free**: `1161` (किसान कल सेन्टर).
