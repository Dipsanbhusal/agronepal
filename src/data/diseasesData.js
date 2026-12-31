// Comprehensive 15+ Crop Diseases & Pests Data with IPM Management

export const DISEASES_DATA = [
  {
    id: 'rice_blast',
    nameNe: 'धानको ब्लास्ट (मरुवा रोग)',
    nameEn: 'Rice Blast',
    pathogen: 'Magnaporthe oryzae (ढुसी)',
    affectedCropsNe: ['धान'],
    affectedCropsEn: ['Rice'],
    severity: 'high',
    icon: '🌾',
    symptomsNe: [
      'पातमा आँखा वा डुङ्गा आकारको खैरो किनार र बीचमा खरानी रंग भएको दाग देखिने।',
      'घाँटी ब्लास्ट (Neck Blast) भएमा बालाको फेद कालो भई बाला सुक्ने र दाना नलाग्ने (भुस मात्र हुने)।',
      'गाँठो ब्लास्ट भएमा डाँठको गाँठो कुहिएर बोट भाँचिने।'
    ],
    symptomsEn: [
      'Spindle-shaped or eye-shaped lesions on leaves with brown borders and grayish center.',
      'Neck rot: The panicle base turns blackish-brown and rots, causing sterile panicles (whiteheads).',
      'Node blast causing lodging of tillers.'
    ],
    favorableConditionsNe: 'अत्यधिक नाइट्रोजनयुक्त मलको प्रयोग, बदली भएको ओसिलो मौसम (तापक्रम २०-२६°C), बाक्लो रोपाइँ।',
    favorableConditionsEn: 'Excessive nitrogen fertilizer, humid overcast cloudy weather (20-26°C), dense planting.',
    preventionNe: [
      'ब्लास्ट प्रतिरोधी जात (जस्तै राधा-४, साबा मन्सुली) लगाउने।',
      'नाइट्रोजन (युरिया) मलको सन्तुलित प्रयोग गर्ने र पोटास मल पर्याप्त दिने।',
      'बीउलाई ढुसीनाशक (कार्बेन्डाजिम २ ग्राम प्रति के.जी. बीउ) ले उपचार गरेर मात्र ब्याड राख्ने।'
    ],
    preventionEn: [
      'Use blast-resistant certified varieties.',
      'Avoid excess nitrogen application; ensure balanced potash fertilizer.',
      'Seed treatment with Carbendazim @ 2g per kg seed before nursery.'
    ],
    culturalControlNe: 'खेतमा पानीको कमी हुन नदिने, रोगग्रस्त ठुटाहरू नष्ट गर्ने।',
    culturalControlEn: 'Maintain adequate standing water; destroy infected stubbles.',
    biologicalControlNe: 'ट्राइकोडर्मा (Trichoderma viride) ५ ग्राम प्रति लिटर पानीमा मिसाएर छर्कने।',
    biologicalControlEn: 'Apply Trichoderma viride bio-fungicide @ 5g per liter of water.',
    chemicalControlNe: 'अत्यधिक प्रकोप देखिएमा ट्राइसाइक्लाजोल (Tricyclazole 75% WP) १ ग्राम प्रति लिटर पानीमा वा कासुगामाइसिन २ मि.लि. प्रति लिटर पानीमा घोलेर छर्कने।',
    chemicalControlEn: 'Spray Tricyclazole 75% WP @ 1g/liter or Kasugamycin @ 2ml/liter if threshold is breached.',
    safetyWarningNe: 'विषादी छर्कँदा मास्क र पञ्जा प्रयोग गर्नुहोस्। बाली काट्नु भन्दा कम्तीमा १५ दिन अगाडि विषादी छर्कन बन्द गर्नुहोस्।',
    safetyWarningEn: 'Always wear protective gloves and masks. Observe pre-harvest interval (PHI) of at least 15 days.',
    source: 'नेपाल कृषि अनुसन्धान परिषद् (NARC) - बाली रोग विज्ञान महाशाखा'
  },
  {
    id: 'potato_late_blight',
    nameNe: 'आलु तथा गोलभेडाको पछौटे डढुवा',
    nameEn: 'Late Blight of Potato & Tomato',
    pathogen: 'Phytophthora infestans (ढुसी सदृश प्रोटिस्ट)',
    affectedCropsNe: ['आलु', 'गोलभेडा'],
    affectedCropsEn: ['Potato', 'Tomato'],
    severity: 'critical',
    icon: '🥔',
    symptomsNe: [
      'पातको टुप्पा र किनारमा पानीले भिजेको जस्तो गाढा हरियो दाग सुरु भई छिट्टै कालो-खैरोमा बदलिने।',
      'ओसिलो बिहानीमा पातको तल्लो भागमा सेतो कपास जस्तो ढुसी देखिने।',
      'रोग लागेको २-३ दिनमै सिंगो खेत आगोले डढेको जस्तो देखिने र आलुका दानामा खैरो दाग पस्ने।'
    ],
    symptomsEn: [
      'Water-soaked dark lesions starting at leaf margins and tips, turning necrotic purplish-black.',
      'White cottony downy fungal growth on the underside of leaves under humid morning conditions.',
      'Rapid destruction of entire canopy resembling fire burn; dry rot on potato tubers.'
    ],
    favorableConditionsNe: 'लगातार हुस्सु, कुहिरो वा झरी परेको अवस्था, १०-२०°C तापक्रम र ९०% भन्दा बढी आर्द्रता।',
    favorableConditionsEn: 'Persistent dense fog, continuous drizzle, temperatures between 10-20°C, and >90% humidity.',
    preventionNe: [
      'रोगमुक्त प्रमाणित बीउ आलु प्रयोग गर्ने (जनकदेव जात तुलनात्मक रूपमा बढी सहनशील छ)।',
      'रोग अनुकूल मौसम सुरु हुनुअघि नै सुरक्षात्मक ढुसीनाशक छर्कने।',
      'खेतमा पानी जम्न नदिने, ड्याङ अग्लो बनाउने।'
    ],
    preventionEn: [
      'Plant certified disease-free tubers; prefer tolerant varieties like Janakdev.',
      'Preventive spray of Mancozeb prior to dense fog.',
      'Ensure raised bed drainage.'
    ],
    culturalControlNe: 'डढुवा लागेका बोटहरू तुरुन्त उखेलेर खाडलमा पुर्ने। बाली काट्नु १० दिनअघि डाँठ काट्ने (Dehaulming)।',
    culturalControlEn: 'Remove infected plants immediately. Dehaulm potato vines 10 days before harvest.',
    biologicalControlNe: 'सुडोमोनास फ्लोरेसेन्स (Pseudomonas fluorescens) ५ ग्राम प्रति लिटर पानीमा मिसाएर छर्कने।',
    biologicalControlEn: 'Biocontrol with Pseudomonas fluorescens @ 5g/liter.',
    chemicalControlNe: 'रोकथामका लागि: म्यानकोजेब (Mancozeb 75% WP) २.५ ग्राम प्रति लिटर पानीमा। रोग देखिइसकेमा: साइमोक्सानिल + म्यानकोजेब (Secttin) वा मेटलक्सिल + म्यानकोजेब (Ridomil MZ) २ ग्राम प्रति लिटर पानीमा छर्कने।',
    chemicalControlEn: 'Preventive: Mancozeb @ 2.5g/L. Curative upon first symptom: Cymoxanil+Mancozeb or Metalaxyl+Mancozeb @ 2g/L.',
    safetyWarningNe: 'लगातार एउटै समूहको विषादी नछर्कनुहोस् (ढुसीमा प्रतिरोध क्षमता विकास हुनसक्छ)।',
    safetyWarningEn: 'Rotate fungicide groups to prevent pathogen resistance development.',
    source: 'राष्ट्रिय आलुबाली अनुसन्धान कार्यक्रम'
  },
  {
    id: 'fall_armyworm',
    nameNe: 'अमेरिकी फौजी कीरा (मकैको)',
    nameEn: 'Fall Armyworm (FAW)',
    pathogen: 'Spodoptera frugiperda (कीरा/पुतली)',
    affectedCropsNe: ['मकै', 'धान', 'उखु'],
    affectedCropsEn: ['Maize', 'Rice', 'Sugarcane'],
    severity: 'critical',
    icon: '🐛',
    symptomsNe: [
      'मकैको पातमा लाम्चो झ्याल जस्तो प्वाल पार्ने र कलिलो पातको भाग खाने।',
      'बोटको गुभोभित्र पसेर काठको धुलो (Sawdust) जस्तो दिसा फाल्ने र गुभो नै नष्ट गर्ने।',
      'घोगा लाग्दा जुँगा र कलिला दाना खाएर सखाप पार्ने।'
    ],
    symptomsEn: [
      'Window-pane feeding holes on young whorl leaves.',
      'Frass resembling coarse sawdust accumulating inside the leaf whorl.',
      'Damages tassels and bore directly into the young ear/cob.'
    ],
    favorableConditionsNe: 'न्यानो मौसम (२५-३२°C) र पानी नपरी खडेरी परेको बेला फौजी कीराको प्रकोप तीव्र हुन्छ।',
    favorableConditionsEn: 'Warm temperatures (25-32°C) coupled with dry spells accelerate outbreak.',
    preventionNe: [
      'मकै छर्नुअघि खेतको गहिरो जोताई गरी माटोमुनिका पुतली/प्युपा नष्ट गर्ने।',
      'मकैको बीचमा सिमी वा भटमास (अन्तरबाली) लगाउने।',
      'फेरोमोन ट्र्याप (Pheromone Trap) राखेर भाले पुतलीको अनुगमन गर्ने।'
    ],
    preventionEn: [
      'Deep summer plowing to expose pupae to birds and sunlight.',
      'Intercropping maize with legumes (push-pull strategy).',
      'Deploy FAW pheromone lure traps to monitor adult moths.'
    ],
    culturalControlNe: 'बिहान वा साँझ गुभोमा बालुवा वा माटो र खरानी मिसाएर हाल्ने (यसले कीराको पेट काटेर मार्छ)।',
    culturalControlEn: 'Hand collection of egg masses; drop fine wood ash or sand into the central whorl.',
    biologicalControlNe: 'नीममा आधारित जैविक विषादी (Azadirachtin १५०० ppm) ५ मि.लि. प्रति लिटर पानीमा वा मेटाराइजियम (Metarhizium anisopliae) ५ ग्राम प्रति लिटर।',
    biologicalControlEn: 'Neem-based Azadirachtin 1500ppm @ 5ml/L or bio-insecticide Metarhizium @ 5g/L.',
    chemicalControlNe: 'आर्थिक क्षति सीमा नाघेमा: स्पिनोस्याड (Spinosad 45% SC) ०.३ मि.लि. वा इमामेक्टिन बेन्जोएट (Emamectin benzoate 5% SG) ०.४ ग्राम प्रति लिटर पानीमा मिसाएर गुभोमा पर्नेगरी छर्कने।',
    chemicalControlEn: 'If threshold >10% damaged plants: Spinosad 45% SC @ 0.3ml/L or Emamectin Benzoate 5% SG @ 0.4g/L directed into the whorl.',
    safetyWarningNe: 'रसायनिक विषादीको अत्यधिक प्रयोगले मित्रु कीरा नष्ट गर्छ। अन्तिम विकल्पको रूपमा मात्र प्रयोग गर्नुहोस्।',
    safetyWarningEn: 'Limit chemical application to targeted whorls to spare natural predators like earwigs and spiders.',
    source: 'प्लान्ट क्वारेन्टिन तथा विषादी व्यवस्थापन केन्द्र'
  },
  {
    id: 'bph_paddy',
    nameNe: 'खैरो फड्के कीरा (धानको)',
    nameEn: 'Brown Planthopper (BPH)',
    pathogen: 'Nilaparvata lugens',
    affectedCropsNe: ['धान'],
    affectedCropsEn: ['Rice'],
    severity: 'high',
    icon: '🌾',
    symptomsNe: [
      'हजारौंको संख्यामा धानको फेदमा बसेर रस चुस्ने।',
      'धानको गाँज सुकेर पहेँलो हुँदै डढेको जस्तो देखिने जसलाई "हपर बर्न" (Hopper burn) भनिन्छ।',
      'खेतमा चक्का-चक्का परेको रूपमा धान सुकेर ढल्ने।'
    ],
    symptomsEn: [
      'Nymphs and adults congregate in large numbers at the base of tillers and suck plant sap.',
      'Leaves turn yellow, dry out, giving a circular burned appearance called "Hopper Burn".',
      'Severe lodging in localized patches across the paddy field.'
    ],
    favorableConditionsNe: 'अत्यधिक नाइट्रोजनयुक्त युरिया मलको प्रयोग, निरन्तर गहिरो पानी र बाक्लो बेर्ना।',
    favorableConditionsEn: 'Indiscriminate synthetic pyrethroid sprays, excessive urea, and continuous stagnant water.',
    preventionNe: [
      'धान रोप्दा हरेक २-३ मिटरमा ३० से.मी. को गल्ली (बाटो) छोड्ने (Aeration alleyway)।',
      'खेतमा पानी सुकाउँदै र भर्दै गर्ने (Alternative Wetting and Drying - AWD)।'
    ],
    preventionEn: [
      'Provide alleyways (30cm skip row) every 2-3 meters to allow sunlight and aeration.',
      'Adopt Alternate Wetting and Drying (AWD) water management.'
    ],
    culturalControlNe: 'खेतको पानी तत्काल खोलेर माटो केही दिन सुक्खा बनाउने।',
    culturalControlEn: 'Drain the field completely for 3-4 days to expose the base of stems.',
    biologicalControlNe: 'माकुरा, मिरिड खपटे जस्ता प्राकृतिक शत्रुको संरक्षण गर्ने।',
    biologicalControlEn: 'Conserve natural enemies like wolf spiders and mirid bugs.',
    chemicalControlNe: 'ट्राइफ्लोमेजोपाइरिम (Triflumezopyrim 10% SC) ०.५ मि.लि. वा बुप्रोफेजिन (Buprofezin 25% SC) १.५ मि.लि. प्रति लिटर पानीमा फेदमा पर्नेगरी छर्कने।',
    chemicalControlEn: 'Target spray at plant base with Triflumezopyrim 10% SC @ 0.5ml/L or Buprofezin 25% SC @ 1.5ml/L.',
    safetyWarningNe: 'सिन्थेटिक पाइरेथ्रोइड समूहका विषादी कहिल्यै प्रयोग नगर्नुहोस्, यसले फड्के कीरा झन् दोब्बर बढाउँछ (Resurgence)।',
    safetyWarningEn: 'Never use synthetic pyrethroids; it triggers massive resurgence of brown planthoppers.',
    source: 'राष्ट्रिय धानबाली अनुसन्धान कार्यक्रम, हर्दिनाथ'
  },
  {
    id: 'tomato_yellow_leaf_curl',
    nameNe: 'गोलभेडाको पात दोब्रिने भाइरस (TYLCV)',
    nameEn: 'Tomato Yellow Leaf Curl Virus',
    pathogen: 'Begomovirus (सेतो झिँगाले सार्ने भाइरस)',
    affectedCropsNe: ['गोलभेडा', 'खुर्सानी'],
    affectedCropsEn: ['Tomato', 'Chili'],
    severity: 'high',
    icon: '🍅',
    symptomsNe: [
      'पातका किनारहरू माथितर्फ दोब्रिने (कप जस्तो आकार बन्ने)।',
      'पातको रंग पहेँलो हुने र बोटको वृद्धि रोकिने (Stunted growth)।',
      'फूल र फल नलाग्ने वा लागे पनि ज्यादै साना हुने।'
    ],
    symptomsEn: [
      'Upward curling and cupping of leaf margins.',
      'Interveinal chlorosis and yellowing of foliage with severe plant stunting.',
      'Drastic flower drop and failure to bear marketable fruit.'
    ],
    favorableConditionsNe: 'सेतो झिँगा (Whitefly) को अत्यधिक संख्या भएको सुख्खा र तातो मौसम।',
    favorableConditionsEn: 'High populations of whitefly (Bemisia tabaci) in warm dry spells.',
    preventionNe: [
      'पहेंलो टाँसिने पासो (Yellow Sticky Trap) १ रोपनीमा ४-५ वटा राख्ने।',
      'नर्सरीमा ४०-५० मेसको जाली (Insect net) प्रयोग गरेर बेर्ना हुर्काउने।'
    ],
    preventionEn: [
      'Install yellow sticky traps @ 4-5 per Ropani to trap vector whiteflies.',
      'Raise nursery seedlings under 40-50 mesh insect-proof nets.'
    ],
    culturalControlNe: 'रोग लागेका सुरुवाती बोटहरू उखेलेर खाडल खनी नष्ट गर्ने।',
    culturalControlEn: 'Rogue out and bury infected seedlings as soon as visible.',
    biologicalControlNe: 'भर्टिसिलियम लेकानी (Verticillium lecanii) ढुसी ५ ग्राम प्रति लिटर पानीमा छर्कने।',
    biologicalControlEn: 'Bio-pesticide Verticillium lecanii @ 5g per liter.',
    chemicalControlNe: 'सेतो झिँगा नियन्त्रणका लागि: इमिडाक्लोप्रिड (Imidacloprid 17.8% SL) ०.५ मि.लि. वा एसिटामिप्रिड (Acetamiprid 20% SP) ०.५ ग्राम प्रति लिटर पानीमा छर्कने।',
    chemicalControlEn: 'Spray Imidacloprid 17.8% SL @ 0.5ml/L or Acetamiprid 20% SP @ 0.5g/L to control the vector.',
    safetyWarningNe: 'भाइरस लागिसकेपछि रासायनिक उपचार हुँदैन, केवल कीरा नियन्त्रण मात्र सम्भव छ।',
    safetyWarningEn: 'No chemical cure exists for viral infection; vector suppression is the sole remedy.',
    source: 'नेपाल कृषि अनुसन्धान परिषद्'
  },
  {
    id: 'clubroot_brassica',
    nameNe: 'काउली र बन्दाको गाँठे रोग (क्लब रुट)',
    nameEn: 'Clubroot of Crucifers',
    pathogen: 'Plasmodiophora brassicae',
    affectedCropsNe: ['काउली', 'बन्दा', 'मुला'],
    affectedCropsEn: ['Cauliflower', 'Cabbage', 'Radish'],
    severity: 'high',
    icon: '🥦',
    symptomsNe: [
      'घाम लाग्दा बोट ओइलाउने र बिहान-साँझ फेरि तंग्रिने।',
      'बिरुवा उखेलेर हेर्दा जरामा असामान्य गाँठागुठी (गाँठ परेको) देखिने।',
      'जरा कुहिएर दुर्गन्ध आउने र बोट सुक्ने।'
    ],
    symptomsEn: [
      'Temporary wilting of outer foliage during sunny midday, recovering by evening.',
      'Severe swelling and spindle-shaped malformation of root systems.',
      'Secondary root decay and complete crop failure.'
    ],
    favorableConditionsNe: 'अम्लीय माटो (pH ५.५ भन्दा कम) र बढी चिस्यान भएको जमिन।',
    favorableConditionsEn: 'Acidic soils (pH < 6.0) coupled with cool moist heavy soil.',
    preventionNe: [
      'माटोमा कृषि चुन (Agricultural Lime) प्रति रोपनी ५० देखि १०० के.जी. प्रयोग गरी pH ७.२ पुर्याउने।',
      'रोग लागेको खेतमा कम्तीमा ४-५ वर्ष काउली/बन्दा वर्गका बाली नलगाउने (बाली चक्र)।'
    ],
    preventionEn: [
      'Apply agricultural lime @ 50-100 kg per Ropani to elevate soil pH above 7.0.',
      'Enforce crop rotation with non-cruciferous crops for 4-5 years.'
    ],
    culturalControlNe: 'रोगमुक्त स्वस्थ बेर्ना मात्र रोप्ने र कृषि औजार धोएर मात्र अर्को खेतमा लैजाने।',
    culturalControlEn: 'Disinfect farm implements to prevent moving infested soil to clean plots.',
    biologicalControlNe: 'ट्राइकोडर्मा मिश्रित कम्पोस्ट मल माटोमा प्रशस्त प्रयोग गर्ने।',
    biologicalControlEn: 'Enrich nursery and soil with Trichoderma-inoculated compost.',
    chemicalControlNe: 'बेर्ना सार्नुअघि जरालाई क्याप्टान वा थिरामको झोलमा डुबाउने।',
    chemicalControlEn: 'Dip root systems in Captan solution before field planting.',
    safetyWarningNe: 'यो माटोबाट सर्ने अत्यन्त खतरनाक ढुसी हो, रोगी बोट खेतमै कुहिन नदिनुहोस्।',
    safetyWarningEn: 'Soil-borne resting spores survive for up to 15 years; burn infected root debris.',
    source: 'बाली संरक्षण निर्देशनालय, हरिहरभवन'
  },
  {
    id: 'citrus_greening',
    nameNe: 'सुन्तला/कागतीको सिट्रस ग्रिनिङ (ह्वाङलोङबिङ)',
    nameEn: 'Citrus Greening (HLB)',
    pathogen: 'Candidatus Liberibacter asiaticus (ब्याक्टेरिया)',
    affectedCropsNe: ['सुन्तला', 'कागती'],
    affectedCropsEn: ['Mandarin Orange', 'Acid Lime'],
    severity: 'critical',
    icon: '🍊',
    symptomsNe: [
      'पातमा पहेंलो र हरियो टाटेपाटे दाग (Blotchy mottle) देखिने (दुवैतर्फ बराबर नहुने)।',
      'पातहरू ठाडो पर्ने र जिंकको कमी भएजस्तो देखिने।',
      'फल सानो, बाङ्गो-टिङ्गो हुने र पाके पनि एकापट्टि हरियो नै रहने, स्वाद अमिलो र तितो हुने।'
    ],
    symptomsEn: [
      'Asymmetric blotchy mottle pattern on leaves across the vein.',
      'Small, upright leaves resembling zinc deficiency.',
      'Lopsided, bitter, poorly colored fruits that remain green on stylar end.'
    ],
    favorableConditionsNe: 'सिट्रस साइला (Asian Citrus Psyllid) नामक उड्ने कीराले यो रोग एक बोटबाट अर्को बोटमा सार्दछ।',
    favorableConditionsEn: 'Spread by Asian Citrus Psyllid (Diaphorina citri) in warm citrus valleys.',
    preventionNe: [
      'प्रमाणित स्वस्थ कलमी बिरुवा मात्र रोप्ने (विश्वसनीय सरकारी वा निजी नर्सरीबाट)।',
      'बगैँचामा नियमित सिट्रस साइला कीराको अनुगमन गर्ने।'
    ],
    preventionEn: [
      'Plant certified disease-free grafted saplings raised in screen houses.',
      'Monitor and control vector psyllids in early spring flush.'
    ],
    culturalControlNe: 'रोगग्रस्त रुखको कुनै रासायनिक उपचार नभएकोले त्यस्ता रुख उखेलेर जलाई हाल्ने।',
    culturalControlEn: 'Eradicate and burn severely infected trees immediately to save adjacent trees.',
    biologicalControlNe: 'क्राइसोपर्ला (Chrysoperla) मित्रु कीराको प्रयोग गर्ने।',
    biologicalControlEn: 'Encourage green lacewings and parasitoid Tamarixia radiata.',
    chemicalControlNe: 'साइला कीरा रोकथामका लागि नयाँ पालुवा आउने बेला डाइमेथोएट (Dimethoate 30% EC) १.५ मि.लि. वा थियामेथोक्साम ०.५ ग्राम प्रति लिटर पानीमा छर्कने।',
    chemicalControlEn: 'Dimethoate 30% EC @ 1.5ml/L or Thiamethoxam 25% WG @ 0.5g/L during new flush emergence.',
    safetyWarningNe: 'रोग लागेको रुख निको हुँदैन, यसलाई औषधिले सन्चो बनाउँछु भनेर नझुक्किनुहोस्।',
    safetyWarningEn: 'No curative chemical exists for infected trees; do not fall for fraudulent cures.',
    source: 'राष्ट्रिय सुन्तलाजात फलफूल अनुसन्धान कार्यक्रम, पाख्रिबास'
  },
  {
    id: 'chili_anthracnose',
    nameNe: 'खुर्सानीको फल कुहिने रोग (एन्थ्राक्नोज / डाइब्याक)',
    nameEn: 'Chili Anthracnose (Die-back)',
    pathogen: 'Colletotrichum capsici',
    affectedCropsNe: ['खुर्सानी'],
    affectedCropsEn: ['Chili Pepper'],
    severity: 'high',
    icon: '🌶️',
    symptomsNe: [
      'पाकेको वा हरियो खुर्सानीमा गोलो, भित्र भासिएको कालो दाग बन्ने।',
      'दागको बीचमा साना कालो थोप्लाहरू (ढुसीका बिजाणु) चक्राकार रूपमा देखिने।',
      'हाँगाको टुप्पोबाट सुक्दै तल आउने (डाइब्याक)।'
    ],
    symptomsEn: [
      'Sunken circular necrotic spots on ripening or green fruit.',
      'Concentric rings of black acervuli within the spot.',
      'Dieback of twigs starting from tip downward.'
    ],
    favorableConditionsNe: '२८-३०°C तापक्रम र वर्षायामको उच्च आद्रता (८०% भन्दा माथि)।',
    favorableConditionsEn: 'Warm rainy weather (28-30°C) with continuous wet fruit canopy.',
    preventionNe: [
      'स्वस्थ खुर्सानीबाट मात्र बीउ संकलन गर्ने।',
      'बीउलाई थिराम वा क्याप्टान २.५ ग्राम प्रति के.जी. ले उपचार गर्ने।'
    ],
    preventionEn: [
      'Collect seeds only from clean disease-free pods.',
      'Seed dressing with Thiram @ 2.5g per kg.'
    ],
    culturalControlNe: 'कुहिएका खुर्सानी टिपेर जमिनमुनि पुर्ने, बोटमा हावा छिर्ने गरी दूरी कायम गर्ने।',
    culturalControlEn: 'Regular sanitation by removing diseased fruits; ensure good aeration.',
    biologicalControlNe: 'सुडोमोनास फ्लोरेसेन्स ५ ग्राम प्रति लिटर पानीमा छर्कने।',
    biologicalControlEn: 'Foliar spray of Pseudomonas fluorescens @ 5g/L.',
    chemicalControlNe: 'रोग देखा पर्नासाथ कपर अक्सिक्लोराइड (Copper Oxychloride 50% WP) २.५ ग्राम वा एजोक्सीस्ट्रोबिन (Azoxystrobin 23% SC) १ मि.लि. प्रति लिटर पानीमा छर्कने।',
    chemicalControlEn: 'Copper Oxychloride @ 2.5g/L or Azoxystrobin @ 1ml/L applied at fruit set.',
    safetyWarningNe: 'खुर्सानी टिप्न सुरु भएपछि विषादी छर्कनबाट बच्नुहोस्।',
    safetyWarningEn: 'Observe minimum 10-day waiting period before harvesting market-ready pods.',
    source: 'नेपाल कृषि अनुसन्धान परिषद् - बागवानी महाशाखा'
  },
  {
    id: 'stem_borer_rice',
    nameNe: 'धानको पहेंलो गभारो',
    nameEn: 'Yellow Stem Borer',
    pathogen: 'Scirpophaga incertulas',
    affectedCropsNe: ['धान'],
    affectedCropsEn: ['Rice'],
    severity: 'high',
    icon: '🌾',
    symptomsNe: [
      'बेर्ना अवस्थामा बीचको गुभो सुकेर मर्ने जसलाई "डेड हार्ट" (Dead Heart) भनिन्छ।',
      'बाला निस्कने बेला गभारोले खाएमा बाला सेतो भएर ठाडो पर्ने (White head), जसमा कुनै दाना हुँदैन।'
    ],
    symptomsEn: [
      'Dead heart: drying and dying of central vegetative shoot during tillering.',
      'White head: completely bleached, erect, empty panicles during heading.'
    ],
    favorableConditionsNe: 'न्यानो र ओसिलो मौसम, बत्ती वरिपरि पुतलीहरू प्रशस्त उडेको समय।',
    favorableConditionsEn: 'Warm humid nights attracting egg-laying moths.',
    preventionNe: [
      'बेर्ना सार्दा बेर्नाको टुप्पो २ से.मी. चुँडेर फाल्ने (जहाँ पुतलीले फुल पारेको हुन्छ)।',
      'खेतमा प्रकाश पासो (Light trap) राखी पुतली संकलन गरी नष्ट गर्ने।'
    ],
    preventionEn: [
      'Clip leaf tips of seedlings before transplanting to discard egg masses.',
      'Set up light traps to capture nocturnal moths.'
    ],
    culturalControlNe: 'खेतको पानी २-३ दिनसम्म सुख्खा बनाएर गभारोको लार्भा दबाबमा पार्ने।',
    culturalControlEn: 'Field sanitation and destruction of rice stubbles after harvest.',
    biologicalControlNe: 'ट्राइकोग्रामा (Trichogramma) नामक मित्रु परजीवी कीराको कार्ड खेतमा झुन्ड्याउने।',
    biologicalControlEn: 'Release egg parasitoid Trichogramma japonicum cards @ 20,000 eggs/acre.',
    chemicalControlNe: 'आर्थिक क्षति सीमा (५% डेडहार्ट वा १ फुलको थुप्रो/वर्ग मिटर) नाघेमा: कार्टाप हाइड्रोक्लोराइड (Cartap hydrochloride 4G) १ के.जी. प्रति रोपनी खेतको पानीमा छर्ने।',
    chemicalControlEn: 'Cartap Hydrochloride 4G granules @ 1kg per Ropani broadcast in shallow standing water.',
    safetyWarningNe: 'दाना लाग्ने बेलामा अत्यधिक रसायनिक विषादी छर्कँदा परालमा विष अवशेष रहन सक्छ।',
    safetyWarningEn: 'Ensure post-harvest safety as toxic residues can concentrate in cattle straw.',
    source: 'राष्ट्रिय धानबाली अनुसन्धान कार्यक्रम'
  },
  {
    id: 'ginger_rhizome_rot',
    nameNe: 'अदुवाको गानो कुहिने रोग',
    nameEn: 'Ginger Rhizome Rot',
    pathogen: 'Pythium aphanidermatum र Fusarium',
    affectedCropsNe: ['अदुवा'],
    affectedCropsEn: ['Ginger'],
    severity: 'critical',
    icon: '🫚',
    symptomsNe: [
      'फेदको काण्ड पानीले भिजेको जस्तो भई सजिलै तान्दा उखेलिने।',
      'पातहरू टुप्पोबाट पहेंलिँदै सुक्ने र गानो कुहिएर दुर्गन्ध आउने।',
      'खेतका बोटहरू लहरै मर्दै जाने।'
    ],
    symptomsEn: [
      'Pseudostem collar softens, turns water-soaked, and easily detaches with a slight pull.',
      'Foliage turns pale yellow then collapses; underground rhizome decomposes with bad odor.',
      'Rapid circular spreading in poorly drained patches.'
    ],
    favorableConditionsNe: 'पानी जम्ने खेत, अत्यधिक वर्षा र ओसिलो तातो माटो।',
    favorableConditionsEn: 'Water-logged soil, excessive monsoonal rains, soil compaction.',
    preventionNe: [
      'पानी निकासको राम्रो व्यवस्था (अग्लो ड्याङ बनाएर रोप्ने)।',
      'बीउ रोप्नुअघि मेटलक्सिल वा म्यानकोजेबको २.५ ग्राम/लिटर पानीको घोलमा ३० मिनेट डुबाएर छायाँमा सुकाउने।'
    ],
    preventionEn: [
      'Provide excellent subsoil drainage with raised beds (30cm high).',
      'Treat seed rhizomes in Metalaxyl+Mancozeb @ 2.5g/L solution for 30 minutes.'
    ],
    culturalControlNe: 'रोग लागेको बोट वरिपरिको माटोसहित झिकेर चुना हाल्ने।',
    culturalControlEn: 'Carefully excise diseased clumps with surrounding soil and apply slaked lime.',
    biologicalControlNe: 'ट्राइकोडर्मा हरजिआनम (Trichoderma harzianum) ले उपचारित कम्पोस्ट मल ड्याङमा हाल्ने।',
    biologicalControlEn: 'Incorporate Trichoderma-enriched FYM heavily into the planting rows.',
    chemicalControlNe: 'सुरुवाती लक्षण देखिनासाथ बोर्डो मिक्स्चर (१%) वा कपर अक्सिक्लोराइड ३ ग्राम प्रति लिटर पानीमा बोटको फेद वरिपरि माटो भिज्ने गरी (Drenching) हाल्ने।',
    chemicalControlEn: 'Drench root zone thoroughly with Copper Oxychloride 50% WP @ 3g/L or 1% Bordeaux mixture.',
    safetyWarningNe: 'रोगग्रस्त खेतबाट बीउ संकलन कहिल्यै नगर्नुहोस्।',
    safetyWarningEn: 'Never use seed rhizomes sourced from rot-affected acreage.',
    source: 'अदुवा अनुसन्धान कार्यक्रम, कपुरकोट, सल्यान'
  }
];

// Mock AI Scan Sample Library for Simulated Detection
export const MOCK_SCAN_SAMPLES = [
  {
    sampleId: 'scan_late_blight',
    cropNe: 'गोलभेडा',
    cropEn: 'Tomato',
    diseaseId: 'potato_late_blight',
    diseaseNameNe: 'पछौटे डढुवा (Late Blight)',
    confidence: 91,
    detectedSymptomsNe: ['पातमा पानीले भिजेको कालो दाग', 'किनारमा खरानी रङ्गको ढुसी', 'डाँठमा खैरो धर्सा'],
    recommendedActionNe: 'तत्काल रोगी पात टिपेर नष्ट गर्नुहोस्। मौसम बदली भएमा म्यानकोजेब वा साइमोक्सानिलयुक्त ढुसीनाशक छर्कनुहोस्।',
    urgency: 'high'
  },
  {
    sampleId: 'scan_rice_blast',
    cropNe: 'धान',
    cropEn: 'Rice',
    diseaseId: 'rice_blast',
    diseaseNameNe: 'धानको ब्लास्ट (Rice Blast)',
    confidence: 88,
    detectedSymptomsNe: ['पातमा डुङ्गा आकारको खैरो किनार भएको दाग', 'गाँठोमा कालोपना'],
    recommendedActionNe: 'युरिया मल हाल्न रोक्नुहोस्। खेतमा पानीको चिस्यान कायम राखी ट्राइसाइक्लाजोल १ ग्राम प्रति लिटर पानीमा छर्कनुहोस्।',
    urgency: 'high'
  },
  {
    sampleId: 'scan_faw',
    cropNe: 'मकै',
    cropEn: 'Maize',
    diseaseId: 'fall_armyworm',
    diseaseNameNe: 'अमेरिकी फौजी कीरा (Fall Armyworm)',
    confidence: 94,
    detectedSymptomsNe: ['पातमा झ्याल जस्ता प्वालहरू', 'गुभोभित्र काठको धुलो जस्तो दिसा'],
    recommendedActionNe: 'गुभोभित्र नीमयुक्त जैविक औषधि वा खरानी-बालुवा हाल्नुहोस्। प्रकोप धेरै भए इमामेक्टिन बेन्जोएट प्रयोग गर्नुहोस्।',
    urgency: 'critical'
  }
];
