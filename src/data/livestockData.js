// Comprehensive Livestock (पशुपालन) Dataset

export const LIVESTOCK_DATA = [
  {
    id: 'cattle_buffalo',
    nameNe: 'गाई तथा भैँसी पालन',
    nameEn: 'Cattle & Buffalo Farming',
    icon: '🐄',
    summaryNe: 'नेपालमा ग्रामीण आयआर्जन र पोषणको मुख्य आधार, दुध र प्राङ्गारिक मल उत्पादनका लागि उत्कृष्ट।',
    summaryEn: 'The cornerstone of Nepalese rural economy, providing dairy income, traction, and manure.',
    breedsNe: [
      'उन्नत गाई: होलिस्टिन फ्रिसियन (HF), जर्सी',
      'रैथाने गाई: लुलु, अछामी (नौमुठे), सिरी, पहाडी गाई',
      'भैँसी: मुर्रा, लिमे, पार्कोटे, गद्दी'
    ],
    housingNe: [
      'गोठ पूर्व-पश्चिम लम्बाइ भएको र पर्याप्त घाम-हावा छिर्ने हुनुपर्छ।',
      'भुइँ पक्की तर खस्रो र १-२% भिरालो हुनुपर्छ ताकी मूत्र र पानी सजिलै निकास होस्।',
      'प्रति गाई/भैँसी ४० देखि ५० वर्ग फिट ठाउँ आवश्यक पर्दछ।'
    ],
    feedingNe: [
      'हरियो घाँस (सुपर नेपियर, बर्सिम, जई, मकैचरी): दैनिक २५-३० के.जी.',
      'सुक्खा पराल वा ढोड: दैनिक ४-५ के.जी.',
      'सन्तुलित दाना: जीवन निर्वाहका लागि १.५ के.जी. + प्रति २.५ लिटर दुध बराबर १ के.जी. अतिरिक्त दाना।',
      'सफा खानेपानी: दैनिक ६०-८० लिटर र नुन/खनिज मिश्रण (Mineral mixture) दैनिक ५० ग्राम।'
    ],
    vaccinationScheduleNe: [
      { diseaseNe: 'खोरेत (FMD)', timingNe: 'वर्षमा २ पटक (फागुन र भदौ)', vaccineNe: 'FMD Polyvalent Vaccine' },
      { diseaseNe: 'भ्यागुते (HS)', timingNe: 'वर्षमा १ पटक (जेठ/असार)', vaccineNe: 'HS Alum Precipitated' },
      { diseaseNe: 'पटके (Blackquarter - BQ)', timingNe: 'वर्षमा १ पटक (जेठ)', vaccineNe: 'BQ Vaccine' },
      { diseaseNe: 'लम्पी स्किन (Lumpy Skin Disease)', timingNe: 'वर्षमा १ पटक', vaccineNe: 'Goat Pox based / Heterologous' }
    ],
    commonDiseasesNe: [
      { nameNe: 'थुनेलो (Mastitis)', symptomNe: 'कल्चौडा सुन्निने, तातो हुने र दुधमा रगत वा फाटो आउने।', controlNe: 'गोठ सफा राख्ने, दुहुनुअघि र पछि थन सफा गरी टिट डिप (Teat Dip) गर्ने।' },
      { nameNe: 'खोरेत (FMD)', symptomNe: 'जिब्रो, मुख र खुरमा फोका उठ्ने, र्‍याल काढ्ने, लंगडाउने।', controlNe: 'नियमित खोप लगाउने, रोगी पशुलाई पोटास पानीले खुर सफा गर्ने।' }
    ]
  },
  {
    id: 'goat',
    nameNe: 'बाख्रापालन',
    nameEn: 'Goat Farming',
    icon: '🐐',
    summaryNe: 'थोरै लगानीमा राम्रो आम्दानी दिने "गरिबको गाई" भनिने लोकप्रिय मासु उत्पादन व्यवसाय।',
    summaryEn: 'Low-capital, highly profitable livestock enterprise catering to high domestic meat demand.',
    breedsNe: [
      'उन्नत जात: बोयर (Boer), बारबरी, जमुनापारी',
      'स्थानीय जात: खरी (पहाडको उत्कृष्ट), सिन्हाल (उच्च हिमाली), तराई बाख्रा'
    ],
    housingNe: [
      'परम्परागत भुइँभन्दा ४-५ फिट अग्लो टाँड (Slatted floor) भएको काठ/बाँसको खोर बनाउने।',
      'टाँडको फलेकबीच १ से.मी. को खाली ठाउँ राख्ने ताकी दिसा/पिसाब सजिलै तल झरोस्।',
      'प्रति वयस्क बाख्रा १२ देखि १५ वर्ग फिट ठाउँ उपयुक्त हुन्छ।'
    ],
    feedingNe: [
      'डालो घाँस (इपिल-इपिल, बडहर, नेभारा, किम्बु, खन्यु, गिठ्ठा)।',
      'भुइँ घाँस (स्टाइलस, बडाम, नेपियर)।',
      'दाना: दैनिक २०० देखि ३०० ग्राम (मकैको च्याँख्ला, चोकर, पिना र नुन मिसाएको)।'
    ],
    vaccinationScheduleNe: [
      { diseaseNe: 'पिपिआर (PPR - बाख्राको हैजा)', timingNe: '३ वर्षमा १ पटक (सबै उमेरका बाख्रालाई)', vaccineNe: 'PPR Vaccine' },
      { diseaseNe: 'इन्टेरोटोक्सिमिया (Enterotoxaemia - बाउँठिने)', timingNe: 'वर्षमा १ पटक (मनसुन अघि)', vaccineNe: 'ET Vaccine' }
    ],
    commonDiseasesNe: [
      { nameNe: 'आन्तरिक परजीवी (जुका/नाम्ले)', symptomNe: 'घाँटीमुनि पानी जम्ने, कमजोर हुने, भुत्ला फुंग हुने।', controlNe: 'वर्षमा ३-४ पटक पशु प्राविधिकको सल्लाहमा जुकाको औषधि (Albendazole/Oxyclozanide) खुवाउने।' },
      { nameNe: 'पिपिआर', symptomNe: 'उच्च ज्वरो, मुखमा घाउ, कडा पखाला र नाकबाट सिँगान बग्ने।', controlNe: 'अनिवार्य पिपिआर खोप लगाउने।' }
    ]
  },
  {
    id: 'poultry',
    nameNe: 'कुखुरापालन (ब्रोइलर तथा लेयर्स)',
    nameEn: 'Poultry Farming (Broiler & Layers)',
    icon: '🐔',
    summaryNe: 'मासुका लागि छिटो प्रतिफल दिने ब्रोइलर र दैनिक अण्डा उत्पादनका लागि लेयर्स कुखुरा व्यवसाय।',
    summaryEn: 'High turnover enterprise for fast meat production (Broiler) and daily eggs (Layers).',
    breedsNe: [
      'ब्रोइलर (मासुका लागि): कोब-५०० (Cobb 500), हब्बार्ड',
      'लेयर्स (अण्डाका लागि): लोहम्यान ह्वाइट/ब्राउन, हाइलाइन',
      'लोकल/रैथाने: साकिनी, घाँटीखुइले, कडकनाथ'
    ],
    housingNe: [
      'डिप लिटर विधि: भुइँमा २-३ इन्च बाक्लो धानको भुस (Litter) ओछ्याउने र ओभानो राख्ने।',
      'ब्रोइलरलाई १ देखि १.२ वर्ग फिट र लेयर्सलाई १.५ वर्ग फिट प्रति चल्ला ठाउँ।',
      'सुरुका दिनमा ब्रोयडर बत्ती राखी तापक्रम ३५°C कायम गर्ने र बिस्तारै घटाउने।'
    ],
    feedingNe: [
      'ब्रोइलर: बी-० (०-१५ दिन), बी-१ (१६-२८ दिन), बी-२ (२९ दिनदेखि बिक्रीसम्म)।',
      'लेयर्स: चिक म्यास, ग्रोवर म्यास र लेयर म्यास (क्याल्सियमयुक्त)।',
      'पानीको भाँडो दैनिक सफा गरी क्लोरिन वा भिरकोनले शुद्धिकरण गरिएको पानी दिने।'
    ],
    vaccinationScheduleNe: [
      { diseaseNe: 'रानीखेत (Newcastle Disease - F1/B1)', timingNe: '४-५ दिनमा आँखामा थोपा', vaccineNe: 'Lasota / F Strain' },
      { diseaseNe: 'गम्बोरो (IBD)', timingNe: '१२-१४ दिनमा खानेपानीमा', vaccineNe: 'IBD Intermediate' },
      { diseaseNe: 'रानीखेत बूस्टर', timingNe: '२१ दिनमा पानीमा', vaccineNe: 'Lasota Booster' }
    ],
    commonDiseasesNe: [
      { nameNe: 'रानीखेत', symptomNe: 'श्वासप्रश्वासमा घ्यारघ्यार, हरियो दिसा गर्ने, घाँटी बटार्ने।', controlNe: 'समयमै खोप लगाउने, बाहिरी मानिस खोरमा प्रवेश निषेध गर्ने (Biosecurity)।' },
      { nameNe: 'कक्सिडियोसिस (रगत छेर्ने)', symptomNe: 'पखालमा रगत आउने, भुत्ला फुलाएर सुत्ने।', controlNe: 'भुस सधैं सुक्खा राख्ने र पानीमा एन्प्रोलियम प्रयोग गर्ने।' }
    ]
  },
  {
    id: 'pig',
    nameNe: 'बंगुरपालन',
    nameEn: 'Swine / Pig Farming',
    icon: '🐖',
    summaryNe: 'उच्च प्रजनन क्षमता र छिटो शारीरिक वृद्धि हुने हुनाले व्यवसायिक मासु उत्पादनमा उत्कृष्ट।',
    summaryEn: 'High fecundity and feed conversion efficiency, popular commercial meat venture in eastern and mid-hills.',
    breedsNe: [
      'उन्नत: ल्याण्डरेस (Landrace), योर्कसायर (Yorkshire), ड्युरोक',
      'स्थानीय: पाख्रिबास कालो, च्याङ्ग्रा बंगुर, जंगली बँदेल क्रस'
    ],
    housingNe: [
      'खोर चिसो र गर्मी दुवैबाट जोगिने, ढल निकास राम्रो भएको हुनुपर्छ।',
      'गर्भवती पोथीका लागि छुट्टै ब्याउने कोठा (Farrowing crate) बनाउने।'
    ],
    feedingNe: [
      'दाना, तरकारीको खेर गएको अंश, दाना पकाएर दिने।',
      'होटलको फोहोर (Swill) दिँदा कम्तीमा ३० मिनेट उमालेर मात्र दिने ताकी रोग नसरोस्।'
    ],
    vaccinationScheduleNe: [
      { diseaseNe: 'स्वाइन फिभर (Classical Swine Fever)', timingNe: '२ महिनाको उमेरमा र वर्षमा १ पटक', vaccineNe: 'CSF Vaccine' },
      { diseaseNe: 'आन्तरिक जुका', timingNe: 'प्रत्येक ३ महिनामा आइभरमेक्टिन सुई वा धुलो', vaccineNe: 'Ivermectin' }
    ],
    commonDiseasesNe: [
      { nameNe: 'अफ्रिकन स्वाइन फिभर (ASF)', symptomNe: 'उच्च ज्वरो, कान र पेटको छाला निलो-रातो हुने, मृत्युदर शतप्रतिशत।', controlNe: 'कुनै खोप छैन। बाहिरी दाना राम्ररी उमाल्ने, कडा जैविक सुरक्षा अपनाउने।' }
    ]
  },
  {
    id: 'fishery',
    nameNe: 'माछापालन (कार्प तथा रेन्बो ट्राउट)',
    nameEn: 'Fishery (Carp & Rainbow Trout)',
    icon: '🐟',
    summaryNe: 'तराईमा पोखरी बनाएर कार्प जातका माछा र पहाडी चिसो बग्ने पानीमा रेन्बो ट्राउट माछाको सफल खेती।',
    summaryEn: 'Warmwater pond carp culture in Terai and coldwater fast-flowing raceway Rainbow Trout in mid/high hills.',
    breedsNe: [
      'तराई पोखरी (मिश्रित कार्प): रोहु, नैनी, कत्ला, सिल्भर कार्प, बिगहेड, ग्रास कार्प, कमन कार्प',
      'पहाडी चिसो पानी: रेन्बो ट्राउट (Rainbow Trout - Oncorhynchus mykiss)'
    ],
    housingNe: [
      'कार्प पोखरी: ४-६ फिट गहिरो, माटोले पानी अड्याउन सक्ने दोमट वा चिम्ट्याइलो।',
      'ट्राउट रेसवे: सिमेन्टका लाम्चा ट्याङ्की, लगातार ५०-१०० लिटर प्रति सेकेन्ड चिसो (१०-१८°C) सफा बग्ने पानी।'
    ],
    feedingNe: [
      'कार्प: तोरीको पिना र धानको ढुटो बराबर मिसाएर पूरक आहारा दिने।',
      'ट्राउट: ३५-४०% प्रोटिनयुक्त फ्लोटिङ पेलेट दाना (माछाको धुलो, भटमास, भिटामिनयुक्त)।'
    ],
    vaccinationScheduleNe: [
      { diseaseNe: 'ढुसी तथा परजीवी नियन्त्रण', timingNe: 'चिसो मौसम सुरु हुनुअघि', vaccineNe: 'पोटास वा नुनको झोलमा डुबाउने' }
    ],
    commonDiseasesNe: [
      { nameNe: 'इपिजुटिक अल्सर सिन्ड्रोम (EUS - घाउ हुने रोग)', symptomNe: 'माछाको शरीरमा रातो दाग देखिने र कुहिएर गहिरो घाउ बन्ने।', controlNe: 'हिउँद अघि पोखरीमा प्रति कट्ठा २०-२५ के.जी. चुना हाल्ने।' }
    ]
  }
];
