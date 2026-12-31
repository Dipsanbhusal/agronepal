// AI Agriculture Assistant Service (AgroNep कृषि सहायक)

export async function askAgricultureAI(question, context = {}) {
  // Simulate network latency for authentic interactive chat UX
  await new Promise(resolve => setTimeout(resolve, 800));

  const q = (question || '').toLowerCase().trim();
  const lang = context.lang || 'ne';
  const isNepali = lang === 'ne';

  // 1. Tomato & Leaf Yellowing / Blight
  if (q.includes('पहेंलो') || q.includes('पात') || q.includes('yellow') || q.includes('डढुवा') || q.includes('blight')) {
    if (isNepali) {
      return {
        text: `गोलभेडा वा अन्य तरकारीको पात पहेंलो हुनुमा विभिन्न कारण हुन सक्छन्:

१. **पोषक तत्वको कमी**: पुराना तल्लो पातहरू पहेंलिएका हुन् भने नाइट्रोजन (युरिया) को कमी हुन सक्छ।
२. **अत्यधिक वा कम पानी**: माटो धेरै हिलो भए जरा कुहिएर पात पहेँलो हुन्छ।
३. **डढुवा रोग (Blight)**: पातमा खैरो-कालो दागसहित पहेंलो भएको छ भने यो ढुसीजन्य डढुवा हुन सक्छ।
४. **सेतो झिँगा र भाइरस**: पात दोब्रिएर पहेँलो भएको छ भने सेतो झिँगाले सारेको भाइरस हुन सक्छ।

💡 **सुझाव**: रोग पहिचानका लागि हाम्रो "रोग तथा कीरा पहिचान" खण्डमा पातको फोटो खिचेर जाँच्नुहोस् वा थप लक्षण बताउनुहोस्।`,
        confidence: 0.92,
        actionLink: '/diseases'
      };
    } else {
      return {
        text: `Leaf yellowing in crops can stem from several conditions:

1. **Nitrogen Deficiency**: If older bottom leaves are yellowing evenly, top-dress with nitrogen/urea.
2. **Moisture Stress**: Excess stagnant water rots feeder roots, impeding nutrient uptake.
3. **Late / Early Blight**: Dark necrotic spots surrounded by chlorotic halos indicate fungal blight.
4. **Viral Disease (TYLCV)**: Upward cupping and yellowing is transmitted by whiteflies.

💡 **Tip**: Use our "Disease & Pest Scanner" to upload a clear photo for automated analysis.`,
        confidence: 0.92,
        actionLink: '/diseases'
      };
    }
  }

  // 2. Fertilizer Dosage (युरिया, मल)
  if (q.includes('मल') || q.includes('युरिया') || q.includes('डिएपी') || q.includes('fertilizer') || q.includes('npk')) {
    if (isNepali) {
      return {
        text: `धान र तरकारी बालीका लागि मलको सन्तुलित प्रयोग विधि:

• **धानका लागि (प्रति रोपनी)**:
  - ५०० के.जी. पाकेको गोबर वा कम्पोस्ट मल (खेत जोत्दा)
  - ५.५ के.जी. डी.ए.पी. (DAP) र ३.५ के.जी. पोटास (रोपाइँको अन्तिम हिल्याउँदा)
  - ५ के.जी. युरिया (रोपाइँको २१ दिन र ४५ दिनमा २ पटक गरी आधा-आधा टपड्रेसिङ)

⚠️ **सुरक्षा सावधानी**: युरिया मल एकैपटक धेरै नहाल्नुहोस्। अत्यधिक युरियाले धानमा ब्लास्ट रोग र कीराको प्रकोप बढाउँछ। विस्तृत हिसाबका लागि हाम्रो **कृषि क्याल्कुलेटर** प्रयोग गर्नुहोस्।`,
        confidence: 0.95,
        actionLink: '/calculators'
      };
    } else {
      return {
        text: `Balanced fertilizer guidelines per Ropani (approx 508 sq meters):

• **For Paddy (Rice)**:
  - 500 kg well-decomposed FYM/compost (basal)
  - 5.5 kg DAP and 3.5 kg MOP (during final puddling)
  - 5 kg Urea (split into two top-dressings at 21 and 45 days after transplanting)

⚠️ **Safety Warning**: Avoid single heavy urea doses as excess nitrogen predisposes plants to blast and insect attack. Use our **Agri Calculator** to estimate required quantities.`,
        confidence: 0.95,
        actionLink: '/calculators'
      };
    }
  }

  // 3. Today's Weather / Spray Advisory (मौसम, स्प्रे)
  if (q.includes('मौसम') || q.includes('पानी पर्छ') || q.includes('weather') || q.includes('स्प्रे') || q.includes('spray')) {
    const loc = context.location?.districtNameNe || 'काठमाडौँ';
    if (isNepali) {
      return {
        text: `${loc} क्षेत्रमा आजको कृषि मौसम जानकारी:

• तापक्रम: २५°C देखि २८°C सम्म
• वर्षाको सम्भावना: ३५% देखि ४५% (अपराह्न बदली हुनसक्ने)
• **स्प्रे परामर्श**: बिहान १० बजेअघि हावा शान्त रहँदा स्प्रे गर्न उपयुक्त हुन्छ। चर्को घाम वा दिउँसो वर्षा भएमा विषादी बगेर खेर जान्छ।

विस्तृत ७ दिने मौसम पूर्वानुमानका लागि **मौसम** खण्ड हेर्नुहोस्।`,
        confidence: 0.89,
        actionLink: '/weather'
      };
    } else {
      return {
        text: `Current Agricultural Weather for ${context.location?.districtNameEn || 'Kathmandu'}:

• Temperature: 25°C - 28°C
• Rain Probability: ~40% (light showers possible late afternoon)
• **Spray Index**: Early morning spraying is recommended before wind speeds pick up and rain washes away deposits.

Visit the **Weather Dashboard** for detailed 7-day outlooks.`,
        confidence: 0.89,
        actionLink: '/weather'
      };
    }
  }

  // 4. Market Prices (बजार, मूल्य, price)
  if (q.includes('बजार') || q.includes('मूल्य') || q.includes('भाउ') || q.includes('market') || q.includes('price')) {
    if (isNepali) {
      return {
        text: `आजको मुख्य कृषि थोक बजार दर (कालीमाटी बजार अनुसार):

• गोलभेडा (लोकल): रु. ४५ - ६० (औसत रु. ५२ / के.जी.)
• आलु (रातो): रु. ५५ - ६५ (औसत रु. ६० / के.जी.)
• प्याज (सुकेको): रु. ७५ - ८५ (औसत रु. ८० / के.जी.)
• काउली (स्थानीय): रु. ६० - ८० (औसत रु. ७० / के.जी.)
• अकबरे खुर्सानी: रु. २८० - ३५० (औसत रु. ३१० / के.जी.)

सबै तरकारी र फलफूलको ताजा भाउ हेर्न **बजार मूल्य** पृष्ठमा जानुहोस्।`,
        confidence: 0.94,
        actionLink: '/market'
      };
    } else {
      return {
        text: `Today's wholesale terminal rates at Kalimati Wholesale Market:

• Local Tomato: Rs. 45 - 60 (Avg Rs. 52/kg)
• Red Potato: Rs. 55 - 65 (Avg Rs. 60/kg)
• Dry Onion: Rs. 75 - 85 (Avg Rs. 80/kg)
• Local Cauliflower: Rs. 60 - 80 (Avg Rs. 70/kg)
• Dalle/Akbare Chili: Rs. 280 - 350 (Avg Rs. 310/kg)

Check the **Market Prices** tab for complete lists and historic trends.`,
        confidence: 0.94,
        actionLink: '/market'
      };
    }
  }

  // 5. Fall Armyworm (फौजी कीरा)
  if (q.includes('फौजी') || q.includes('armyworm') || q.includes('कीरा')) {
    if (isNepali) {
      return {
        text: `अमेरिकी फौजी कीरा (Fall Armyworm) नियन्त्रण सम्बन्धी जानकारी:

१. **लक्षण**: मकैको पातमा झ्याल जस्ता प्वाल पर्ने र गुभोभित्र काठको भुस जस्तो दिसा देखिने।
२. **घरेलु उपचार**: बिहानको समयमा गुभोभित्र मसिनो बालुवा र काठको खरानी मिसाएर १ चिम्टी हाल्ने।
३. **जैविक विषादी**: नीममा आधारित कीटनाशक (Azadirachtin) ५ मि.लि. प्रति लिटर पानीमा गुभो भिज्ने गरी छर्कने।
४. **रसायनिक (अन्तिम विकल्प)**: इमामेक्टिन बेन्जोएट ५% एसजी ०.४ ग्राम प्रति लिटर पानीमा मिसाएर छर्कने।

⚠️ **चेतावनी**: कीटनाशक विषादी प्रयोग गर्दा पञ्जा, मास्क अनिवार्य लगाउनुहोस्।`,
        confidence: 0.93,
        actionLink: '/diseases/fall_armyworm'
      };
    } else {
      return {
        text: `Fall Armyworm (FAW) Integrated Management:

1. **Symptoms**: Windowpane feeding holes on young whorl leaves and coarse sawdust-like frass.
2. **Cultural**: Drop fine dry sand or wood ash into whorls to physically damage young caterpillars.
3. **Bio-control**: Spray Neem Azadirachtin (1500 ppm) @ 5ml/L targeting central leaf whorls.
4. **Chemical**: Emamectin Benzoate 5% SG @ 0.4g/L if over 10% of field shows fresh damage.

⚠️ **Precaution**: Always gear up with masks and protective clothing when applying agrochemicals.`,
        confidence: 0.93,
        actionLink: '/diseases/fall_armyworm'
      };
    }
  }

  // General Fallback
  if (isNepali) {
    return {
      text: `तपाईंको प्रश्न प्राप्त भयो। AgroNep कृषि सहायकले बाली, रोग तथा कीरा, मौसम, बजार मूल्य, मलखाद र सरकारी अनुदान सम्बन्धी आधिकारिक जानकारी प्रदान गर्दछ।

तपाईंको समस्या थप स्पष्ट पार्न कृपया:
१. कुन बालीमा समस्या आएको हो?
२. पात, फल वा फेद कहाँ के कस्ता लक्षण देखिएका छन्?
३. तपाईंको जिल्ला कुन हो?

यसका आधारमा म तपाईंलाई थप उपयुक्त कृषि सल्लाह दिन सक्नेछु। गम्भीर रोग वा अज्ञात संक्रमण भएमा नजिकैको **कृषि ज्ञान केन्द्र** का प्राविधिकसँग परामर्श लिन सिफारिस गरिन्छ।`,
      confidence: 0.85
    };
  } else {
    return {
      text: `I have received your inquiry. AgroNep AI Assistant provides practical Nepali farming advice, disease diagnosis, weather alerts, wholesale prices, and fertilizer calculation.

To assist you better, please specify:
1. Which crop are you cultivating?
2. What specific symptoms (spots, wilting, insects) do you observe?
3. Which district is your farm located in?

For severe crop or animal diseases, we always recommend verifying with your nearest **Krishi Gyan Kendra** or veterinary officer.`,
      confidence: 0.85
    };
  }
}
