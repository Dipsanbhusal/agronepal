// Government Agricultural Subsidies and Support Programs in Nepal

export const PROGRAMS_DATA = [
  {
    id: 'prg_insurance',
    titleNe: 'बाली तथा पशुपन्छी बीमा प्रिमियम अनुदान (८०% अनुदान)',
    titleEn: 'Crop & Livestock Insurance Premium Subsidy (80% Govt Grant)',
    organizationNe: 'नेपाल बीमा प्राधिकरण तथा कृषि तथा पशुपन्छी विकास मन्त्रालय',
    organizationEn: 'Nepal Insurance Authority & MoALD',
    subsidyPct: '८०%',
    statusNe: 'चालु (सधैं खुला)',
    statusEn: 'Active (Ongoing)',
    descriptionNe: 'प्राकृतिक प्रकोप (बाढी, पहिरो, खडेरी, असिना), रोग तथा कीराबाट बालीनाली वा पशुमा हुने क्षतिको जोखिम न्यूनीकरण गर्न सरकारले कुल बीमा प्रिमियमको ८० प्रतिशत रकम आफैं बेहोर्ने व्यवस्था गरेको छ। किसानले २०% मात्र तिरे पुग्छ।',
    descriptionEn: 'Government finances 80% of the insurance premium for crops and livestock, protecting farmers from climate shocks, pest damage, and disease mortality.',
    eligibilityNe: [
      'नेपाली नागरिकता प्राप्त किसान वा कृषि फार्म',
      'स्वामित्व वा भाडामा रहेको जग्गामा खेती गरिएको वा पालिएका पशु चौपाया'
    ],
    requiredDocsNe: [
      'नागरिकताको प्रतिलिपि',
      'लालपुर्जाको प्रतिलिपि वा जग्गा भाडा सम्झौता पत्र',
      'स्थानीय तह वा वडा कार्यालयको सिफारिस',
      'पशुको हकमा पशु स्वास्थ्य प्राविधिकको स्वास्थ्य प्रमाणपत्र तथा ट्याग नम्बर'
    ],
    processNe: 'आफ्नो जिल्लामा तोकिएको निर्जीवन बीमा कम्पनी वा स्थानीय तहको कृषि/पशु शाखामा सम्पर्क गरी फारम भर्ने।',
    officialSource: 'www.moald.gov.np / बीमा प्राधिकरण'
  },
  {
    id: 'prg_pmamp',
    titleNe: 'प्रधानमन्त्री कृषि आधुनिकीकरण परियोजना (सुपरजोन तथा जोन अनुदान)',
    titleEn: 'Prime Minister Agriculture Modernization Project (PMAMP)',
    organizationNe: 'प्रधानमन्त्री कृषि आधुनिकीकरण परियोजना व्यवस्थापन एकाइ',
    organizationEn: 'PMAMP Management Unit, Ministry of Agriculture',
    subsidyPct: '५०% देखि ८५%',
    statusNe: 'वार्षिक कार्यक्रम आह्वान',
    statusEn: 'Annual Program Calls',
    descriptionNe: 'बाली विशेष क्षेत्र (पकेट, ब्लक, जोन, सुपरजोन) घोषणा गरी आधुनिक कृषि यन्त्र, प्रशोधन केन्द्र, साना सिंचाइ, कस्टम हायरिङ सेन्टर र भण्डारण गृह स्थापनामा ५० देखि ८५ प्रतिशतसम्म पुँजीगत अनुदान उपलब्ध गराउने बृहत् राष्ट्रिय आयोजना।',
    descriptionEn: 'Flagship national project providing 50% to 85% grants for farm mechanization, post-harvest infrastructure, processing centers, and smart irrigation across designated crop zones.',
    eligibilityNe: [
      'सम्बन्धित जोन वा सुपरजोन क्षेत्रभित्र दर्ता भएका किसान समूह, सहकारी वा उद्यमी',
      'तोकिएको न्यूनतम क्षेत्रफलमा तोकिएकै बाली खेती भएको हुनुपर्ने'
    ],
    requiredDocsNe: [
      'समूह/सहकारीको दर्ता तथा नवीकरण प्रमाणपत्र',
      'पान (PAN) प्रमाणपत्र र कर चुक्ता प्रमाणपत्र',
      'विस्तृत व्यापारिक प्रस्ताव (DPR/Proposal)',
      'बैंक खाता विवरण र जग्गा सम्झौता'
    ],
    processNe: 'परियोजना कार्यान्वयन एकाइको सूचना प्रकाशित भएपछि अनलाइन वा कार्यालयमा प्रस्तावना (Proposal) दर्ता गर्ने।',
    officialSource: 'www.pmamp.gov.np'
  },
  {
    id: 'prg_irrigation',
    titleNe: 'साना सिंचाइ तथा सौर्य पम्पिङ प्रणाली अनुदान',
    titleEn: 'Small Irrigation & Solar Pumping Grant Scheme',
    organizationNe: 'प्रदेश कृषि विकास निर्देशनालय तथा कृषि ज्ञान केन्द्रहरू',
    organizationEn: 'Provincial Agri Directorates & Krishi Gyan Kendras',
    subsidyPct: '७०% देखि ७५%',
    statusNe: 'आर्थिक वर्ष २०८१/८२ आवेदन खुला',
    statusEn: 'FY 2081/82 Applications Open',
    descriptionNe: 'पानीको अभाव भएका कृषि क्षेत्रमा स्यालो ट्युबवेल, बोरिङ, थोपा सिंचाइ (Drip), स्प्रिंकलर तथा सौर्य ऊर्जाबाट चल्ने पम्प जडान गर्न ७० देखि ७५ प्रतिशतसम्म सरकारी अनुदान प्रदान गरिन्छ।',
    descriptionEn: 'Provides up to 75% cost subsidies to install shallow tube-wells, solar water pumps, and micro-drip irrigation systems for vegetable and fruit orchards.',
    eligibilityNe: [
      'न्यूनतम २ रोपनी (पहाड) वा १० कठ्ठा (तराई) मा तरकारी वा फलफूल खेती गर्ने किसान वा समूह',
      'सिंचाइको भरपर्दो पानीको स्रोत उपलब्ध भएको'
    ],
    requiredDocsNe: [
      'नागरिकता प्रमाणपत्र',
      'जग्गा धनी प्रमाण पुर्जा प्रतिलिपि',
      'वडा कार्यालयको सिफारिस पत्र',
      'कोटेशन (सामानको लागत अनुमान)'
    ],
    processNe: 'सम्बन्धित जिल्लाको कृषि ज्ञान केन्द्रमा गएर तोकिएको ढाँचामा निवेदन पेश गर्ने।',
    officialSource: 'प्रदेश सरकार कृषि मन्त्रालय'
  },
  {
    id: 'prg_youth',
    titleNe: 'युवा तथा वैदेशिक रोजगारबाट फर्केकाहरूका लागि कृषि उद्यम सहयोग',
    titleEn: 'Youth & Returnee Migrant Agri-Enterprise Grant',
    organizationNe: 'स्थानीय तहहरू तथा राष्ट्रिय युवा परिषद्',
    organizationEn: 'Local Municipalities & National Youth Council',
    subsidyPct: 'सहुलियतपूर्ण ऋण + रु. १ देखि ३ लाख अनुदान',
    statusNe: 'चालु',
    statusEn: 'Active',
    descriptionNe: 'विदेशबाट सीप सिकेर फर्केका युवा र नयाँ उद्यम सुरु गर्न चाहने कृषकहरूलाई व्यावसायिक कुखुरापालन, बाख्रापालन, च्याउ वा टनेल तरकारी खेतीका लागि प्राविधिक तालिम र बीउ पुँजी सहयोग।',
    descriptionEn: 'Targeted support offering seed capital, tool kits, and technical coaching for returnee migrant youths launching commercial livestock, mushroom, or greenhouse ventures.',
    eligibilityNe: [
      '१८ देखि ४५ वर्ष उमेर समूहका युवा वा वैदेशिक रोजगारबाट फर्केको राहदानी प्रमाण भएका नागरिक',
      'स्थानीय पालिकामा बसोबास गर्ने कृषक'
    ],
    requiredDocsNe: [
      'नागरिकता प्रतिलिपि',
      'राहदानी (विदेशबाट फर्केकाको हकमा प्रवेशाज्ञा पृष्ठसहित)',
      'संक्षिप्त उद्यम योजना (Business Plan)',
      'वडा सिफारिस'
    ],
    processNe: 'आफ्नो गाउँपालिका वा नगरपालिकाको कृषि शाखामा सम्पर्क राखी आवेदन दिने।',
    officialSource: 'सम्बन्धित स्थानीय तह कृषि शाखा'
  },
  {
    id: 'prg_fertilizer_subsidy',
    titleNe: 'अनुदानित रसायनिक मल वितरण व्यवस्थापन',
    titleEn: 'Subsidized Fertilizer Allocation Scheme',
    organizationNe: 'कृषि सामग्री कम्पनी लिमिटेड तथा साल्ट ट्रेडिङ कर्पोरेसन',
    organizationEn: 'Agriculture Inputs Company Ltd & Salt Trading Corp',
    subsidyPct: '६०% देखि ७०% मूल्य छुट',
    statusNe: 'स्थानीय सहकारीमार्फत निरन्तर वितरण',
    statusEn: 'Distributed via Authorized Co-ops',
    descriptionNe: 'नेपाल सरकारले किसानहरूलाई अन्तर्राष्ट्रिय बजार मूल्यभन्दा निकै सस्तो दरमा युरिया, डी.ए.पी. र पोटास मल उपलब्ध गराउँदै आएको छ। स्थानीय तहको कोटा निर्धारण अनुसार कृषि सहकारीमार्फत वितरण हुन्छ।',
    descriptionEn: 'Supply of government-subsidized chemical fertilizers (Urea, DAP, MOP) at controlled subsidized prices allocated through authorized primary cooperatives.',
    eligibilityNe: ['वास्तविक खेती गर्ने जोसुकै नेपाली कृषक'],
    requiredDocsNe: ['नागरिकता वा किसान परिचयपत्र', 'खेती गरिने जग्गाको विवरण'],
    processNe: 'आफ्नो वडामा तोकिएको अधिकृत कृषि सहकारी संस्थामा सम्पर्क गरी तोकिएको सरकारी दरमा मल खरिद गर्ने।',
    officialSource: 'www.aicl.gov.np'
  }
];
