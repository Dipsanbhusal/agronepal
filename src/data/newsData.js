// Realistic Agricultural News Articles for AgroNep

export const NEWS_CATEGORIES = [
  { id: 'all', nameNe: 'सबै समाचार', nameEn: 'All News' },
  { id: 'policy', nameNe: 'कृषि नीति तथा अनुदान', nameEn: 'Policy & Grants' },
  { id: 'market', nameNe: 'बजार तथा मूल्य', nameEn: 'Market & Prices' },
  { id: 'tech', nameNe: 'कृषि प्रविधि र नवीनता', nameEn: 'Agri-Tech & Innovation' },
  { id: 'research', nameNe: 'अनुसन्धान र बीउ', nameEn: 'Research & Seeds' },
  { id: 'climate', nameNe: 'मौसम तथा जलवायु', nameEn: 'Weather & Climate' }
];

export const NEWS_DATA = [
  {
    id: 'news_1',
    category: 'policy',
    categoryNe: 'कृषि नीति',
    titleNe: 'सरकारद्वारा रासायनिक मल आयातमा थप १० अर्ब बजेट सुनिश्चित',
    titleEn: 'Govt Secures Additional Rs 10 Billion for Chemical Fertilizer Imports',
    summaryNe: 'हिउँदे गहुँ तथा मकै खेतीका लागि मलको अभाव हुन नदिन अर्थ मन्त्रालयले थप १० अर्ब रुपैयाँ निकासा गरेको छ। आगामी महिनाभित्र थप १ लाख मेट्रिक टन युरिया र डीएपी नेपाल भित्रिने।',
    summaryEn: 'The Ministry of Finance has disbursed an additional budget of Rs 10 billion to prevent winter wheat and maize fertilizer shortages.',
    date: '२०८१ भदौ ३०',
    source: 'कृषि तथा पशुपन्छी विकास मन्त्रालय',
    readTimeMin: 3,
    contentNe: `काठमाडौँ — आगामी हिउँदे बालीका लागि रासायनिक मलको आपूर्ति सहज बनाउन सरकारले थप १० अर्ब रुपैयाँको स्रोत सुनिश्चित गरेको छ।

कृषि मन्त्रालयका प्रवक्ताका अनुसार चालु आर्थिक वर्षको बजेटबाट जीटुजी (सरकार-सरकार) प्रक्रिया र खुला टेन्डरमार्फत १ लाख ५० हजार मेट्रिक टन रासायनिक मल खरिद प्रक्रिया अन्तिम चरणमा पुगेको छ। साल्ट ट्रेडिङ कर्पोरेसन र कृषि सामग्री कम्पनी लिमिटेडले संयुक्त रूपमा मल भित्र्याउने तालिका सार्वजनिक गरेका छन्।

किसानहरूलाई आ-आफ्नो स्थानीय तहमा तोकिएका अधिकृत कृषि सहकारीहरूमार्फत समयमै मलको सिफारिस लिन मन्त्रालयले अनुरोध गरेको छ।`
  },
  {
    id: 'news_2',
    category: 'market',
    categoryNe: 'बजार तथा मूल्य',
    titleNe: 'कालीमाटीमा लोकल गोलभेडाको आपूर्ति बढ्दा भाउमा स्थिरता',
    titleEn: 'Kalimati Market Reports Steady Tomato Prices with Higher Local Arrivals',
    summaryNe: 'काभ्रे, धादिङ र मकवानपुरका टनेलबाट दैनिक ४० टनभन्दा बढी लोकल गोलभेडा कालीमाटी भित्रिन थालेपछि पछिल्लो साता मूल्य प्रतिकेजी ५० देखि ५५ रुपैयाँमा स्थिर रहेको छ।',
    summaryEn: 'With daily arrivals surpassing 40 metric tons from Kavre, Dhading, and Makwanpur polyhouses, wholesale tomato rates stabilize.',
    date: '२०८१ भदौ २९',
    source: 'कालीमाटी बजार समिति',
    readTimeMin: 2,
    contentNe: `काठमाडौँ — उपत्यकाको मुख्य तरकारी केन्द्र कालीमाटी फलफूल तथा तरकारी थोक बजारमा लोकल गोलभेडाको आगमन बढेको छ।

बजार विकास समितिका सूचना अधिकारीका अनुसार केही हप्ता अघिसम्म भारतीय गोलभेडामा निर्भर रहनुपरेकोमा अहिले काभ्रेको पाँचखाल, धादिङको धुनिबेंसी र भक्तपुरबाट पर्याप्त मात्रामा टनेल गोलभेडा भित्रिन थालेको छ।

यसले गर्दा उपभोक्ताले सस्तो मूल्यमा ताजा तरकारी पाएका छन् भने कृषकहरूले पनि औसत ४५ देखि ५५ रुपैयाँ प्रतिकेजीको सन्तोषजनक फार्म-गेट मूल्य पाइरहेका छन्।`
  },
  {
    id: 'news_3',
    category: 'research',
    categoryNe: 'अनुसन्धान र बीउ',
    titleNe: 'नार्कद्वारा खडेरी सहन सक्ने दुई नयाँ धानका जात उन्मोचन',
    titleEn: 'NARC Releases Two New Drought-Tolerant Rice Varieties',
    summaryNe: 'नेपाल कृषि अनुसन्धान परिषद् (NARC) ले जलवायु परिवर्तनका कारण वर्षा कम हुने तराई तथा भित्री मधेशका लागि उच्च उत्पादन क्षमता भएका नयाँ जात सिफारिस गरेको छ।',
    summaryEn: 'Nepal Agricultural Research Council officially releases two drought-resilient rice cultivars designed for water-stressed regions.',
    date: '२०८१ भदौ २७',
    source: 'राष्ट्रिय धानबाली अनुसन्धान कार्यक्रम',
    readTimeMin: 4,
    contentNe: `ललितपुर — नेपाल कृषि अनुसन्धान परिषद् (NARC) अन्तर्गतको राष्ट्रिय धानबाली अनुसन्धान कार्यक्रमले १५ वर्ष लामो परीक्षणपछि सुख्खा सहन सक्ने दुई नयाँ उन्नत जातको बीउ किसानका लागि उन्मोचन गरेको छ।

नयाँ जातहरूले सामान्य जातको तुलनामा २५ देखि ३० प्रतिशत कम पानीमा पनि प्रति हेक्टर ४.५ मेट्रिक टनसम्म उत्पादन दिन सक्ने वैज्ञानिकहरूले बताएका छन्। यी जातमा ब्लास्ट रोग र खैरो फड्के कीरा विरुद्ध समेत मध्यम प्रतिरोध क्षमता रहेको पाइएको छ।`
  },
  {
    id: 'news_4',
    category: 'tech',
    categoryNe: 'कृषि प्रविधि',
    titleNe: 'चितवनका केरा किसानहरूमाझ ड्रोनबाट सूक्ष्म पोषण तत्व छर्कने प्रविधि लोकप्रिय',
    titleEn: 'Chitwan Banana Growers Adopt Agricultural Drones for Foliar Spraying',
    summaryNe: 'परम्परागत स्प्रेयर भन्दा ८०% समय र ९०% पानी बचत हुने भएपछि चितवनका व्यावसायिक केरा उत्पादकहरूले कृषि ड्रोन प्रविधि अपनाउन थालेका छन्।',
    summaryEn: 'Commercial banana orchards in Chitwan adopt agricultural spray drones, saving up to 90% water and drastic labor hours.',
    date: '२०८१ भदौ २५',
    source: 'चितवन केरा उत्पादक संघ',
    readTimeMin: 3,
    contentNe: `भरतपुर — अग्ला केराका बोटमा मानिसले स्प्रे गर्दा लाग्ने समय र विषादीको जोखिमलाई ड्रोन प्रविधिले निकै घटाएको छ।

चितवनको रत्ननगरका अगुवा किसान यज्ञप्रसाद सुवेदीका अनुसार १० लिटर क्षमताको ड्रोनले १ बिघा जमिनमा जम्मा १० देखि १५ मिनेटमै एकनासले सूक्ष्म पोषक तत्व र जैविक कीटनाशक छर्कन सकिन्छ। स्थानीय कृषि सहकारीले किसानहरूलाई भाडामा ड्रोन सेवा उपलब्ध गराइरहेको छ।`
  },
  {
    id: 'news_5',
    category: 'climate',
    categoryNe: 'मौसम तथा जलवायु',
    titleNe: 'जल तथा मौसम विज्ञान विभागद्वारा यस साताको कृषि मौसम बुलेटिन जारी',
    titleEn: 'Department of Hydrology & Meteorology Releases Weekly Agro-Weather Advisory',
    summaryNe: 'मनसुन सक्रिय रहेकाले कोशी र बागमतीका पहाडी भूभागमा पहिरो र नदी किनारका खेतहरूमा कटानको जोखिम रहेको भन्दै सतर्कता अपनाउन अनुरोध गरिएको छ।',
    summaryEn: 'Active monsoon pattern highlights landslide and terrace erosion precautions across Koshi and Bagmati river basins.',
    date: '२०८१ भदौ २८',
    source: 'जल तथा मौसम विज्ञान विभाग',
    readTimeMin: 3,
    contentNe: `काठमाडौँ — मौसम पूर्वानुमान महाशाखाले जारी गरेको साताव्यापी कृषि मौसम बुलेटिन अनुसार पूर्वी र मध्य नेपालका केही स्थानहरूमा मेघगर्जन र चट्याङसहित भारी वर्षाको सम्भावना छ।

धान खेतमा अत्यधिक पानी जम्मा हुन नदिन निकास कुलो सफा गर्न र भिरालो जमिनमा माटो कटान रोक्न किसानहरूलाई सल्लाह दिइएको छ। बाढीको जोखिम भएका नदी तटीय क्षेत्रमा पाकेका तरकारीहरू तत्काल टिपेर सुरक्षित ठाउँमा राख्न आग्रह गरिएको छ।`
  },
  {
    id: 'news_6',
    category: 'policy',
    categoryNe: 'कृषि अनुदान',
    titleNe: 'पशु बीमा प्रिमियम अनुदान बढाएर ८० प्रतिशत पुर्याइयो',
    titleEn: 'Govt Enforces 80% Subsidy on Livestock & Dairy Animal Insurance',
    summaryNe: 'दूधालु गाईभैँसी तथा व्यावसायिक बाख्रापालन गर्ने किसानलाई वित्तीय जोखिमबाट जोगाउन बीमा प्रिमियमको ८०% हिस्सा सरकारले तिरिदिने कार्यविधि कडाइका साथ लागू।',
    summaryEn: 'Government enforces strict implementation of 80% premium cover on dairy cattle and commercial goat mortality policies.',
    date: '२०८१ भदौ २४',
    source: 'नेपाल बीमा प्राधिकरण',
    readTimeMin: 3,
    contentNe: `काठमाडौँ — पशु बिरामी भई वा प्राकृतिक विपत्तिमा परेर मृत्यु हुँदा किसानले बेहोर्नुपर्ने ठूलो नोक्सानीलाई सम्बोधन गर्न कृषि मन्त्रालयले बीमा दाबी भुक्तानी प्रक्रियालाई थप सरलीकरण गरेको छ।

अब किसानले पशु मरेको १५ दिनभित्र वडा र पशु स्वास्थ्य प्राविधिकको मुचुल्का पेश गरेपछि बीमा कम्पनीले ३० दिनभित्र ९० प्रतिशतसम्म दाबी रकम किसानको बैंक खातामै भुक्तानी गर्नुपर्ने व्यवस्था गरिएको छ।`
  },
  {
    id: 'news_7',
    category: 'market',
    categoryNe: 'बजार',
    titleNe: 'जुम्लाबाट यस वर्ष ५ हजार मेट्रिक टन अर्गानिक स्याउ बजार पठाइँदै',
    titleEn: 'Jumla Readies 5,000 Metric Tons of Organic Apples for National Market',
    summaryNe: 'कर्णालीको पहिचान बनेको जुम्ली स्याउ पाकेसँगै काठमाडौँ, पोखरा, बुटवल र नेपालगञ्जका बजारमा ढुवानी तीव्र पारिएको छ। प्रतिकेजी फार्म मूल्य रु. ६० देखि ७० कायम।',
    summaryEn: 'Jumla commences shipment of 5,000 MT of GI-tagged organic apples to capital and regional wholesale terminal markets.',
    date: '२०८१ भदौ २३',
    source: 'कृषि विकास कार्यालय, जुम्ला',
    readTimeMin: 3,
    contentNe: `जुम्ला — कर्णाली राजमार्गको स्तरोन्नतिसँगै जुम्लाका बगैँचाबाट स्याउ टिपेर कार्टुनमा प्याक गर्ने काम तीव्र भएको छ।

यस वर्ष अनुकूल मौसम र असिना नपरेकाले स्याउको गुणस्तर र दाना निकै राम्रो भएको कृषि प्राविधिकहरूले बताएका छन्। प्रधानमन्त्री कृषि आधुनिकीकरण परियोजना स्याउ सुपरजोनले किसानहरूलाई ५० प्रतिशत अनुदानमा कार्टुन र क्यारेट वितरण गरेको छ।`
  },
  {
    id: 'news_8',
    category: 'tech',
    categoryNe: 'प्रविधि',
    titleNe: 'माटोको डिजिटल स्वास्थ्य कार्ड वितरण अभियान सुरु',
    titleEn: 'Digital Soil Health Card Distribution Campaign Launched in Bagmati',
    summaryNe: 'प्रत्येक किसानको खेतको माटोमा रहेको नाइट्रोजन, फस्फोरस, पोटास र pH मान मोबाइल एपमै हेर्न सकिने डिजिटल माटो परीक्षण प्रणाली सुरु भएको छ।',
    summaryEn: 'Provincial agriculture ministry rolls out digital soil health cards to guide precise NPK fertilizer dosages per plot.',
    date: '२०८१ भदौ २२',
    source: 'माटो तथा मल परीक्षण प्रयोगशाला',
    readTimeMin: 3,
    contentNe: `हेटौँडा — रासायनिक मलको जथाभावी प्रयोगले माटोमा अम्लीयपन बढेको गुनासो आइरहेका बेला बागमती प्रदेश सरकारले डिजिटल माटो कार्ड वितरण सुरु गरेको छ।

मोबाइल ल्याब भ्यानमार्फत किसानको खेतमै पुगेर १५ मिनेटभित्र माटो परीक्षण गरी मोबाइलमा रिपोर्ट पठाइनेछ। यसबाट अनावश्यक मलको खर्च बचत भई माटोको गुणस्तर दीर्घकालीन रूपमा जोगिने अपेक्षा गरिएको छ।`
  },
  {
    id: 'news_9',
    category: 'research',
    categoryNe: 'अनुसन्धान',
    titleNe: 'इलाममा अर्थोडक्स चियाको अर्गानिक प्रमाणीकरणमा युरोपेली युनियनको सहयोग',
    titleEn: 'EU Supports Organic Certification of Orthodox Tea for Ilam Smallholders',
    summaryNe: 'साना चिया किसानहरूले उत्पादन गरेको अर्गानिक चियालाई अन्तर्राष्ट्रिय बजारमा सिधै पहुँच पुर्याउन तेस्रो पक्ष प्रमाणीकरण कार्यक्रम विस्तार गरिएको छ।',
    summaryEn: 'Third-party international organic certification expands across Ilam orthodox tea cooperatives to unlock premium EU exports.',
    date: '२०८१ भदौ २१',
    source: 'राष्ट्रिय चिया तथा कफी विकास बोर्ड',
    readTimeMin: 2,
    contentNe: `इलाम — नेपालको उच्च पहाडी भेगमा उत्पादित अर्थोडक्स चियाले युरोप र अमेरिकामा उच्च मूल्य पाउने गरेको छ।

साना किसानहरूलाई अन्तर्राष्ट्रिय अर्गानिक प्रमाणपत्र लिन लाग्ने महँगो शुल्कमा सरकार र विकास साझेदारले अनुदान उपलब्ध गराएपछि इलामका ५०० भन्दा बढी चिया उत्पादक किसानहरू प्रत्यक्ष लाभान्वित भएका छन्।`
  },
  {
    id: 'news_10',
    category: 'market',
    categoryNe: 'बजार',
    titleNe: 'नेपालबाट भारततर्फ ठूलो परिमाणमा अदुवा तथा अलैंची निर्यात',
    titleEn: 'Surge in Large Cardamom & Ginger Cross-Border Export Volumes',
    summaryNe: 'पूर्वी नाका काँकडभिट्टाबाट चालु महिनामा ५० करोड रुपैयाँभन्दा बढी मूल्यको ठूलो अलैंची र ताजा अदुवा निर्यात भएको भन्सार तथ्याङ्क।',
    summaryEn: 'Eastern border customs point records major surge in dry cardamom and fresh ginger shipments totaling over Rs 500 million.',
    date: '२०८१ भदौ २०',
    source: 'नेपाल अलैंची व्यवसायी महासंघ',
    readTimeMin: 2,
    contentNe: `मेचीनगर — नेपाली कालो सुन मानिने ठूलो अलैंचीको मूल्यमा यस वर्ष उल्लेख्य सुधार आएको छ।

प्रति मन (४० के.जी.) ९० हजार रुपैयाँसम्म मूल्य पुगेपछि पूर्वी पहाडका ताप्लेजुङ, संखुवासभा, पाँचथर र इलामका किसानहरू उत्साहित भएका छन्। भन्सार प्रयोगशालामा गुणस्तर प्रमाणीकरण सहज भएपछि निर्यातमा कुनै अवरोध नआएको व्यवसायीहरूले बताएका छन्।`
  }
];
