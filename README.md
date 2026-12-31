# 🌱 AgroNep (एग्रोनेपाल)

> **Smart Agriculture. Better Farming. (स्मार्ट कृषि। उन्नत खेती।)**

AgroNep is a modern, production-grade agricultural support and intelligence platform built specifically for farmers, agricultural technicians, cooperatives, and agribusinesses in Nepal.

---

## 🌟 Key Features

1. **Farmer Dashboard (गृहपृष्ठ)**
   - Personalized farmer greeting with Bikram Sambat (BS) date.
   - Quick intelligent search across crops, diseases, pests, and market prices.
   - Live agro-meteorological widget with spray suitability index and moisture advice.
   - Real-time wholesale market price ticker for Kalimati and regional centers.
   - Active disease outbreak alert banner (e.g. Fall Armyworm, Late Blight).

2. **Crop Production Manuals (बाली उत्पादन निर्देशिका)**
   - 25+ comprehensive crops categorized into Cereals, Vegetables, Fruits, and Cash Crops.
   - Detailed cultivation guide: climate, altitude, soil pH, nursery, transplanting, fertilizer (NPK + compost), weed management, pests, harvesting, and storage.
   - Step-by-step graphical timeline for each crop.

3. **Disease & Pest Identification (रोग तथा कीरा पहिचान)**
   - Interactive photo scanner simulating AI diagnostic recognition with confidence levels.
   - Integrated Pest Management (IPM) guidelines: Cultural, Biological, and Chemical controls.
   - Verified pesticide safety warnings and pre-harvest intervals (PHI).

4. **Agro-Meteorological Forecasts (मौसम पूर्वानुमान)**
   - 7-day weather outlooks tailored to Nepal's districts.
   - Pesticide Spray Suitability Index (उत्तम, सावधानी, प्रतिकूल).
   - Irrigation recommendations based on rainfall probabilities.

5. **Wholesale Market Prices (थोक बजार मूल्य)**
   - Kalimati Fruit & Vegetable Market and regional wholesale centers (Jhapa, Pokhara, Chitwan, Butwal, Dhangadhi).
   - 15+ daily commodities with Min, Max, Average prices, and percentage changes.
   - Interactive 6-day price trend sparkline charts.

6. **Ask AgroNep AI Assistant (AgroNep कृषि सहायक)**
   - Conversational agronomist chatbot with contextual reasoning based on user location and planted crops.
   - Quick prompt pills for symptom diagnosis, fertilizer dosing, and weather queries.

7. **Krishi Patro (कृषि पात्रो)**
   - 12 Nepali months (बैशाख to चैत) farming operations calendar with Terai and Hill ecological filters.

8. **Farm Calculators (कृषि क्याल्कुलेटर)**
   - Seed Rate Calculator (supporting Ropani, Aana, Bigha, Kattha, Hectare).
   - Balanced Fertilizer Calculator (NPK / Urea / DAP / Potash / Compost).
   - Crop Yield Estimator.
   - Farm Profit and Margin Calculator.

9. **Farm Logbook (मेरो खेतबारी)**
   - Manage farmer land terraces, record planted crops, track input costs (seeds, labor, fertilizer), and record sales revenue with automatic profit calculation.

10. **Services & Government Grants (कृषि सेवा तथा सरकारी अनुदान)**
    - Directory of Krishi Gyan Kendra, veterinary clinics, soil labs, and cooperatives with click-to-call.
    - 80% Crop and Livestock Insurance subsidy details, PMAMP zone grants, and youth loans.

11. **Bilingual & Responsive Design**
    - Default **Nepali (नेपाली)** with toggleable **English**.
    - Mobile-first bottom navigation bar and desktop sidebar.
    - Full Dark Mode support.

---

## 🛠️ Technology Stack

- **Framework**: React 18
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v3 (Custom Agricultural Color Palette)
- **Icons**: Lucide React
- **Routing**: React Router DOM v6 (Code-split with `React.lazy` & `Suspense`)
- **Typography**: Google Fonts (Noto Sans Devanagari & Inter)
- **State & Persistence**: React Context + LocalStorage

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 📋 Data Authenticity Notice

All crop parameters, pest remedies, and fertilizer doses are modeled after official recommendations from the **Nepal Agricultural Research Council (NARC)**, the **Ministry of Agriculture and Livestock Development (MoALD)**, and the **Kalimati Fruits and Vegetables Market Development Board**.
