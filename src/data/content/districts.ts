import { DISTRICTS } from '@/data/districts';
import { LANDMARKS } from '@/data/landmarks';
import type { BilingualText } from '@/types';
import type { DistrictStory, RegionalVariant } from '@/types/content';

interface DistrictProfileData {
  regionalVariant: RegionalVariant;
  regionalTraditionLabel: BilingualText;
  officialWebsiteUrl: string;
  subtitle: BilingualText;
  summary: BilingualText;
  historicalContext: BilingualText;
  geographyAndNature: BilingualText;
  livingCulture: BilingualText;
  placesToDiscover: BilingualText;
  districtToday: BilingualText;
  localFlavours?: BilingualText;
  interactiveExperience?: BilingualText;
  timelineEventIds: string[];
  sourceIds: string[];
}

const DISTRICT_PROFILES: Record<string, DistrictProfileData> = {
  araria: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Seemanchal Region', hi: 'सीमांचल क्षेत्र' },
    officialWebsiteUrl: 'https://araria.nic.in/',
    subtitle: {
      en: 'Where the Northern Plains Meet the Himalayan Horizon',
      hi: 'जहाँ उत्तरी मैदान हिमालयी क्षितिज से मिलते हैं',
    },
    summary: {
      en: 'Nestled in northeastern Bihar, Araria is a land of fertile fields, meandering rivers, lively rural markets and cross-border connections. Its proximity to Nepal gives the district a distinctive cultural character, while the literary legacy of Phanishwar Nath Renu offers a window into the soul of rural Bihar.',
      hi: 'पूर्वोत्तर बिहार में बसा अररिया उपजाऊ खेतों, बलखाती नदियों, जीवंत ग्रामीण हाटों और सीमा-पार संबंधों की भूमि है। नेपाल से निकटता इसे विशिष्ट सांस्कृतिक पहचान देती है, जबकि फणीश्वर नाथ रेणु की साहित्यिक विरासत ग्रामीण बिहार की आत्मा को दर्शाती है।',
    },
    historicalContext: {
      en: 'Formerly part of Purnia district, Araria became a separate district in 1990. Its history reflects colonial administration, agricultural communities and local participation in the struggle against British rule.',
      hi: 'पूर्व में पूर्णिया ज़िले का भाग रहा अररिया वर्ष 1990 में पृथक ज़िला बना। इसका इतिहास औपनिवेशिक प्रशासन, कृषि समुदायों और ब्रिटिश शासन के विरुद्ध स्थानीय स्वाधीनता संग्राम की भागीदारी को दर्शाता है।',
    },
    geographyAndNature: {
      en: 'Wide agricultural plains and seasonal waterways define the landscape. Rice, maize and jute cultivation contribute to its rural economy.',
      hi: 'विस्तृत कृषि मैदान और मौसमी जलधाराएँ इसके भू-दृश्य को परिभाषित करती हैं। धान, मक्का और जूट की खेती इसकी ग्रामीण अर्थव्यवस्था में प्रमुख योगदान देती है।',
    },
    livingCulture: {
      en: "Hindi, Urdu, Maithili and other regional speech traditions reflect the diversity of local communities. The celebrated writer Phanishwar Nath Renu is closely associated with the district's rural literary identity.",
      hi: 'हिंदी, उर्दू, मैथिली और अन्य क्षेत्रीय बोलियाँ स्थानीय समुदायों की विविधता को दर्शाती हैं। सुप्रसिद्ध साहित्यकार फणीश्वर नाथ रेणु इस ज़िले की ग्रामीण साहित्यिक पहचान से गहराई से जुड़े हैं।',
    },
    placesToDiscover: {
      en: 'Forbesganj, Jogbani, Aurahi Hingna and the rural borderlands.',
      hi: 'फारबिसगंज, जोगबनी, औराही हिंगना और ग्रामीण सीमावर्ती क्षेत्र।',
    },
    districtToday: {
      en: 'Agriculture, local commerce and connections with Nepal shape its contemporary identity.',
      hi: 'कृषि, स्थानीय व्यापार और नेपाल के साथ संबंध इसकी समकालीन पहचान को आकार देते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  arwal: {
    regionalVariant: 'magadha-chronicle',
    regionalTraditionLabel: { en: 'Magadh Heritage Region', hi: 'मगध विरासत क्षेत्र' },
    officialWebsiteUrl: 'https://arwal.nic.in/',
    subtitle: {
      en: 'Quiet Landscapes Along the Son',
      hi: 'सोन नदी के किनारे शांत परिदृश्य',
    },
    summary: {
      en: 'Arwal reveals a quieter side of Bihar, where the broad banks of the Son River meet agricultural fields and rural settlements. Rooted in the Magadh region, its identity is shaped by farming, community traditions and the changing seasons.',
      hi: 'अरवल बिहार के एक शांत रूप को प्रकट करता है, जहाँ सोन नदी के विस्तृत तट कृषि क्षेत्रों और ग्रामीण बस्तियों से मिलते हैं। मगध अंचल में रची-बसी इसकी पहचान खेती, सामुदायिक परंपराओं और बदलते मौसमों से निर्मित होती है।',
    },
    historicalContext: {
      en: 'Arwal became an independent district in August 2001 after being separated from Jehanabad. Its wider historical setting belongs to the ancient cultural region of Magadh.',
      hi: 'जहानाबाद से अलग होकर अरवल अगस्त 2001 में स्वतंत्र ज़िला बना। इसका व्यापक ऐतिहासिक परिवेश प्राचीन मगध सांस्कृतिक क्षेत्र से जुड़ा है।',
    },
    geographyAndNature: {
      en: "The Son River influences the district's landscape and agricultural economy. Open plains, riverbanks and cultivated fields dominate its scenery.",
      hi: 'सोन नदी ज़िले के भू-दृश्य और कृषि अर्थव्यवस्था को प्रभावित करती है। खुले मैदान, नदी तट और उपजाऊ खेत इसके प्रमुख दृश्य हैं।',
    },
    livingCulture: {
      en: 'Magahi-speaking communities, village fairs, Chhath Puja and traditional agricultural practices form an important part of everyday life.',
      hi: 'मगही-भाषी समुदाय, ग्राम मेले, छठ पूजा और पारंपरिक कृषि प्रथाएँ यहाँ के दैनिक जीवन का महत्वपूर्ण हिस्सा हैं।',
    },
    placesToDiscover: {
      en: 'Son River banks, Arwal town, Kurtha and Karpi.',
      hi: 'सोन नदी तट, अरवल नगर, कुर्था और करपी।',
    },
    districtToday: {
      en: 'A predominantly agricultural district developing its local markets and administrative infrastructure.',
      hi: 'एक प्रमुखतः कृषि आधारित ज़िला, जो अपने स्थानीय बाज़ारों और प्रशासनिक ढाँचे का विकास कर रहा है।',
    },
    timelineEventIds: ['evt-bihar-38-districts'],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  aurangabad: {
    regionalVariant: 'magadha-chronicle',
    regionalTraditionLabel: { en: 'Magadh Heritage Region', hi: 'मगध विरासत क्षेत्र' },
    officialWebsiteUrl: 'https://aurangabad.bih.nic.in/',
    subtitle: {
      en: 'The Land of the Sacred Sun',
      hi: 'पवित्र सूर्य की भूमि',
    },
    summary: {
      en: "Aurangabad brings together the spiritual traditions of southern Bihar, historic temples and expansive agricultural landscapes. The district's celebrated Deo Sun Temple attracts devotees and reflects the enduring importance of solar worship.",
      hi: 'औरंगाबाद दक्षिणी बिहार की आध्यात्मिक परंपराओं, ऐतिहासिक मंदिरों और विस्तृत कृषि परिदृश्यों को एक साथ लाता है। यहाँ का प्रसिद्ध देव सूर्य मंदिर श्रद्धालुओं को आकर्षित करता है और सूर्य उपासना के महत्व को दर्शाता है।',
    },
    historicalContext: {
      en: 'The district has connections with the historical region of Magadh and later periods of Mughal and colonial administration.',
      hi: 'इस ज़िले का संबंध ऐतिहासिक मगध क्षेत्र तथा बाद के मुग़ल और औपनिवेशिक प्रशासन काल से रहा है।',
    },
    geographyAndNature: {
      en: 'Fertile plains, river systems and gently changing terrain characterize the region.',
      hi: 'उपजाऊ मैदान, नदी तंत्र और धीरे-धीरे बदलता भू-भाग इस क्षेत्र की विशेषता है।',
    },
    livingCulture: {
      en: 'Magahi traditions, village festivals and the celebrations of Chhath at Deo give Aurangabad a distinctive spiritual identity.',
      hi: 'मगही परंपराएँ, ग्राम उत्सव और देव में छठ पूजा का आयोजन औरंगाबाद को विशिष्ट आध्यात्मिक पहचान देते हैं।',
    },
    placesToDiscover: {
      en: 'Deo Sun Temple, Umga Temple and the Son River landscape near Barun.',
      hi: 'देव सूर्य मंदिर, उमगा मंदिर और बारुण के निकट सोन नदी का भू-दृश्य।',
    },
    districtToday: {
      en: 'Agriculture, regional commerce and religious tourism remain important to local life.',
      hi: 'कृषि, क्षेत्रीय व्यापार और धार्मिक पर्यटन स्थानीय जीवन के लिए महत्वपूर्ण बने हुए हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  banka: {
    regionalVariant: 'anga-scroll',
    regionalTraditionLabel: { en: 'Anga Cultural Region', hi: 'अंग सांस्कृतिक क्षेत्र' },
    officialWebsiteUrl: 'https://banka.nic.in/',
    subtitle: {
      en: 'Where Legends Rise from the Hills',
      hi: 'जहाँ पहाड़ियों से पौराणिक कथाएँ उभरती हैं',
    },
    summary: {
      en: 'Banka offers a landscape of hills, forests and sacred traditions. Mandar Hill rises prominently from the surrounding countryside, connecting the district with ancient religious narratives and the natural beauty of southern Bihar.',
      hi: 'बांका पहाड़ियों, वनों और पवित्र परंपराओं का परिदृश्य प्रस्तुत करता है। मंदार पर्वत आसपास के ग्रामीण अंचल से ऊँचा उठकर इस ज़िले को प्राचीन धार्मिक कथाओं और दक्षिणी बिहार की प्राकृतिक सुंदरता से जोड़ता है।',
    },
    historicalContext: {
      en: 'Mandar Hill is associated in Hindu tradition with the legendary churning of the ocean. The hill also holds significance within Jain religious traditions.',
      hi: 'मंदार पर्वत हिंदू परंपरा में पौराणिक समुद्र मंथन की कथा से जुड़ा है। यह पर्वत जैन धार्मिक परंपराओं में भी विशेष महत्व रखता है।',
    },
    geographyAndNature: {
      en: "Rocky hills, forests, reservoirs and agricultural valleys create a varied landscape unlike Bihar's extensive northern plains.",
      hi: 'चट्टानी पहाड़ियाँ, वन, जलाशय और कृषि घाटियाँ बिहार के विस्तृत उत्तरी मैदानों से भिन्न विविध भू-दृश्य का निर्माण करती हैं।',
    },
    livingCulture: {
      en: "Angika-speaking communities, rural traditions and the annual Bounsi Mela reflect the district's living cultural identity.",
      hi: 'अंगिका-भाषी समुदाय, ग्रामीण परंपराएँ और वार्षिक बौंसी मेला ज़िले की जीवित सांस्कृतिक पहचान को दर्शाते हैं।',
    },
    placesToDiscover: {
      en: 'Mandar Hill, Papharni Lake, Bounsi and Odhni Dam.',
      hi: 'मंदार पर्वत, पापहरणी सरोवर, बौंसी और ओढ़नी डैम।',
    },
    districtToday: {
      en: 'Agriculture, pilgrimage and nature-based tourism shape its regional identity.',
      hi: 'कृषि, तीर्थयात्रा और प्रकृति-आधारित पर्यटन इसकी क्षेत्रीय पहचान को आकार देते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-tourism-bihar', 'src-bihar-s3waas'],
  },
  begusarai: {
    regionalVariant: 'anga-scroll',
    regionalTraditionLabel: { en: 'Munger • Ganga Basin', hi: 'मुंगेर • गंगा अंचल' },
    officialWebsiteUrl: 'https://begusarai.nic.in/',
    subtitle: {
      en: 'Between Industry and the Wings of Nature',
      hi: 'उद्योग और प्रकृति के पंखों के बीच',
    },
    summary: {
      en: 'Begusarai is a district of contrasts, where industrial infrastructure exists alongside fertile agricultural land and internationally significant wetlands.',
      hi: 'बेगूसराय विरोधाभासों और सामंजस्य का ज़िला है, जहाँ औद्योगिक ढाँचे के साथ उपजाऊ कृषि भूमि और अंतरराष्ट्रीय महत्व की आर्द्रभूमि भी स्थित है।',
    },
    historicalContext: {
      en: 'The district is associated with the life and literary legacy of national poet Ramdhari Singh Dinkar, whose birthplace is Simaria.',
      hi: 'यह ज़िला राष्ट्रकवि रामधारी सिंह दिनकर के जीवन और साहित्यिक विरासत से जुड़ा है, जिनकी जन्मभूमि सिमरिया है।',
    },
    geographyAndNature: {
      en: "Kanwar Lake, also known as Kabartal, supports rich wetland biodiversity and attracts numerous bird species. The Ganga contributes to the region's agricultural landscape.",
      hi: 'कांवर झील, जिसे काबरताल भी कहा जाता है, समृद्ध आर्द्रभूमि जैव विविधता का समर्थन करती है और अनेक पक्षी प्रजातियों को आकर्षित करती है। गंगा इस क्षेत्र के कृषि परिदृश्य में योगदान देती है।',
    },
    livingCulture: {
      en: 'Regional literature, river festivals, rural traditions and religious gatherings at Simaria reflect its cultural character.',
      hi: 'क्षेत्रीय साहित्य, नदी उत्सव, ग्रामीण परंपराएँ और सिमरिया में धार्मिक समागम इसके सांस्कृतिक चरित्र को दर्शाते हैं।',
    },
    placesToDiscover: {
      en: 'Kanwar Lake, Jai Mangla Garh, Simaria Ghat and Naulakha Temple.',
      hi: 'कांवर झील, जय मंगला गढ़, सिमरिया घाट और नौलखा मंदिर।',
    },
    districtToday: {
      en: 'The Barauni industrial region, agriculture and transportation contribute to its economic importance.',
      hi: 'बरौनी औद्योगिक क्षेत्र, कृषि और परिवहन इसके आर्थिक महत्व में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  bhagalpur: {
    regionalVariant: 'anga-scroll',
    regionalTraditionLabel: { en: 'Anga • Silk City', hi: 'अंग • रेशम नगरी' },
    officialWebsiteUrl: 'https://bhagalpur.nic.in/',
    subtitle: {
      en: 'The Silk City of Ancient Anga',
      hi: 'प्राचीन अंग की रेशम नगरी',
    },
    summary: {
      en: 'Along the banks of the Ganga, Bhagalpur brings together centuries of craftsmanship, ancient educational heritage and river-based life. Its silk weaving tradition gives the district an identity recognized far beyond Bihar.',
      hi: 'गंगा के तट पर बसा भागलपुर सदियों की शिल्पकला, प्राचीन शैक्षणिक विरासत और नदी-आधारित जीवन को जोड़ता है। इसकी रेशम बुनाई परंपरा ज़िले को बिहार से बाहर भी विशेष पहचान दिलाती है।',
    },
    historicalContext: {
      en: 'Bhagalpur belongs to the historical region of Anga. The archaeological remains of Vikramshila preserve the memory of an important Buddhist centre of learning associated with the Pala period.',
      hi: 'भागलपुर प्राचीन अंग जनपद से जुड़ा है। विक्रमशिला के पुरातात्विक अवशेष पाल काल के एक प्रमुख बौद्ध शिक्षा केंद्र की स्मृति को सहेजे हुए हैं।',
    },
    geographyAndNature: {
      en: 'The Ganga shapes its landscape, agriculture and biodiversity. The Vikramshila Gangetic Dolphin Sanctuary protects important river habitats.',
      hi: 'गंगा इसके भू-दृश्य, कृषि और जैव विविधता को आकार देती है। विक्रमशिला गांगेय डॉल्फ़िन अभयारण्य महत्वपूर्ण नदी आवासों की रक्षा करता है।',
    },
    livingCulture: {
      en: "Tussar silk weaving, Angika language and Manjusha art are distinctive elements of Bhagalpur's cultural heritage.",
      hi: 'टसर रेशम बुनाई, अंगिका भाषा और मंजूषा चित्रकला भागलपुर की सांस्कृतिक विरासत के विशिष्ट तत्व हैं।',
    },
    placesToDiscover: {
      en: 'Vikramshila University ruins, Champanagar, Nathnagar, Budhanath Temple and the dolphin sanctuary.',
      hi: 'विक्रमशिला विश्वविद्यालय के भग्नावशेष, चंपानगर, नाथनगर, बूढ़ानाथ मंदिर और डॉल्फ़िन अभयारण्य।',
    },
    districtToday: {
      en: 'Silk production, education, commerce and river-based conservation remain important to its identity.',
      hi: 'रेशम उत्पादन, शिक्षा, वाणिज्य और नदी-आधारित संरक्षण इसकी पहचान के प्रमुख आधार बने हुए हैं।',
    },
    timelineEventIds: ['evt-vikramshila-pala'],
    sourceIds: ['src-asi-patna', 'src-tourism-bihar', 'src-bihar-foundation-arts'],
  },
  bhojpur: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Bhojpuri Heartland', hi: 'भोजपुरी अंचल' },
    officialWebsiteUrl: 'https://bhojpur.nic.in/',
    subtitle: {
      en: 'The Land of Courage and Resistance',
      hi: 'साहस और प्रतिरोध की भूमि',
    },
    summary: {
      en: 'Bhojpur is a district celebrated for its history of resistance, agricultural landscapes and vibrant Bhojpuri cultural traditions. Its heritage is inseparable from the memory of Veer Kunwar Singh.',
      hi: 'भोजपुर अपने प्रतिरोध के इतिहास, कृषि परिदृश्यों और जीवंत भोजपुरी सांस्कृतिक परंपराओं के लिए विख्यात ज़िला है। इसकी विरासत वीर कुँवर सिंह की स्मृति से अभिन्न रूप से जुड़ी है।',
    },
    historicalContext: {
      en: 'Jagdishpur was closely associated with Veer Kunwar Singh, one of the prominent leaders of the uprising of 1857 against British rule.',
      hi: 'जगदीशपुर 1857 के स्वाधीनता संग्राम के प्रमुख नायकों में से एक वीर कुँवर सिंह से गहराई से जुड़ा था।',
    },
    geographyAndNature: {
      en: "The Ganga and Son river systems contribute to the district's fertile plains and agricultural prosperity.",
      hi: 'गंगा और सोन नदी प्रणालियाँ ज़िले के उपजाऊ मैदानों और कृषि समृद्धि में योगदान करती हैं।',
    },
    livingCulture: {
      en: 'Bhojpuri language, folk songs, traditional theatre, wedding music and seasonal festivals remain central to local cultural life.',
      hi: 'भोजपुरी भाषा, लोकगीत, पारंपरिक रंगमंच, विवाह गीत और मौसमी त्योहार स्थानीय सांस्कृतिक जीवन के केंद्र में हैं।',
    },
    placesToDiscover: {
      en: 'Jagdishpur Fort, Aranya Devi Temple, Arrah and the Arrah–Chhapra Bridge.',
      hi: 'जगदीशपुर किला, आरण्य देवी मंदिर, आरा और आरा–छपरा सेतु।',
    },
    districtToday: {
      en: 'Agriculture, education, transportation and regional trade support its contemporary economy.',
      hi: 'कृषि, शिक्षा, परिवहन और क्षेत्रीय व्यापार इसकी समकालीन अर्थव्यवस्था को सुदृढ़ करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  buxar: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Bhojpuri • Ganga Corridor', hi: 'भोजपुरी • गंगा अंचल' },
    officialWebsiteUrl: 'https://buxar.nic.in/',
    subtitle: {
      en: 'Where History Changed the Course of India',
      hi: 'जहाँ इतिहास ने भारत की दिशा बदली',
    },
    summary: {
      en: 'Standing beside the Ganga, Buxar combines sacred riverfront traditions with an extraordinary place in Indian political history.',
      hi: 'गंगा के तट पर स्थित बक्सर पवित्र नदी-तट परंपराओं को भारतीय राजनीतिक इतिहास में अपने असाधारण स्थान के साथ जोड़ता है।',
    },
    historicalContext: {
      en: 'The Battle of Buxar in 1764 was a turning point in the expansion of British East India Company power in India. The district also features prominently in regional Ramayana traditions.',
      hi: '1764 का बक्सर का युद्ध भारत में ब्रिटिश ईस्ट इंडिया कंपनी की सत्ता के विस्तार में एक निर्णायक मोड़ था। यह ज़िला क्षेत्रीय रामायण परंपराओं में भी प्रमुख स्थान रखता है।',
    },
    geographyAndNature: {
      en: 'Fertile river plains, agricultural fields and Ganga ghats define its natural surroundings.',
      hi: 'उपजाऊ नदी मैदान, कृषि क्षेत्र और गंगा घाट इसके प्राकृतिक परिवेश को परिभाषित करते हैं।',
    },
    livingCulture: {
      en: "Bhojpuri traditions, religious gatherings and the Panchkoshi pilgrimage contribute to the district's spiritual and cultural identity.",
      hi: 'भोजपुरी परंपराएँ, धार्मिक समागम और पंचकोशी परिक्रमा ज़िले की आध्यात्मिक और सांस्कृतिक पहचान को समृद्ध करते हैं।',
    },
    placesToDiscover: {
      en: 'Ramrekha Ghat, Buxar Fort area, Chausa and the Panchkoshi pilgrimage circuit.',
      hi: 'रामरेखा घाट, बक्सर किला क्षेत्र, चौसा और पंचकोशी तीर्थ परिक्रमा पथ।',
    },
    districtToday: {
      en: 'Agriculture, pilgrimage and regional transportation connect its historical identity with contemporary life.',
      hi: 'कृषि, तीर्थयात्रा और क्षेत्रीय परिवहन इसकी ऐतिहासिक पहचान को समकालीन जीवन से जोड़ते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  darbhanga: {
    regionalVariant: 'mithila-folio',
    regionalTraditionLabel: { en: 'Mithila • Cultural Heart', hi: 'मिथिला • सांस्कृतिक केंद्र' },
    officialWebsiteUrl: 'https://darbhanga.nic.in/',
    subtitle: {
      en: 'The Royal Legacy of Mithila',
      hi: 'मिथिला की राजसी विरासत',
    },
    summary: {
      en: 'Darbhanga reflects the architectural grandeur, intellectual traditions and cultural richness of Mithila. Its palaces, temples, ponds and educational institutions tell stories of royal patronage and artistic achievement.',
      hi: 'दरभंगा मिथिला की स्थापत्य भव्यता, बौद्धिक परंपराओं और सांस्कृतिक समृद्धि को दर्शाता है। इसके महल, मंदिर, सरोवर और शैक्षणिक संस्थान राजसी संरक्षण और कलात्मक उपलब्धियों की कथा कहते हैं।',
    },
    historicalContext: {
      en: 'The district was a major centre of the Darbhanga Raj, whose patronage contributed to education, architecture, music and religious institutions.',
      hi: 'यह ज़िला दरभंगा राज का एक प्रमुख केंद्र था, जिसके संरक्षण ने शिक्षा, स्थापत्य, संगीत और धार्मिक संस्थानों को समृद्ध किया।',
    },
    geographyAndNature: {
      en: 'Agricultural plains, rivers and traditional ponds characterize the landscape of northern Bihar.',
      hi: 'कृषि मैदान, नदियाँ और पारंपरिक तालाब उत्तरी बिहार के इस भू-दृश्य की विशेषता हैं।',
    },
    livingCulture: {
      en: 'Maithili literature, classical music, Mithila painting, makhana-based cuisine and traditional ceremonies define its cultural character.',
      hi: 'मैथिली साहित्य, शास्त्रीय संगीत, मिथिला चित्रकला, मखाना-आधारित व्यंजन और पारंपरिक संस्कार इसके सांस्कृतिक चरित्र को परिभाषित करते हैं।',
    },
    placesToDiscover: {
      en: 'Raj Campus, Shyama Kali Temple, Manokamna Temple and Harahi Pond.',
      hi: 'राज परिसर, श्यामा काली मंदिर, मनोकामना मंदिर और हराही तालाब।',
    },
    districtToday: {
      en: 'Educational institutions, healthcare, commerce and air connectivity contribute to its contemporary importance.',
      hi: 'शैक्षणिक संस्थान, स्वास्थ्य सेवाएँ, व्यापार और हवाई संपर्क इसके समकालीन महत्व में योगदान करते हैं।',
    },
    interactiveExperience: {
      en: 'Explore the authentic Manokamna Temple photogrammetry and Gaussian Splatting captures already integrated into Aapan Bihar.',
      hi: 'आपन बिहार में एकीकृत वास्तविक मनोकामना मंदिर फ़ोटोग्रामेट्री और गॉसियन स्प्लैटिंग 3D अनुभव देखें।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-portal', 'src-bihar-s3waas'],
  },
  'east-champaran': {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Tirhut • Champaran Heritage', hi: 'तिरहुत • चंपारण विरासत' },
    officialWebsiteUrl: 'https://eastchamparan.nic.in/',
    subtitle: {
      en: 'Where a Movement for Freedom Took Root',
      hi: 'जहाँ स्वतंत्रता आंदोलन की जड़ें जमीं',
    },
    summary: {
      en: "East Champaran occupies a defining place in India's freedom movement. Its agricultural fields and historic settlements preserve the memory of the Champaran Satyagraha.",
      hi: 'पूर्वी चंपारण भारत के स्वाधीनता आंदोलन में निर्णायक स्थान रखता है। इसके कृषि क्षेत्र और ऐतिहासिक बस्तियाँ चंपारण सत्याग्रह की स्मृति को संजोए हुए हैं।',
    },
    historicalContext: {
      en: "In 1917, Mahatma Gandhi's Champaran Satyagraha addressed the exploitation of indigo cultivators and became a landmark in India's independence movement.",
      hi: '1917 में महात्मा गांधी का चंपारण सत्याग्रह नील किसानों के शोषण के विरुद्ध उठा और भारत के स्वतंत्रता संग्राम में एक मील का पत्थर बना।',
    },
    geographyAndNature: {
      en: 'Fertile plains, agricultural settlements and waterways shape the landscape near the Nepal border.',
      hi: 'उपजाऊ मैदान, कृषि बस्तियाँ और जलधाराएँ नेपाल सीमा के पास के भू-दृश्य को आकार देती हैं।',
    },
    livingCulture: {
      en: 'Bhojpuri traditions, rural fairs, Chhath Puja and local culinary practices remain important elements of everyday life.',
      hi: 'भोजपुरी परंपराएँ, ग्राम मेले, छठ पूजा और स्थानीय खान-पान दैनिक जीवन के महत्वपूर्ण अंग बने हुए हैं।',
    },
    placesToDiscover: {
      en: 'Gandhi Sangrahalaya, Kesaria Buddhist Stupa, Motijheel and Areraj Someshwar Nath Temple.',
      hi: 'गांधी संग्रहालय, केसरिया बौद्ध स्तूप, मोतीझील और अरेराज सोमेश्वर नाथ मंदिर।',
    },
    districtToday: {
      en: "Agriculture, border commerce and heritage tourism connect the district's historic past with the present.",
      hi: 'कृषि, सीमा व्यापार और विरासत पर्यटन ज़िले के ऐतिहासिक अतीत को वर्तमान से जोड़ते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  gaya: {
    regionalVariant: 'magadha-chronicle',
    regionalTraditionLabel: { en: 'Magadh • Enlightenment Heritage', hi: 'मगध • ज्ञानोदय विरासत' },
    officialWebsiteUrl: 'https://gaya.nic.in/',
    subtitle: {
      en: 'The Sacred Land of Enlightenment and Liberation',
      hi: 'ज्ञानोदय और मोक्ष की पावन भूमि',
    },
    summary: {
      en: 'Gaya Ji is a meeting place of faith, philosophy and ancient civilization. From the sacred Vishnupad Temple to the peaceful surroundings of Bodh Gaya, the district welcomes pilgrims from across India and around the world.',
      hi: 'गया जी आस्था, दर्शन और प्राचीन सभ्यता का संगम स्थल है। पावन विष्णुपद मंदिर से लेकर बोधगया के शांत परिवेश तक, यह ज़िला देश-विदेश के तीर्थयात्रियों का स्वागत करता है।',
    },
    historicalContext: {
      en: 'According to Buddhist tradition, Siddhartha Gautama attained enlightenment beneath the Bodhi Tree at Bodh Gaya. The Mahabodhi Temple Complex is recognized as a UNESCO World Heritage Site.',
      hi: 'बौद्ध परंपरा के अनुसार सिद्धार्थ गौतम ने बोधगया में बोधि वृक्ष के नीचे ज्ञान प्राप्त किया। महाबोधि मंदिर परिसर यूनेस्को विश्व विरासत स्थल के रूप में मान्यता प्राप्त है।',
    },
    geographyAndNature: {
      en: "Rocky hills, the Falgu River and southern Bihar's agricultural plains provide a distinctive geographical setting.",
      hi: 'चट्टानी पहाड़ियाँ, फल्गु नदी और दक्षिणी बिहार के कृषि मैदान इस ज़िले को विशिष्ट भौगोलिक परिवेश प्रदान करते हैं।',
    },
    livingCulture: {
      en: 'Pind Daan rituals, Pitru Paksha gatherings, Buddhist celebrations, traditional stone carving and Magahi cultural practices enrich the district.',
      hi: 'पिंडदान अनुष्ठान, पितृपक्ष समागम, बौद्ध उत्सव, पारंपरिक प्रस्तर शिल्प और मगही सांस्कृतिक परंपराएँ ज़िले को समृद्ध बनाती हैं।',
    },
    localFlavours: {
      en: 'Tilkut, anarsa and lai.',
      hi: 'तिलकुट, अनरसा और लाई।',
    },
    placesToDiscover: {
      en: 'Mahabodhi Temple, Vishnupad Temple, Mangla Gauri Temple, Dungeshwari Hills and the Great Buddha Statue.',
      hi: 'महाबोधि मंदिर, विष्णुपद मंदिर, मंगला गौरी मंदिर, डुंगेश्वरी पहाड़ियाँ और ग्रेट बुद्धा स्टैच्यू।',
    },
    districtToday: {
      en: 'An internationally recognized pilgrimage destination with educational institutions, hospitality services and tourism infrastructure.',
      hi: 'शैक्षणिक संस्थानों, आतिथ्य सेवाओं और पर्यटन ढाँचे से युक्त एक अंतरराष्ट्रीय स्तर पर मान्यता प्राप्त तीर्थ स्थल।',
    },
    timelineEventIds: ['evt-ashoka-bodhgaya-barabar'],
    sourceIds: ['src-unesco-bodhgaya', 'src-tourism-bihar', 'src-bihar-s3waas'],
  },
  gopalganj: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Saran • Gandak Plains', hi: 'सारण • गंडक मैदान' },
    officialWebsiteUrl: 'https://gopalganj.nic.in/',
    subtitle: {
      en: 'The Sacred Traditions of the Gandak Plains',
      hi: 'गंडक मैदानों की पावन परंपराएँ',
    },
    summary: {
      en: 'Gopalganj is a district of fertile countryside, devotional traditions and vibrant Bhojpuri communities. Its temples and rural landscapes offer a glimpse into the everyday cultural life of northwestern Bihar.',
      hi: 'गोपालगंज उपजाऊ ग्रामीण अंचल, भक्ति परंपराओं और जीवंत भोजपुरी समुदायों का ज़िला है। इसके मंदिर और ग्रामीण परिदृश्य उत्तर-पश्चिमी बिहार के दैनिक सांस्कृतिक जीवन की झलक प्रस्तुत करते हैं।',
    },
    historicalContext: {
      en: 'Historically connected with the greater Saran region, Gopalganj carries forward the agricultural and cultural traditions of northern Bihar.',
      hi: 'ऐतिहासिक रूप से वृहत्तर सारण क्षेत्र से जुड़ा गोपालगंज उत्तरी बिहार की कृषि और सांस्कृतिक परंपराओं को आगे बढ़ाता है।',
    },
    geographyAndNature: {
      en: 'The Gandak River system influences its fertile plains, agricultural settlements and seasonal flood patterns.',
      hi: 'गंडक नदी प्रणाली इसके उपजाऊ मैदानों, कृषि बस्तियों और मौसमी बाढ़ चक्र को प्रभावित करती है।',
    },
    livingCulture: {
      en: 'Bhojpuri folk music, village fairs, religious celebrations and devotional traditions remain deeply rooted in local communities.',
      hi: 'भोजपुरी लोक संगीत, ग्राम मेले, धार्मिक उत्सव और भक्ति परंपराएँ स्थानीय समुदायों में गहराई से रची-बसी हैं।',
    },
    placesToDiscover: {
      en: 'Thawe Durga Temple, Dighwa Dubauli and the Gandak riverbanks.',
      hi: 'थावे दुर्गा मंदिर, दिघवा दुबौली और गंडक नदी तट।',
    },
    districtToday: {
      en: "Agriculture, regional markets and small businesses form important parts of the district's economy.",
      hi: 'कृषि, क्षेत्रीय बाज़ार और लघु व्यवसाय ज़िले की अर्थव्यवस्था के महत्वपूर्ण अंग हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  jamui: {
    regionalVariant: 'anga-scroll',
    regionalTraditionLabel: { en: 'Munger • Jain Heritage', hi: 'मुंगेर • जैन विरासत' },
    officialWebsiteUrl: 'https://jamui.nic.in/',
    subtitle: {
      en: 'Forested Hills and Sacred Footsteps',
      hi: 'वनाच्छादित पहाड़ियाँ और पावन पदचिह्न',
    },
    summary: {
      en: "Jamui reveals Bihar's rugged natural beauty through forested hills, rocky landscapes and religious destinations. It offers a quieter journey into the spiritual and ecological heritage of southeastern Bihar.",
      hi: 'जमुई वनाच्छादित पहाड़ियों, चट्टानी भू-दृश्यों और धार्मिक स्थलों के माध्यम से बिहार की प्राकृतिक सुंदरता को प्रकट करता है। यह दक्षिण-पूर्वी बिहार की आध्यात्मिक और पारिस्थितिक विरासत की शांत यात्रा कराता है।',
    },
    historicalContext: {
      en: 'Jamui is associated with important Jain religious traditions. Kshatriyakund and Lachhuar are revered by devotees through traditions connected with Lord Mahavira.',
      hi: 'जमुई प्रमुख जैन धार्मिक परंपराओं से जुड़ा है। भगवान महावीर से जुड़ी परंपराओं के कारण क्षत्रियकुंड और लछुआड़ श्रद्धालुओं द्वारा पूजित हैं।',
    },
    geographyAndNature: {
      en: 'Forest-covered hills, the Kiul River system, reservoirs and agricultural valleys distinguish Jamui from the northern plains.',
      hi: 'वनाच्छादित पहाड़ियाँ, किऊल नदी प्रणाली, जलाशय और कृषि घाटियाँ जमुई को उत्तरी मैदानों से अलग पहचान देती हैं।',
    },
    livingCulture: {
      en: 'Jain pilgrimage, village festivals, regional folk traditions and forest-dependent livelihoods contribute to its cultural diversity.',
      hi: 'जैन तीर्थयात्रा, ग्राम उत्सव, क्षेत्रीय लोक परंपराएँ और वन-आधारित आजीविका इसकी सांस्कृतिक विविधता में योगदान करते हैं।',
    },
    placesToDiscover: {
      en: 'Lachhuar Jain Temple, Kshatriyakund, Giddhaur, Nagi and Nakti bird sanctuaries.',
      hi: 'लछुआड़ जैन मंदिर, क्षत्रियकुंड, गिद्धौर, नागी और नकटी पक्षी अभयारण्य।',
    },
    districtToday: {
      en: 'Agriculture, ecological conservation and religious tourism are important elements of its developing identity.',
      hi: 'कृषि, पारिस्थितिक संरक्षण और धार्मिक पर्यटन इसकी विकासशील पहचान के महत्वपूर्ण तत्व हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  jehanabad: {
    regionalVariant: 'magadha-chronicle',
    regionalTraditionLabel: { en: 'Magadh • Mauryan Heritage', hi: 'मगध • मौर्यकालीन विरासत' },
    officialWebsiteUrl: 'https://jehanabad.nic.in/',
    subtitle: {
      en: 'Echoes of the Mauryan Age',
      hi: 'मौर्य युग की गूँज',
    },
    summary: {
      en: "Jehanabad preserves one of Bihar's most remarkable archaeological landscapes. Its ancient rock-cut caves stand as evidence of extraordinary craftsmanship and the intellectual traditions of ancient India.",
      hi: 'जहानाबाद बिहार के सबसे उल्लेखनीय पुरातात्विक परिदृश्यों में से एक को संजोए हुए है। इसकी प्राचीन शैलकृत गुफाएँ असाधारण शिल्पकला और प्राचीन भारतीय बौद्धिक परंपराओं का प्रमाण हैं।',
    },
    historicalContext: {
      en: 'The Barabar Caves date to the Mauryan period. Inscriptions associated with Emperor Ashoka record the dedication of caves to the Ajivika religious community.',
      hi: 'बराबर गुफाएँ मौर्य काल की हैं। सम्राट अशोक से जुड़े अभिलेख आजीवक धार्मिक समुदाय को गुफाएँ समर्पित किए जाने का उल्लेख करते हैं।',
    },
    geographyAndNature: {
      en: 'Agricultural plains are interrupted by the distinctive granite hills of Barabar, creating a striking natural and historical landscape.',
      hi: 'कृषि मैदानों के बीच उभरी बराबर की विशिष्ट ग्रेनाइट पहाड़ियाँ एक प्रभावशाली प्राकृतिक और ऐतिहासिक भू-दृश्य बनाती हैं।',
    },
    livingCulture: {
      en: 'Magahi traditions, religious gatherings, village fairs and regional agricultural customs shape everyday life.',
      hi: 'मगही परंपराएँ, धार्मिक समागम, ग्राम मेले और क्षेत्रीय कृषि रीति-रिवाज दैनिक जीवन को आकार देते हैं।',
    },
    placesToDiscover: {
      en: 'Barabar Caves, Lomas Rishi Cave, Siddheshwar Nath Temple and Makhdumpur.',
      hi: 'बराबर गुफाएँ, लोमस ऋषि गुफा, सिद्धेश्वर नाथ मंदिर और मखदुमपुर।',
    },
    districtToday: {
      en: "Agriculture and growing heritage awareness connect Jehanabad's contemporary communities with its ancient past.",
      hi: 'कृषि और बढ़ती विरासत जागरूकता जहानाबाद के समकालीन समुदायों को इसके प्राचीन अतीत से जोड़ती है।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  kaimur: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Patna • Kaimur Plateau', hi: 'पटना • कैमूर पठार' },
    officialWebsiteUrl: 'https://kaimur.nic.in/',
    subtitle: {
      en: "Bihar's Hidden Wilderness",
      hi: 'बिहार का अनछुआ वन्य सौंदर्य',
    },
    summary: {
      en: 'Kaimur presents a dramatic landscape of plateaus, forests, waterfalls and ancient sacred sites. It is a meeting point of natural beauty and architectural heritage.',
      hi: 'कैमूर पठारों, वनों, जलप्रपातों और प्राचीन पावन स्थलों का भव्य परिदृश्य प्रस्तुत करता है। यह प्राकृतिक सौंदर्य और स्थापत्य विरासत का संगम है।',
    },
    historicalContext: {
      en: "The historic Mundeshwari Temple reflects the district's long-standing religious and architectural heritage.",
      hi: 'ऐतिहासिक मुंडेश्वरी मंदिर ज़िले की दीर्घकालीन धार्मिक और स्थापत्य विरासत को प्रतिबिंबित करता है।',
    },
    geographyAndNature: {
      en: "The Kaimur hill range, forest ecosystems and agricultural plains offer some of Bihar's most varied scenery.",
      hi: 'कैमूर पर्वत श्रृंखला, वन पारिस्थितिकी तंत्र और कृषि मैदान बिहार के सर्वाधिक विविध भू-दृश्यों में से कुछ प्रस्तुत करते हैं।',
    },
    livingCulture: {
      en: "Bhojpuri-speaking communities, devotional traditions and rural festivals connect the district's natural environment with its cultural life.",
      hi: 'भोजपुरी-भाषी समुदाय, भक्ति परंपराएँ और ग्रामीण उत्सव ज़िले के प्राकृतिक पर्यावरण को इसके सांस्कृतिक जीवन से जोड़ते हैं।',
    },
    placesToDiscover: {
      en: 'Mundeshwari Temple, Kaimur Wildlife Sanctuary, Karkatgarh Waterfall and Telhar Waterfall.',
      hi: 'मुंडेश्वरी मंदिर, कैमूर वन्यजीव अभयारण्य, करकटगढ़ जलप्रपात और तेलहर कुंड।',
    },
    districtToday: {
      en: 'Agriculture, wildlife conservation, pilgrimage and nature-based tourism contribute to its identity.',
      hi: 'कृषि, वन्यजीव संरक्षण, तीर्थयात्रा और प्रकृति-आधारित पर्यटन इसकी पहचान में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  katihar: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Seemanchal Region', hi: 'सीमांचल क्षेत्र' },
    officialWebsiteUrl: 'https://katihar.nic.in/',
    subtitle: {
      en: 'Where Rivers, Railways and Communities Meet',
      hi: 'जहाँ नदियाँ, रेलमार्ग और समुदाय मिलते हैं',
    },
    summary: {
      en: 'Katihar is a district of broad river landscapes, agricultural settlements and important railway connections. Its cultural diversity reflects its position within northeastern Bihar.',
      hi: 'कटिहार विस्तृत नदी परिदृश्यों, कृषि बस्तियों और महत्वपूर्ण रेल संपर्कों का ज़िला है। इसकी सांस्कृतिक विविधता पूर्वोत्तर बिहार में इसकी भौगोलिक स्थिति को दर्शाती है।',
    },
    historicalContext: {
      en: 'Katihar developed as a significant railway and trading centre, connecting the Seemanchal region with eastern and northeastern India.',
      hi: 'कटिहार एक प्रमुख रेल और व्यापार केंद्र के रूप में विकसित हुआ, जो सीमांचल क्षेत्र को पूर्वी और पूर्वोत्तर भारत से जोड़ता है।',
    },
    geographyAndNature: {
      en: 'River systems, fertile floodplains and wetlands define much of its landscape. Gogabil Lake provides habitat for numerous bird species.',
      hi: 'नदी तंत्र, उपजाऊ बाढ़ के मैदान और आर्द्रभूमियाँ इसके अधिकांश भू-दृश्य को परिभाषित करती हैं। गोगाबिल झील अनेक पक्षी प्रजातियों को आवास प्रदान करती है।',
    },
    livingCulture: {
      en: 'Hindi, Urdu, Bengali and regional linguistic traditions contribute to its diverse cultural environment.',
      hi: 'हिंदी, उर्दू, बांग्ला और क्षेत्रीय भाषाई परंपराएँ इसके विविध सांस्कृतिक परिवेश को समृद्ध करती हैं।',
    },
    placesToDiscover: {
      en: 'Gogabil Lake, Manihari Ganga Ghat, Katihar Junction and the Mahananda river landscape.',
      hi: 'गोगाबिल झील, मनिहारी गंगा घाट, कटिहार जंक्शन और महानंदा नदी परिदृश्य।',
    },
    districtToday: {
      en: 'Railway transportation, agriculture, regional trade and wetland conservation remain central to its identity.',
      hi: 'रेल परिवहन, कृषि, क्षेत्रीय व्यापार और आर्द्रभूमि संरक्षण इसकी पहचान के केंद्र में बने हुए हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  khagaria: {
    regionalVariant: 'anga-scroll',
    regionalTraditionLabel: { en: 'Munger • River Basin', hi: 'मुंगेर • नदी अंचल' },
    officialWebsiteUrl: 'https://khagaria.nic.in/',
    subtitle: {
      en: 'The Land Shaped by Rivers',
      hi: 'नदियों से आकार लेती भूमि',
    },
    summary: {
      en: "Khagaria is a district where water shapes the landscape, livelihoods and seasonal rhythms. Its fertile floodplains reveal the close relationship between Bihar's rural communities and its river systems.",
      hi: 'खगड़िया ऐसा ज़िला है जहाँ जलधाराएँ भू-दृश्य, आजीविका और मौसमी लय को आकार देती हैं। इसके उपजाऊ मैदान बिहार के ग्रामीण समुदायों और नदी तंत्र के घनिष्ठ संबंध को दर्शाते हैं।',
    },
    historicalContext: {
      en: 'Historically connected with the larger Munger region, Khagaria developed through agricultural settlements, river-based livelihoods and local trade.',
      hi: 'ऐतिहासिक रूप से वृहत्तर मुंगेर क्षेत्र से जुड़ा खगड़िया कृषि बस्तियों, नदी-आधारित आजीविका और स्थानीय व्यापार के माध्यम से विकसित हुआ।',
    },
    geographyAndNature: {
      en: 'The Ganga, Kosi, Bagmati and other waterways influence its landscape. Flooding and fertile alluvial deposits are important features of the region.',
      hi: 'गंगा, कोसी, बागमती और अन्य जलधाराएँ इसके भू-दृश्य को प्रभावित करती हैं। बाढ़ और उपजाऊ जलोढ़ मिट्टी इस क्षेत्र की प्रमुख विशेषताएँ हैं।',
    },
    livingCulture: {
      en: 'Regional folk traditions, agricultural celebrations, Chhath Puja and devotion at Katyayani Temple reflect local cultural life.',
      hi: 'क्षेत्रीय लोक परंपराएँ, कृषि उत्सव, छठ पूजा और कात्यायनी मंदिर के प्रति आस्था स्थानीय सांस्कृतिक जीवन को दर्शाती हैं।',
    },
    placesToDiscover: {
      en: 'Katyayani Temple, Aguwani Ghat and the Kosi floodplain landscapes.',
      hi: 'कात्यायनी मंदिर, अगुवानी घाट और कोसी बाढ़-मैदान परिदृश्य।',
    },
    districtToday: {
      en: 'Agriculture, dairy farming, commerce and transportation connect its river-based communities.',
      hi: 'कृषि, दुग्ध उत्पादन, व्यापार और परिवहन इसके नदी-आधारित समुदायों को जोड़ते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  kishanganj: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Seemanchal • Tea Gardens', hi: 'सीमांचल • चाय बागान' },
    officialWebsiteUrl: 'https://kishanganj.nic.in/',
    subtitle: {
      en: 'The Green Gateway of Bihar',
      hi: 'बिहार का हरित प्रवेश द्वार',
    },
    summary: {
      en: 'Kishanganj stands apart with its lush tea gardens, abundant rainfall and culturally diverse communities. Located near Nepal and West Bengal, it reveals a landscape rarely associated with Bihar.',
      hi: 'किशनगंज अपने हरे-भरे चाय बागानों, प्रचुर वर्षा और सांस्कृतिक रूप से विविध समुदायों के साथ विशिष्ट पहचान रखता है। नेपाल और पश्चिम बंगाल के निकट स्थित यह ज़िला बिहार के एक अनूठे रूप को प्रकट करता है।',
    },
    historicalContext: {
      en: "The district's history reflects regional estates, trading routes and cultural connections across northeastern India.",
      hi: 'ज़िले का इतिहास पूर्वोत्तर भारत की क्षेत्रीय रियासतों, व्यापार मार्गों और सांस्कृतिक संपर्कों को प्रतिबिंबित करता है।',
    },
    geographyAndNature: {
      en: 'Green agricultural landscapes, tea plantations and waterways such as the Mahananda and Kankai characterize the district.',
      hi: 'हरित कृषि भू-दृश्य, चाय बागान तथा महानंदा और कनकाई जैसी नदियाँ इस ज़िले की पहचान हैं।',
    },
    livingCulture: {
      en: 'Urdu, Hindi, Bengali and Surjapuri linguistic traditions contribute to its multicultural identity.',
      hi: 'उर्दू, हिंदी, बांग्ला और सुरजापुरी भाषाई परंपराएँ इसकी बहुसांस्कृतिक पहचान को समृद्ध करती हैं।',
    },
    placesToDiscover: {
      en: 'Tea gardens of Pothia and Thakurganj, Kishanganj town and the Mahananda river landscape.',
      hi: 'पोठिया और ठाकुरगंज के चाय बागान, किशनगंज नगर और महानंदा नदी परिदृश्य।',
    },
    districtToday: {
      en: 'Tea cultivation, agriculture, trade and cross-regional connectivity distinguish Kishanganj within Bihar.',
      hi: 'चाय की खेती, कृषि, व्यापार और अंतर-क्षेत्रीय संपर्क किशनगंज को बिहार में विशिष्ट बनाते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  lakhisarai: {
    regionalVariant: 'anga-scroll',
    regionalTraditionLabel: { en: 'Munger • Ancient Krimila', hi: 'मुंगेर • प्राचीन क्रिमिला' },
    officialWebsiteUrl: 'https://lakhisarai.nic.in/',
    subtitle: {
      en: 'Ancient Stones and Sacred Hills',
      hi: 'प्राचीन पाषाण और पावन पहाड़ियाँ',
    },
    summary: {
      en: "Lakhisarai combines archaeological remains, sacred temples and scenic hills, offering a journey into a lesser-known chapter of Bihar's heritage.",
      hi: 'लखीसराय पुरातात्विक अवशेषों, पावन मंदिरों और रमणीय पहाड़ियों का संगम है, जो बिहार की विरासत के एक कम-ज्ञात अध्याय की यात्रा कराता है।',
    },
    historicalContext: {
      en: 'The ancient Krimila region and archaeological discoveries around the district point to a significant historical landscape connected with religious and cultural activity.',
      hi: 'प्राचीन क्रिमिला क्षेत्र और ज़िले के आसपास की पुरातात्विक खोजें धार्मिक व सांस्कृतिक गतिविधि से जुड़े महत्वपूर्ण ऐतिहासिक परिदृश्य की ओर संकेत करती हैं।',
    },
    geographyAndNature: {
      en: 'The Kiul River, agricultural plains and the hills around the district create a varied geographical setting.',
      hi: 'किऊल नदी, कृषि मैदान और ज़िले के आसपास की पहाड़ियाँ एक विविध भौगोलिक परिवेश रचती हैं।',
    },
    livingCulture: {
      en: 'Shiva worship, traditional pilgrimage, regional folk customs and village celebrations remain important to its identity.',
      hi: 'शिव उपासना, पारंपरिक तीर्थयात्रा, क्षेत्रीय लोक रीति-रिवाज और ग्राम उत्सव इसकी पहचान के महत्वपूर्ण अंग बने हुए हैं।',
    },
    placesToDiscover: {
      en: 'Ashok Dham, Lal Pahari archaeological site, Shringi Rishi Hills and Barahiya.',
      hi: 'अशोक धाम, लाल पहाड़ी पुरातात्विक स्थल, श्रृंगी ऋषि पहाड़ियाँ और बड़हिया।',
    },
    districtToday: {
      en: "Agriculture, railway connectivity, commerce and archaeological heritage contribute to the district's importance.",
      hi: 'कृषि, रेल संपर्क, वाणिज्य और पुरातात्विक विरासत ज़िले के महत्व में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-tourism-bihar'],
  },
  madhepura: {
    regionalVariant: 'mithila-folio',
    regionalTraditionLabel: { en: 'Kosi • Mithila Plains', hi: 'कोसी • मिथिला मैदान' },
    officialWebsiteUrl: 'https://madhepura.nic.in/',
    subtitle: {
      en: 'Faith and Life Across the Kosi Plains',
      hi: 'कोसी के मैदानों में आस्था और जीवन',
    },
    summary: {
      en: 'Madhepura is a district shaped by the fertile plains of the Kosi region, traditional farming communities and sacred places that preserve centuries of devotion.',
      hi: 'मधेपुरा कोसी अंचल के उपजाऊ मैदानों, पारंपरिक कृषक समुदायों और सदियों की भक्ति को संजोए पवित्र स्थलों से आकार लेने वाला ज़िला है।',
    },
    historicalContext: {
      en: 'Madhepura shares the wider historical and cultural heritage of Mithila and the Kosi region. Singheshwar Asthan is an important centre of regional religious tradition.',
      hi: 'मधेपुरा मिथिला और कोसी अंचल की व्यापक ऐतिहासिक व सांस्कृतिक विरासत का सहभागी है। सिंहेश्वर स्थान क्षेत्रीय धार्मिक परंपरा का प्रमुख केंद्र है।',
    },
    geographyAndNature: {
      en: 'Alluvial plains, seasonal waterways and extensive agricultural fields reflect the influence of the Kosi river system.',
      hi: 'जलोढ़ मैदान, मौसमी जलधाराएँ और विस्तृत कृषि क्षेत्र कोसी नदी तंत्र के प्रभाव को दर्शाते हैं।',
    },
    livingCulture: {
      en: 'Maithili traditions, devotional gatherings, rural festivals and agricultural customs connect generations.',
      hi: 'मैथिली परंपराएँ, भक्ति समागम, ग्रामीण उत्सव और कृषि रीति-रिवाज पीढ़ियों को आपस में जोड़ते हैं।',
    },
    placesToDiscover: {
      en: 'Singheshwar Temple, Madhepura town and surrounding Kosi countryside.',
      hi: 'सिंहेश्वर मंदिर, मधेपुरा नगर और आसपास का कोसी ग्रामीण अंचल।',
    },
    districtToday: {
      en: 'Agriculture, education and the electric locomotive manufacturing facility contribute to its evolving identity.',
      hi: 'कृषि, शिक्षा और विद्युत लोकोमोटिव निर्माण संयंत्र इसकी विकसित होती पहचान में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  madhubani: {
    regionalVariant: 'mithila-folio',
    regionalTraditionLabel: { en: 'Mithila Art Heartland', hi: 'मिथिला कला केंद्र' },
    officialWebsiteUrl: 'https://madhubani.nic.in/',
    subtitle: {
      en: 'Where Every Wall Tells a Story',
      hi: 'जहाँ हर दीवार एक कथा कहती है',
    },
    summary: {
      en: "Madhubani is a living canvas of Bihar's artistic heritage. From painted village walls to intricate handmade artworks, the district carries forward a visual tradition celebrated across the world.",
      hi: 'मधुबनी बिहार की कलात्मक विरासत का जीवंत कैनवास है। चित्रित ग्रामीण दीवारों से लेकर सूक्ष्म हस्तनिर्मित कलाकृतियों तक, यह ज़िला विश्व-प्रसिद्ध दृश्य परंपरा को आगे बढ़ाता है।',
    },
    historicalContext: {
      en: 'Rooted in the historical region of Mithila, Madhubani has long been associated with scholarship, religious traditions and artistic expression.',
      hi: 'ऐतिहासिक मिथिला अंचल में रचा-बसा मधुबनी दीर्घकाल से विद्वत्ता, धार्मिक परंपराओं और कलात्मक अभिव्यक्ति से जुड़ा रहा है।',
    },
    geographyAndNature: {
      en: 'Fertile plains, traditional ponds, bamboo groves and agricultural settlements define its rural scenery.',
      hi: 'उपजाऊ मैदान, पारंपरिक पोखर, बाँस के झुरमुट और कृषि बस्तियाँ इसके ग्रामीण परिदृश्य को परिभाषित करती हैं।',
    },
    livingCulture: {
      en: 'Madhubani painting, Sikki grass craft, Maithili literature, Kohbar wall paintings and traditional marriage ceremonies represent its distinctive cultural identity.',
      hi: 'मधुबनी चित्रकला, सिक्की घास शिल्प, मैथिली साहित्य, कोहबर भित्तिचित्र और पारंपरिक वैवाहिक संस्कार इसकी विशिष्ट सांस्कृतिक पहचान हैं।',
    },
    localFlavours: {
      en: 'Makhana, dahi-chura, tarua and traditional Mithila sweets.',
      hi: 'मखाना, दही-चूड़ा, तरुआ और पारंपरिक मिथिला मिठाइयाँ।',
    },
    placesToDiscover: {
      en: 'Saurath, Rajnagar Palace ruins, Kapileshwar Sthan, Ranti and Jitwarpur art villages.',
      hi: 'सौराठ, राजनगर राजमहल के भग्नावशेष, कपिलेश्वर स्थान, रांटी और जितवारपुर कला ग्राम।',
    },
    districtToday: {
      en: "Traditional artists continue to preserve and reinterpret Mithila's artistic heritage through contemporary mediums.",
      hi: 'पारंपरिक कलाकार समकालीन माध्यमों से मिथिला की कलात्मक विरासत को संरक्षित और पुनर्व्याख्यायित कर रहे हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-foundation-arts', 'src-tourism-bihar', 'src-bihar-s3waas'],
  },
  munger: {
    regionalVariant: 'anga-scroll',
    regionalTraditionLabel: { en: 'Munger • Ganga Fortress', hi: 'मुंगेर • गंगा दुर्ग' },
    officialWebsiteUrl: 'https://munger.nic.in/',
    subtitle: {
      en: 'The Timeless Fortress on the Ganga',
      hi: 'गंगा तट पर स्थित कालजयी दुर्ग',
    },
    summary: {
      en: 'Munger is a city of historic fortifications, spiritual traditions and scenic river landscapes. Its identity stretches from centuries of political history to internationally recognized yogic education.',
      hi: 'मुंगेर ऐतिहासिक दुर्गों, आध्यात्मिक परंपराओं और रमणीय नदी परिदृश्यों का नगर है। इसकी पहचान सदियों के राजनीतिक इतिहास से लेकर अंतरराष्ट्रीय स्तर पर प्रसिद्ध योग शिक्षा तक फैली है।',
    },
    historicalContext: {
      en: 'Munger Fort has witnessed several periods of regional and imperial rule. The city became an important political and military centre during the rule of Mir Qasim in the eighteenth century.',
      hi: 'मुंगेर किला क्षेत्रीय और शाही शासन के कई दौर का साक्षी रहा है। अठारहवीं शताब्दी में मीर कासिम के शासनकाल में यह एक प्रमुख राजनीतिक और सैन्य केंद्र बना।',
    },
    geographyAndNature: {
      en: 'The Ganga flows beside the city, while forested hills and natural hot springs enrich the southern parts of the district.',
      hi: 'नगर के पार्श्व में गंगा प्रवाहित होती है, जबकि वनाच्छादित पहाड़ियाँ और प्राकृतिक गरम जलस्रोत ज़िले के दक्षिणी भाग को समृद्ध करते हैं।',
    },
    livingCulture: {
      en: "Yogic traditions, Angika cultural influences, religious gatherings, metalworking and railway heritage contribute to Munger's distinctive identity.",
      hi: 'योग परंपराएँ, अंगिका सांस्कृतिक प्रभाव, धार्मिक समागम, धातु शिल्प और रेलवे विरासत मुंगेर की विशिष्ट पहचान में योगदान करते हैं।',
    },
    placesToDiscover: {
      en: 'Munger Fort, Bihar School of Yoga, Chandika Sthan, Kashtaharni Ghat, Sita Kund, Bhimbandh Wildlife Sanctuary, Jamalpur Railway Workshop and Kharagpur Lake.',
      hi: 'मुंगेर किला, बिहार योग विद्यालय, चंडिका स्थान, कष्टहरणी घाट, सीताकुंड, भीमबांध वन्यजीव अभयारण्य, जमालपुर रेलवे कारखाना और खड़गपुर झील।',
    },
    districtToday: {
      en: 'Munger connects its historic identity with education, yoga, engineering, railway infrastructure and regional commerce.',
      hi: 'मुंगेर अपनी ऐतिहासिक पहचान को शिक्षा, योग, अभियांत्रिकी, रेलवे ढाँचे और क्षेत्रीय व्यापार से जोड़ता है।',
    },
    timelineEventIds: [],
    sourceIds: ['src-tourism-bihar', 'src-bihar-s3waas'],
  },
  muzaffarpur: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Tirhut Heritage Region', hi: 'तिरहुत विरासत क्षेत्र' },
    officialWebsiteUrl: 'https://muzaffarpur.nic.in/',
    subtitle: {
      en: 'The Sweet Heart of North Bihar',
      hi: 'उत्तर बिहार का मधुर हृदय',
    },
    summary: {
      en: 'Muzaffarpur is celebrated for its fragrant litchi orchards, bustling markets and rich cultural traditions. Its agricultural identity has earned recognition throughout India.',
      hi: 'मुजफ्फरपुर अपने सुगंधित लीची बागानों, जीवंत बाज़ारों और समृद्ध सांस्कृतिक परंपराओं के लिए विख्यात है। इसकी कृषि पहचान को पूरे भारत में सम्मान मिला है।',
    },
    historicalContext: {
      en: "The city developed as an important administrative, commercial and educational centre of the Tirhut region and played a role in India's freedom movement.",
      hi: 'यह नगर तिरहुत क्षेत्र के प्रमुख प्रशासनिक, व्यावसायिक और शैक्षणिक केंद्र के रूप में विकसित हुआ तथा भारत के स्वतंत्रता संग्राम में इसकी महत्वपूर्ण भूमिका रही।',
    },
    geographyAndNature: {
      en: 'Fertile alluvial plains, the Burhi Gandak River and extensive fruit orchards shape its landscape.',
      hi: 'उपजाऊ जलोढ़ मैदान, बूढ़ी गंडक नदी और विस्तृत फलोद्यान इसके भू-दृश्य को आकार देते हैं।',
    },
    livingCulture: {
      en: 'Bajjika-speaking communities, devotional traditions, seasonal festivals and agricultural celebrations enrich its cultural identity.',
      hi: 'बज्जिका-भाषी समुदाय, भक्ति परंपराएँ, मौसमी त्योहार और कृषि उत्सव इसकी सांस्कृतिक पहचान को समृद्ध करते हैं।',
    },
    localFlavours: {
      en: 'Shahi litchi and traditional seasonal fruit preparations.',
      hi: 'शाही लीची और पारंपरिक मौसमी फल व्यंजन।',
    },
    placesToDiscover: {
      en: 'Baba Garibnath Temple, Jubba Sahni Park, litchi orchards and the Burhi Gandak riverfront.',
      hi: 'बाबा गरीबनाथ मंदिर, जुब्बा सहनी पार्क, लीची बागान और बूढ़ी गंडक नदी तट।',
    },
    districtToday: {
      en: 'Horticulture, food processing, education and trade contribute to its economic significance.',
      hi: 'बागवानी, खाद्य प्रसंस्करण, शिक्षा और व्यापार इसके आर्थिक महत्व में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  nalanda: {
    regionalVariant: 'magadha-chronicle',
    regionalTraditionLabel: { en: 'Magadh • World Heritage', hi: 'मगध • विश्व विरासत' },
    officialWebsiteUrl: 'https://nalanda.nic.in/',
    subtitle: {
      en: 'Where the World Once Came to Learn',
      hi: 'जहाँ कभी विश्व ज्ञान अर्जित करने आता था',
    },
    summary: {
      en: 'Nalanda stands as an enduring symbol of knowledge, scholarship and intellectual exchange. Its ancient monasteries, sacred hills and archaeological remains tell the story of one of India’s greatest centres of learning.',
      hi: 'नालंदा ज्ञान, विद्वत्ता और बौद्धिक आदान-प्रदान का अमिट प्रतीक है। इसके प्राचीन विहार, पावन पहाड़ियाँ और पुरातात्विक अवशेष भारत के महानतम विद्या केंद्रों में से एक की गाथा कहते हैं।',
    },
    historicalContext: {
      en: 'Nalanda Mahavihara flourished as an internationally important Buddhist monastic and educational institution. Its archaeological remains are recognized as a UNESCO World Heritage Site. Rajgir, historically known as Rajagriha, was an important centre of ancient Magadha.',
      hi: 'नालंदा महाविहार एक अंतरराष्ट्रीय स्तर के बौद्ध विहार और शिक्षण संस्थान के रूप में पल्लवित हुआ, जिसके अवशेष यूनेस्को विश्व विरासत स्थल हैं। प्राचीन राजगृह (राजगीर) मगध का प्रमुख केंद्र था।',
    },
    geographyAndNature: {
      en: 'The hills of Rajgir, agricultural plains, forests and natural hot springs create a remarkable geographical setting.',
      hi: 'राजगीर की पहाड़ियाँ, कृषि मैदान, वन और प्राकृतिक गरम जलकुंड एक अद्भुत भौगोलिक परिवेश निर्मित करते हैं।',
    },
    livingCulture: {
      en: "Buddhist and Jain pilgrimage traditions, Magahi culture, Sufi heritage and traditional handicrafts reflect the district's diverse history.",
      hi: 'बौद्ध और जैन तीर्थ परंपराएँ, मगही संस्कृति, सूफ़ी विरासत और पारंपरिक हस्तशिल्प ज़िले के विविध इतिहास को दर्शाते हैं।',
    },
    localFlavours: {
      en: 'Silao khaja.',
      hi: 'सिलाव का खाजा।',
    },
    placesToDiscover: {
      en: 'Nalanda Mahavihara, Rajgir, Vishwa Shanti Stupa, Venu Vana, Pawapuri Jal Mandir, Cyclopean Wall and Bihar Sharif.',
      hi: 'नालंदा महाविहार, राजगीर, विश्व शांति स्तूप, वेणु वन, पावापुरी जल मंदिर, साइक्लोपियन वॉल और बिहार शरीफ।',
    },
    districtToday: {
      en: "Modern educational institutions, archaeological preservation and tourism continue the district's legacy of learning.",
      hi: 'आधुनिक शैक्षणिक संस्थान, पुरातात्विक संरक्षण और पर्यटन ज़िले की ज्ञान परंपरा को आगे बढ़ा रहे हैं।',
    },
    timelineEventIds: ['evt-nalanda-mahavihara'],
    sourceIds: ['src-unesco-nalanda', 'src-asi-patna', 'src-tourism-bihar'],
  },
  nawada: {
    regionalVariant: 'magadha-chronicle',
    regionalTraditionLabel: { en: 'Magadh Heritage Region', hi: 'मगध विरासत क्षेत्र' },
    officialWebsiteUrl: 'https://nawada.nic.in/',
    subtitle: {
      en: 'Among Waterfalls, Hills and Sacred Traditions',
      hi: 'जलप्रपातों, पहाड़ियों और पावन परंपराओं के बीच',
    },
    summary: {
      en: 'Nawada presents the natural beauty of southern Bihar through forested hills, cascading waterfalls and rural landscapes. Its religious and historical destinations offer opportunities to explore a lesser-known side of Magadh.',
      hi: 'नवादा वनाच्छादित पहाड़ियों, झरनों और ग्रामीण परिदृश्यों के माध्यम से दक्षिणी बिहार के प्राकृतिक सौंदर्य को प्रस्तुत करता है। इसके धार्मिक व ऐतिहासिक स्थल मगध के कम-ज्ञात पक्ष से परिचित कराते हैं।',
    },
    historicalContext: {
      en: 'The district forms part of the wider historical Magadh region. Its monasteries, temples and cultural institutions preserve local traditions and historical memory.',
      hi: 'यह ज़िला वृहत्तर ऐतिहासिक मगध क्षेत्र का भाग है। इसके मठ, मंदिर और सांस्कृतिक संस्थान स्थानीय परंपराओं व ऐतिहासिक स्मृति को संजोए हुए हैं।',
    },
    geographyAndNature: {
      en: "The hills and forests surrounding Kakolat Waterfall create one of the district's most recognizable natural landscapes.",
      hi: 'ककोलत जलप्रपात के चारों ओर फैली पहाड़ियाँ और वन ज़िले के सबसे विशिष्ट प्राकृतिक भू-दृश्यों में से एक हैं।',
    },
    livingCulture: {
      en: 'Magahi traditions, rural festivals, religious gatherings and agricultural practices form the foundation of local cultural life.',
      hi: 'मगही परंपराएँ, ग्रामीण उत्सव, धार्मिक समागम और कृषि प्रथाएँ स्थानीय सांस्कृतिक जीवन की आधारशिला हैं।',
    },
    placesToDiscover: {
      en: 'Kakolat Waterfall, Narad Museum, Prajatantra Gate and Budhauli Monastery.',
      hi: 'ककोलत जलप्रपात, नारद संग्रहालय, प्रजातंत्र द्वार और बुधौली मठ।',
    },
    districtToday: {
      en: 'Agriculture, regional commerce and nature-based tourism contribute to its developing identity.',
      hi: 'कृषि, क्षेत्रीय व्यापार और प्रकृति-आधारित पर्यटन इसकी विकासशील पहचान में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-tourism-bihar'],
  },
  patna: {
    regionalVariant: 'magadha-chronicle',
    regionalTraditionLabel: { en: 'Magadh • State Capital', hi: 'मगध • राज्य राजधानी' },
    officialWebsiteUrl: 'https://patna.nic.in/',
    subtitle: {
      en: 'From Ancient Pataliputra to Modern Bihar',
      hi: 'प्राचीन पाटलिपुत्र से आधुनिक बिहार तक',
    },
    summary: {
      en: "Patna is a city where ancient imperial history meets contemporary urban life. Along the banks of the Ganga, its archaeological remains, sacred institutions, museums and modern infrastructure narrate Bihar's continuing journey through time.",
      hi: 'पटना ऐसा नगर है जहाँ प्राचीन साम्राज्यिक इतिहास समकालीन शहरी जीवन से मिलता है। गंगा के तट पर इसके पुरातात्विक अवशेष, पवित्र संस्थान, संग्रहालय और आधुनिक संरचनाएँ समय के साथ बिहार की निरंतर यात्रा को बयाँ करती हैं।',
    },
    historicalContext: {
      en: 'Ancient Pataliputra was a major political centre of the Mauryan and Gupta periods. The city also holds special significance in Sikh history as the birthplace of Guru Gobind Singh.',
      hi: 'प्राचीन पाटलिपुत्र मौर्य और गुप्त काल का प्रमुख राजनीतिक केंद्र था। यह नगर गुरु गोबिंद सिंह जी की जन्मभूमि के रूप में सिख इतिहास में भी विशेष महत्व रखता है।',
    },
    geographyAndNature: {
      en: "Located beside the Ganga, Patna's riverfront forms an important part of its geographical and cultural identity.",
      hi: 'गंगा तट पर बसा पटना का नदी-किनारा इसकी भौगोलिक और सांस्कृतिक पहचान का महत्वपूर्ण अंग है।',
    },
    livingCulture: {
      en: 'Sikh pilgrimage, Sufi traditions, Chhath Puja, traditional cuisine, literary institutions and artistic communities reflect its cultural diversity.',
      hi: 'सिख तीर्थयात्रा, सूफ़ी परंपराएँ, छठ पूजा, पारंपरिक व्यंजन, साहित्यिक संस्थान और कला समुदाय इसकी सांस्कृतिक विविधता को दर्शाते हैं।',
    },
    localFlavours: {
      en: 'Litti chokha, Maner laddoo, khaja and traditional street food.',
      hi: 'लिट्टी चोखा, मनेर का लड्डू, खाजा और पारंपरिक व्यंजन।',
    },
    placesToDiscover: {
      en: 'Bihar Museum, Patna Museum, Golghar, Kumhrar, Takht Sri Patna Sahib, Gandhi Maidan, Buddha Smriti Park, Maner Sharif and Ganga Path.',
      hi: 'बिहार संग्रहालय, पटना संग्रहालय, गोलघर, कुम्हरार, तख़्त श्री पटना साहिब, गांधी मैदान, बुद्ध स्मृति पार्क, मनेर शरीफ और गंगा पथ।',
    },
    districtToday: {
      en: "Bihar's administrative capital and a major centre for education, healthcare, commerce, transportation and government institutions.",
      hi: 'बिहार की प्रशासनिक राजधानी तथा शिक्षा, स्वास्थ्य, व्यापार, परिवहन और शासकीय संस्थानों का प्रमुख केंद्र।',
    },
    timelineEventIds: ['evt-guru-gobind-singh-patna', 'evt-golghar-1786'],
    sourceIds: ['src-bihar-portal', 'src-tourism-bihar', 'src-bihar-foundation-arts'],
  },
  purnia: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Seemanchal • Historic Centre', hi: 'सीमांचल • ऐतिहासिक केंद्र' },
    officialWebsiteUrl: 'https://purnea.nic.in/',
    subtitle: {
      en: 'The Historic Heart of Seemanchal',
      hi: 'सीमांचल का ऐतिहासिक हृदय',
    },
    summary: {
      en: 'Purnia is a district of agricultural abundance, vibrant markets and multicultural communities. Its historic connections and geographical position make it an important centre of northeastern Bihar.',
      hi: 'पूर्णिया कृषि समृद्धि, जीवंत बाज़ारों और बहुसांस्कृतिक समुदायों का ज़िला है। इसके ऐतिहासिक संबंध और भौगोलिक स्थिति इसे पूर्वोत्तर बिहार का प्रमुख केंद्र बनाते हैं।',
    },
    historicalContext: {
      en: 'Purnia served as an important frontier administrative region during Mughal rule and later developed under British administration.',
      hi: 'पूर्णिया मुग़ल शासन के दौरान एक प्रमुख सीमांत प्रशासनिक क्षेत्र रहा और बाद में ब्रिटिश प्रशासन के अंतर्गत विकसित हुआ।',
    },
    geographyAndNature: {
      en: 'Fertile alluvial plains, rivers, agricultural fields and seasonal wetlands characterize the district.',
      hi: 'उपजाऊ जलोढ़ मैदान, नदियाँ, कृषि क्षेत्र और मौसमी आर्द्रभूमियाँ इस ज़िले की विशेषता हैं।',
    },
    livingCulture: {
      en: 'Regional linguistic diversity, religious traditions, rural festivals and agricultural customs shape its identity.',
      hi: 'क्षेत्रीय भाषाई विविधता, धार्मिक परंपराएँ, ग्रामीण उत्सव और कृषि रीति-रिवाज इसकी पहचान को आकार देते हैं।',
    },
    placesToDiscover: {
      en: 'Puran Devi Temple, Purnia town, Gulabbagh market and the surrounding countryside.',
      hi: 'पूरन देवी मंदिर, पूर्णिया नगर, गुलाबबाग मंडी और आसपास का ग्रामीण अंचल।',
    },
    districtToday: {
      en: 'Agricultural trade, maize cultivation, education, healthcare and regional commerce contribute to its importance.',
      hi: 'कृषि व्यापार, मक्का की खेती, शिक्षा, स्वास्थ्य सेवाएँ और क्षेत्रीय वाणिज्य इसके महत्व में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  rohtas: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Patna • Kaimur & Sone', hi: 'पटना • कैमूर एवं सोन' },
    officialWebsiteUrl: 'https://rohtas.nic.in/',
    subtitle: {
      en: 'The Kingdom of Forts and Stone',
      hi: 'दुर्गों और पाषाण की भूमि',
    },
    summary: {
      en: 'Rohtas is a district of monumental architecture, historic fortresses, waterfalls and rugged natural landscapes. Its heritage reflects the ambition and craftsmanship of several periods of Indian history.',
      hi: 'रोहतास भव्य स्थापत्य, ऐतिहासिक दुर्गों, जलप्रपातों और ऊबड़-खाबड़ प्राकृतिक परिदृश्यों का ज़िला है। इसकी विरासत भारतीय इतिहास के अनेक कालों की शिल्पकला और गौरव को दर्शाती है।',
    },
    historicalContext: {
      en: "Sasaram is closely associated with Sher Shah Suri, whose monumental tomb remains a celebrated example of Indo-Islamic architecture. Rohtasgarh Fort reflects the region's strategic historical importance.",
      hi: 'सासाराम शेर शाह सूरी से गहराई से जुड़ा है, जिनका भव्य मकबरा इंडो-इस्लामिक स्थापत्य का प्रसिद्ध उदाहरण है। रोहतासगढ़ किला क्षेत्र के सामरिक ऐतिहासिक महत्व को दर्शाता है।',
    },
    geographyAndNature: {
      en: 'The Kaimur plateau, Son River, forested hills and seasonal waterfalls create a diverse landscape.',
      hi: 'कैमूर पठार, सोन नदी, वनाच्छादित पहाड़ियाँ और मौसमी जलप्रपात एक विविध भू-दृश्य बनाते हैं।',
    },
    livingCulture: {
      en: "Bhojpuri traditions, architectural heritage, rural festivals and religious gatherings contribute to the district's cultural identity.",
      hi: 'भोजपुरी परंपराएँ, स्थापत्य विरासत, ग्रामीण उत्सव और धार्मिक समागम ज़िले की सांस्कृतिक पहचान में योगदान करते हैं।',
    },
    placesToDiscover: {
      en: 'Sher Shah Suri Tomb, Hasan Khan Suri Tomb, Rohtasgarh Fort, Tutla Bhawani Waterfall and Dehri-on-Sone.',
      hi: 'शेर शाह सूरी मकबरा, हसन खाँ सूरी मकबरा, रोहतासगढ़ किला, तुतला भवानी जलप्रपात और डेहरी-ऑन-सोन।',
    },
    districtToday: {
      en: 'Agriculture, industrial activity, transportation and historical tourism define its contemporary character.',
      hi: 'कृषि, औद्योगिक गतिविधि, परिवहन और ऐतिहासिक पर्यटन इसके समकालीन चरित्र को परिभाषित करते हैं।',
    },
    timelineEventIds: ['evt-sher-shah-suri-sasaram'],
    sourceIds: ['src-asi-patna', 'src-tourism-bihar'],
  },
  saharsa: {
    regionalVariant: 'mithila-folio',
    regionalTraditionLabel: { en: 'Kosi • Mithila Heritage', hi: 'कोसी • मिथिला विरासत' },
    officialWebsiteUrl: 'https://saharsa.nic.in/',
    subtitle: {
      en: 'The Sacred Heart of the Kosi Region',
      hi: 'कोसी अंचल का पावन हृदय',
    },
    summary: {
      en: 'Saharsa reflects the cultural richness and natural rhythms of the Kosi plains. Its historic temples and rural settlements preserve a heritage deeply connected with Mithila.',
      hi: 'सहरसा कोसी के मैदानों की सांस्कृतिक समृद्धि और प्राकृतिक लय को दर्शाता है। इसके ऐतिहासिक मंदिर और ग्रामीण बस्तियाँ मिथिला से गहराई से जुड़ी विरासत को संजोए हुए हैं।',
    },
    historicalContext: {
      en: 'Mahishi is traditionally associated with the philosopher Mandana Mishra and important intellectual and religious traditions of Mithila.',
      hi: 'महिषी पारंपरिक रूप से दार्शनिक मंडन मिश्र और मिथिला की प्रमुख बौद्धिक व धार्मिक परंपराओं से जुड़ा है।',
    },
    geographyAndNature: {
      en: 'Floodplains, seasonal water bodies and agricultural fields reflect the powerful influence of the Kosi River.',
      hi: 'बाढ़ के मैदान, मौसमी जलाशय और कृषि क्षेत्र कोसी नदी के सशक्त प्रभाव को दर्शाते हैं।',
    },
    livingCulture: {
      en: 'Maithili traditions, Ugratara worship, regional folk songs and agricultural festivals enrich local life.',
      hi: 'मैथिली परंपराएँ, उग्रतारा उपासना, क्षेत्रीय लोकगीत और कृषि उत्सव स्थानीय जीवन को समृद्ध करते हैं।',
    },
    localFlavours: {
      en: 'Makhana, dahi-chura and traditional fish preparations.',
      hi: 'मखाना, दही-चूड़ा और पारंपरिक मत्स्य व्यंजन।',
    },
    placesToDiscover: {
      en: 'Ugratara Temple at Mahishi, Kandaha Sun Temple, Mandan Bharati Dham and Matsyagandha.',
      hi: 'महिषी स्थित उग्रतारा मंदिर, कंदाहा सूर्य मंदिर, मंडन भारती धाम और मत्स्यगंधा।',
    },
    districtToday: {
      en: 'Agriculture, education, railway connectivity and regional commerce support its development.',
      hi: 'कृषि, शिक्षा, रेल संपर्क और क्षेत्रीय व्यापार इसके विकास को गति देते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  samastipur: {
    regionalVariant: 'mithila-folio',
    regionalTraditionLabel: { en: 'Mithila • Pusa & Vidyapati', hi: 'मिथिला • पूसा एवं विद्यापति' },
    officialWebsiteUrl: 'https://samastipur.nic.in/',
    subtitle: {
      en: 'Where Agricultural Knowledge Takes Root',
      hi: 'जहाँ कृषि ज्ञान की जड़ें जमती हैं',
    },
    summary: {
      en: "Samastipur brings together fertile agricultural landscapes, literary heritage and scientific innovation. Its association with Pusa gives the district an important place in India's agricultural education and research.",
      hi: 'समस्तीपुर उपजाऊ कृषि परिदृश्यों, साहित्यिक विरासत और वैज्ञानिक नवाचार को एक साथ लाता है। पूसा से इसका जुड़ाव ज़िले को भारत की कृषि शिक्षा और अनुसंधान में विशिष्ट स्थान दिलाता है।',
    },
    historicalContext: {
      en: 'Pusa has a long history of organized agricultural research dating to the early twentieth century. Vidyapatidham is associated with the legacy of the celebrated Maithili poet Vidyapati.',
      hi: 'पूसा में संगठित कृषि अनुसंधान का इतिहास बीसवीं शताब्दी के आरंभ से जुड़ा है। विद्यापतिधाम सुप्रसिद्ध मैथिली कवि विद्यापति की विरासत से संबंधित है।',
    },
    geographyAndNature: {
      en: 'The Burhi Gandak and other river systems support extensive agricultural plains.',
      hi: 'बूढ़ी गंडक और अन्य नदी प्रणालियाँ विस्तृत कृषि मैदानों को सिंचित करती हैं।',
    },
    livingCulture: {
      en: 'Maithili traditions, devotional poetry, agricultural customs and seasonal festivals define its cultural environment.',
      hi: 'मैथिली परंपराएँ, भक्ति काव्य, कृषि रीति-रिवाज और मौसमी त्योहार इसके सांस्कृतिक परिवेश को परिभाषित करते हैं।',
    },
    placesToDiscover: {
      en: 'Vidyapatidham, Pusa Agricultural University, Samastipur town and regional agricultural landscapes.',
      hi: 'विद्यापतिधाम, पूसा कृषि विश्वविद्यालय, समस्तीपुर नगर और क्षेत्रीय कृषि परिदृश्य।',
    },
    districtToday: {
      en: 'Agricultural research, education, railway infrastructure and commerce contribute to its importance.',
      hi: 'कृषि अनुसंधान, शिक्षा, रेल अवसंरचना और व्यापार इसके महत्व में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  saran: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Saran • River Confluences', hi: 'सारण • नदी संगम' },
    officialWebsiteUrl: 'https://saran.nic.in/',
    subtitle: {
      en: 'Where Sacred Rivers and Ancient Stories Meet',
      hi: 'जहाँ पावन नदियाँ और प्राचीन कथाएँ मिलती हैं',
    },
    summary: {
      en: "Saran is a district shaped by river confluences, archaeological heritage and vibrant Bhojpuri traditions. Its historic settlements connect Bihar's prehistoric past with living religious practices.",
      hi: 'सारण नदी संगमों, पुरातात्विक विरासत और जीवंत भोजपुरी परंपराओं से आकार लेने वाला ज़िला है। इसकी ऐतिहासिक बस्तियाँ बिहार के प्रागैतिहासिक अतीत को जीवित धार्मिक परंपराओं से जोड़ती हैं।',
    },
    historicalContext: {
      en: 'Archaeological discoveries at Chirand reveal early human settlement in the Gangetic plains. Sonepur has a long-standing tradition of religious pilgrimage and fairs.',
      hi: 'चिरांद में हुई पुरातात्विक खोजें गंगा के मैदानों में प्रारंभिक मानव बसावट को उजागर करती हैं। सोनपुर में धार्मिक तीर्थयात्रा और मेलों की प्राचीन परंपरा रही है।',
    },
    geographyAndNature: {
      en: "The Ganga, Gandak and Ghaghara river systems shape the district's fertile floodplains.",
      hi: 'गंगा, गंडक और घाघरा नदी प्रणालियाँ ज़िले के उपजाऊ बाढ़ मैदानों को आकार देती हैं।',
    },
    livingCulture: {
      en: 'At Sonpur Mela, Kartik Purnima begins at the river ghats. Pilgrims visit Hariharnath Temple near the meeting of the Ganga and Gandak. Walk on from the shrine and the fair opens into craft stalls, a livestock market and stages for folk performances.',
      hi: 'सोनपुर मेले में कार्तिक पूर्णिमा की सुबह नदी के घाटों पर शुरू होती है। स्नान के बाद श्रद्धालु गंगा और गंडक के संगम के पास हरिहरनाथ मंदिर जाते हैं। मंदिर से आगे शिल्प की दुकानें, पशु बाज़ार और लोक कलाकारों के मंच हैं।',
    },
    placesToDiscover: {
      en: 'Chirand archaeological site, Hariharnath Temple, Sonepur, Aami Ambika Bhawani Temple and Chhapra.',
      hi: 'चिरांद पुरातात्विक स्थल, हरिहरनाथ मंदिर, सोनपुर, आमी अंबिका भवानी मंदिर और छपरा।',
    },
    districtToday: {
      en: 'Agriculture, commerce, transportation and cultural gatherings remain central to district life.',
      hi: 'कृषि, व्यापार, परिवहन और सांस्कृतिक समागम ज़िले के जीवन के केंद्र में बने हुए हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-foundation-arts'],
  },
  sheikhpura: {
    regionalVariant: 'anga-scroll',
    regionalTraditionLabel: { en: 'Munger Division', hi: 'मुंगेर प्रमंडल' },
    officialWebsiteUrl: 'https://sheikhpura.nic.in/',
    subtitle: {
      en: 'Small in Size, Rich in Heritage',
      hi: 'आकार में छोटा, विरासत में समृद्ध',
    },
    summary: {
      en: 'Sheikhpura offers a distinctive combination of rocky hills, sacred temples and peaceful agricultural surroundings. Its compact geography contains stories of religious devotion and regional history.',
      hi: 'शेखपुरा चट्टानी पहाड़ियों, पावन मंदिरों और शांत कृषि परिवेश का विशिष्ट संगम प्रस्तुत करता है। इसके सुगठित भूगोल में धार्मिक आस्था और क्षेत्रीय इतिहास की कथाएँ समाहित हैं।',
    },
    historicalContext: {
      en: 'The district preserves historical and religious associations through its temples and traditional accounts connected with Girihinda Hill.',
      hi: 'यह ज़िला अपने मंदिरों और गिरिहिंडा पहाड़ी से जुड़े पारंपरिक वृत्तांतों के माध्यम से ऐतिहासिक एवं धार्मिक संबंधों को संजोए हुए है।',
    },
    geographyAndNature: {
      en: 'Rocky hills rise above cultivated plains, creating a characteristic landscape in this part of Bihar.',
      hi: 'कृषि मैदानों के ऊपर उठी चट्टानी पहाड़ियाँ बिहार के इस भाग में एक विशिष्ट भू-दृश्य रचती हैं।',
    },
    livingCulture: {
      en: 'Temple festivals, village traditions, devotional gatherings and regional folk customs reflect its cultural character.',
      hi: 'मंदिर उत्सव, ग्राम परंपराएँ, भक्ति समागम और क्षेत्रीय लोक रीति-रिवाज इसके सांस्कृतिक चरित्र को दर्शाते हैं।',
    },
    placesToDiscover: {
      en: 'Girihinda Hill, Jakhraj Shiv Temple, Vishnudham at Samas and Arghauti Pokhar.',
      hi: 'गिरिहिंडा पहाड़ी, जखराज शिव मंदिर, समास स्थित विष्णुधाम और अरघौती पोखर।',
    },
    districtToday: {
      en: 'Agriculture, education and regional markets contribute to its development.',
      hi: 'कृषि, शिक्षा और क्षेत्रीय बाज़ार इसके विकास में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  sheohar: {
    regionalVariant: 'mithila-folio',
    regionalTraditionLabel: { en: 'Tirhut • Mithila Countryside', hi: 'तिरहुत • मिथिला अंचल' },
    officialWebsiteUrl: 'https://sheohar.nic.in/',
    subtitle: {
      en: "The Quiet Soul of Mithila's Countryside",
      hi: 'मिथिला के ग्रामीण अंचल की शांत आत्मा',
    },
    summary: {
      en: 'Sheohar is a compact district of green fields, rural settlements and deeply rooted community traditions. Its quiet landscapes reveal the everyday heritage of northern Bihar.',
      hi: 'शिवहर हरे-भरे खेतों, ग्रामीण बस्तियों और गहराई से रची सामुदायिक परंपराओं का एक सघन ज़िला है। इसके शांत परिदृश्य उत्तरी बिहार की दैनंदिन विरासत को प्रकट करते हैं।',
    },
    historicalContext: {
      en: 'Formerly associated administratively with Sitamarhi, Sheohar shares the wider historical and cultural heritage of northern Bihar.',
      hi: 'पूर्व में प्रशासनिक रूप से सीतामढ़ी से जुड़ा शिवहर उत्तरी बिहार की व्यापक ऐतिहासिक और सांस्कृतिक विरासत का सहभागी है।',
    },
    geographyAndNature: {
      en: "Fertile agricultural plains and the Bagmati river system influence the district's landscape and seasonal conditions.",
      hi: 'उपजाऊ कृषि मैदान और बागमती नदी प्रणाली ज़िले के भू-दृश्य और मौसमी परिस्थितियों को प्रभावित करती हैं।',
    },
    livingCulture: {
      en: 'Maithili and Bajjika cultural influences, village festivals, religious traditions and agricultural customs form an important part of local life.',
      hi: 'मैथिली व बज्जिका सांस्कृतिक प्रभाव, ग्राम उत्सव, धार्मिक परंपराएँ और कृषि रीति-रिवाज स्थानीय जीवन का महत्वपूर्ण हिस्सा हैं।',
    },
    placesToDiscover: {
      en: 'Dekuli Dham Shiv Temple, Sheohar town and the surrounding countryside.',
      hi: 'देकुली धाम शिव मंदिर, शिवहर नगर और आसपास का ग्रामीण अंचल।',
    },
    districtToday: {
      en: 'Agriculture, small businesses and local infrastructure development shape its contemporary identity.',
      hi: 'कृषि, लघु व्यवसाय और स्थानीय बुनियादी ढाँचे का विकास इसकी समकालीन पहचान को आकार देते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  sitamarhi: {
    regionalVariant: 'mithila-folio',
    regionalTraditionLabel: { en: 'Mithila • Janaki Heritage', hi: 'मिथिला • जानकी विरासत' },
    officialWebsiteUrl: 'https://sitamarhi.nic.in/',
    subtitle: {
      en: 'The Sacred Land of Maa Janaki',
      hi: 'माँ जानकी की पावन भूमि',
    },
    summary: {
      en: 'Sitamarhi holds a special place in the cultural imagination of India through its deep association with Maa Sita and the Ramayana tradition. Its temples and devotional gatherings preserve a living spiritual heritage.',
      hi: 'सीतामढ़ी माँ सीता और रामायण परंपरा से अपने गहन जुड़ाव के कारण भारत की सांस्कृतिक चेतना में विशेष स्थान रखता है। इसके मंदिर और भक्ति समागम एक जीवित आध्यात्मिक विरासत को संजोए हुए हैं।',
    },
    historicalContext: {
      en: 'According to Hindu religious tradition, Sitamarhi is associated with the birthplace of Maa Sita. Punaura Dham remains an important centre of pilgrimage.',
      hi: 'हिंदू धार्मिक परंपरा के अनुसार सीतामढ़ी को माँ सीता की प्राकट्य भूमि से जोड़ा जाता है। पुनौरा धाम आज भी तीर्थयात्रा का प्रमुख केंद्र है।',
    },
    geographyAndNature: {
      en: 'Fertile northern plains, rivers, agricultural fields and settlements near the Nepal border characterize the district.',
      hi: 'उपजाऊ उत्तरी मैदान, नदियाँ, कृषि क्षेत्र और नेपाल सीमा के निकट की बस्तियाँ इस ज़िले की पहचान हैं।',
    },
    livingCulture: {
      en: 'Janaki Navami, Vivah Panchami, Maithili traditions, devotional music and traditional Mithila ceremonies shape its identity.',
      hi: 'जानकी नवमी, विवाह पंचमी, मैथिली परंपराएँ, भक्ति संगीत और पारंपरिक मिथिला संस्कार इसकी पहचान को आकार देते हैं।',
    },
    placesToDiscover: {
      en: 'Punaura Dham, Janaki Temple, Haleshwar Sthan and Panth Pakar.',
      hi: 'पुनौरा धाम, जानकी मंदिर, हलेश्वर स्थान और पंथ पाकड़।',
    },
    districtToday: {
      en: 'Agriculture, border-region commerce and pilgrimage tourism support its local economy.',
      hi: 'कृषि, सीमावर्ती व्यापार और तीर्थ पर्यटन इसकी स्थानीय अर्थव्यवस्था को संबल प्रदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-tourism-bihar'],
  },
  siwan: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Saran • Freedom Legacy', hi: 'सारण • स्वाधीनता विरासत' },
    officialWebsiteUrl: 'https://siwan.nic.in/',
    subtitle: {
      en: 'The Land of Legacy and National Pride',
      hi: 'विरासत और राष्ट्रीय गौरव की भूमि',
    },
    summary: {
      en: 'Siwan is a district of agricultural landscapes, vibrant Bhojpuri traditions and remarkable national historical associations.',
      hi: 'सिवान कृषि परिदृश्यों, जीवंत भोजपुरी परंपराओं और उल्लेखनीय राष्ट्रीय ऐतिहासिक जुड़ाव वाला ज़िला है।',
    },
    historicalContext: {
      en: "Ziradei is the birthplace of Dr. Rajendra Prasad, India's first President. The district also preserves the memory of freedom movement participants and regional social reform traditions.",
      hi: 'जीरादेई भारत के प्रथम राष्ट्रपति डॉ. राजेंद्र प्रसाद की जन्मभूमि है। यह ज़िला स्वाधीनता आंदोलन के सेनानियों और क्षेत्रीय समाज-सुधार परंपराओं की स्मृति भी संजोए हुए है।',
    },
    geographyAndNature: {
      en: 'The fertile plains of northwestern Bihar and river systems near the Ghaghara support extensive agricultural activities.',
      hi: 'उत्तर-पश्चिमी बिहार के उपजाऊ मैदान और घाघरा के निकट की नदी प्रणालियाँ व्यापक कृषि गतिविधियों का आधार हैं।',
    },
    livingCulture: {
      en: 'Bhojpuri songs, traditional ceremonies, village festivals and regional devotional practices remain central to community life.',
      hi: 'भोजपुरी गीत, पारंपरिक संस्कार, ग्राम उत्सव और क्षेत्रीय भक्ति प्रथाएँ सामुदायिक जीवन के केंद्र में हैं।',
    },
    placesToDiscover: {
      en: 'Ziradei, Mahendra Nath Temple at Mehendar and Siwan town.',
      hi: 'जीरादेई, मेहंदार स्थित महेंद्रनाथ मंदिर और सिवान नगर।',
    },
    districtToday: {
      en: 'Agriculture, education, local commerce and connections with communities living outside Bihar contribute to its identity.',
      hi: 'कृषि, शिक्षा, स्थानीय व्यापार और प्रवासी समुदायों से जुड़ाव इसकी पहचान में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  supaul: {
    regionalVariant: 'mithila-folio',
    regionalTraditionLabel: { en: 'Kosi • Mithila Floodplains', hi: 'कोसी • मिथिला कछार' },
    officialWebsiteUrl: 'https://supaul.nic.in/',
    subtitle: {
      en: 'Life Along the Mighty Kosi',
      hi: 'प्रबल कोसी के किनारे जीवन',
    },
    summary: {
      en: 'Supaul is a district defined by the Kosi River and the resilience of communities living within its extensive floodplains. Its landscape reflects the constant relationship between water, agriculture and human settlement.',
      hi: 'सुपौल कोसी नदी और उसके विस्तृत बाढ़ मैदानों में बसने वाले समुदायों के जीवट से परिभाषित ज़िला है। इसका भू-दृश्य जल, कृषि और मानव बसावट के निरंतर संबंध को दर्शाता है।',
    },
    historicalContext: {
      en: 'The district belongs to the wider historical region of Mithila. Its modern development is closely connected with river management and agricultural settlement.',
      hi: 'यह ज़िला वृहत्तर ऐतिहासिक मिथिला अंचल का भाग है। इसका आधुनिक विकास नदी प्रबंधन और कृषि बसावट से गहराई से जुड़ा है।',
    },
    geographyAndNature: {
      en: 'The Kosi River, embankments, alluvial plains and agricultural fields shape its distinctive scenery.',
      hi: 'कोसी नदी, तटबंध, जलोढ़ मैदान और कृषि क्षेत्र इसके विशिष्ट भू-दृश्य को आकार देते हैं।',
    },
    livingCulture: {
      en: 'Maithili language, regional folk traditions, devotional celebrations and agricultural customs enrich community life.',
      hi: 'मैथिली भाषा, क्षेत्रीय लोक परंपराएँ, भक्ति उत्सव और कृषि रीति-रिवाज सामुदायिक जीवन को समृद्ध करते हैं।',
    },
    placesToDiscover: {
      en: 'Kosi Barrage at Birpur, river embankment landscapes, Supaul town and rural Mithila settlements.',
      hi: 'बीरपुर स्थित कोसी बराज, नदी तटबंध परिदृश्य, सुपौल नगर और ग्रामीण मिथिला बस्तियाँ।',
    },
    districtToday: {
      en: 'Agriculture, river management, transportation and border-region commerce contribute to its development.',
      hi: 'कृषि, नदी प्रबंधन, परिवहन और सीमावर्ती व्यापार इसके विकास में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-bihar-s3waas', 'src-bihar-portal'],
  },
  vaishali: {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Tirhut • Ancient Republic', hi: 'तिरहुत • प्राचीन गणराज्य' },
    officialWebsiteUrl: 'https://vaishali.nic.in/',
    subtitle: {
      en: 'Echoes of an Ancient Republic',
      hi: 'प्राचीन गणराज्य की गूँज',
    },
    summary: {
      en: 'Vaishali occupies a remarkable place in the political, spiritual and intellectual history of ancient India. Its archaeological landscapes preserve connections with early republican governance, Buddhism and Jainism.',
      hi: 'वैशाली प्राचीन भारत के राजनीतिक, आध्यात्मिक और बौद्धिक इतिहास में अद्वितीय स्थान रखता है। इसके पुरातात्विक परिदृश्य प्रारंभिक गणतांत्रिक शासन, बौद्ध धर्म और जैन धर्म से जुड़े संबंधों को संजोए हुए हैं।',
    },
    historicalContext: {
      en: 'Ancient Vaishali was an important centre of the Vajji confederacy and the Licchavis. Buddhist tradition associates the region with important events in the life of Buddha, while Jain tradition connects it with Lord Mahavira.',
      hi: 'प्राचीन वैशाली वज्जि संघ और लिच्छवियों का प्रमुख केंद्र था। बौद्ध परंपरा इस क्षेत्र को भगवान बुद्ध के जीवन की महत्वपूर्ण घटनाओं से जोड़ती है, जबकि जैन परंपरा इसे भगवान महावीर से जोड़ती है।',
    },
    geographyAndNature: {
      en: 'Fertile Gangetic plains, the Gandak River, agricultural fields and fruit-growing regions characterize the district.',
      hi: 'उपजाऊ गांगेय मैदान, गंडक नदी, कृषि क्षेत्र और फलोत्पादन क्षेत्र इस ज़िले की पहचान हैं।',
    },
    livingCulture: {
      en: 'Bajjika traditions, Buddhist and Jain pilgrimage, religious festivals and agricultural communities shape its cultural identity.',
      hi: 'बज्जिका परंपराएँ, बौद्ध एवं जैन तीर्थयात्रा, धार्मिक उत्सव और कृषि समुदाय इसकी सांस्कृतिक पहचान को आकार देते हैं।',
    },
    placesToDiscover: {
      en: 'Vaishali archaeological remains, Raja Vishal ka Garh, Abhishek Pushkarini, Buddha Relic Stupa and Konhara Ghat.',
      hi: 'वैशाली पुरातात्विक अवशेष, राजा विशाल का गढ़, अभिषेक पुष्करिणी, बुद्ध अस्थि स्तूप और कौनहारा घाट।',
    },
    districtToday: {
      en: 'Agriculture, horticulture, transportation, pilgrimage and proximity to Patna contribute to its significance.',
      hi: 'कृषि, बागवानी, परिवहन, तीर्थयात्रा और पटना से निकटता इसके महत्व में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-asi-patna', 'src-tourism-bihar', 'src-bihar-s3waas'],
  },
  'west-champaran': {
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Tirhut • Himalayan Terai', hi: 'तिरहुत • हिमालयी तराई' },
    officialWebsiteUrl: 'https://westchamparan.nic.in/',
    subtitle: {
      en: 'Into the Wild Heart of Bihar',
      hi: 'बिहार के वन्य हृदय की ओर',
    },
    summary: {
      en: "West Champaran brings together Himalayan foothill landscapes, dense forests, wildlife and historic settlements. From the wilderness of Valmiki Tiger Reserve to memories of India's freedom struggle, the district presents an extraordinary blend of nature and heritage.",
      hi: 'पश्चिम चंपारण हिमालयी तलहटी के परिदृश्यों, सघन वनों, वन्यजीवों और ऐतिहासिक बस्तियों को एक साथ लाता है। वाल्मीकि टाइगर रिज़र्व के अरण्य से लेकर भारतीय स्वाधीनता संग्राम की स्मृतियों तक, यह ज़िला प्रकृति और विरासत का असाधारण संगम है।',
    },
    historicalContext: {
      en: 'The Champaran region played an important role in the 1917 Satyagraha led by Mahatma Gandhi. The district also holds traditional associations with Maharishi Valmiki.',
      hi: 'चंपारण क्षेत्र ने 1917 में महात्मा गांधी के नेतृत्व वाले सत्याग्रह में महत्वपूर्ण भूमिका निभाई। यह ज़िला महर्षि वाल्मीकि से जुड़ी पारंपरिक मान्यताओं से भी जुड़ा है।',
    },
    geographyAndNature: {
      en: "Himalayan Terai forests, the Gandak River, hills and wildlife habitats create one of Bihar's most distinctive ecological landscapes.",
      hi: 'हिमालयी तराई के वन, गंडक नदी, पहाड़ियाँ और वन्यजीव आवास बिहार के सर्वाधिक विशिष्ट पारिस्थितिक परिदृश्यों में से एक का निर्माण करते हैं।',
    },
    livingCulture: {
      en: 'Bhojpuri and Tharu cultural traditions, rural festivals, forest-linked livelihoods and religious practices contribute to its diversity.',
      hi: 'भोजपुरी और थारू सांस्कृतिक परंपराएँ, ग्रामीण उत्सव, वन-आधारित आजीविका और धार्मिक परंपराएँ इसकी विविधता को समृद्ध करती हैं।',
    },
    localFlavours: {
      en: 'Regional Champaran cuisine and traditional Bhojpuri food.',
      hi: 'क्षेत्रीय चंपारण व्यंजन और पारंपरिक भोजपुरी भोजन।',
    },
    placesToDiscover: {
      en: 'Valmiki Tiger Reserve, Valmikinagar, Bhikhna Thori, Bettiah Raj heritage, Lauriya Nandangarh and Rampurva archaeological sites.',
      hi: 'वाल्मीकि टाइगर रिज़र्व, वाल्मीकिनगर, भिखना ठोरी, बेतिया राज विरासत, लौरिया नंदनगढ़ और रामपुरवा पुरातात्विक स्थल।',
    },
    districtToday: {
      en: 'Agriculture, sugar-related industries, wildlife conservation, ecotourism and regional commerce contribute to its identity.',
      hi: 'कृषि, चीनी उद्योग, वन्यजीव संरक्षण, इको-पर्यटन और क्षेत्रीय व्यापार इसकी पहचान में योगदान करते हैं।',
    },
    timelineEventIds: [],
    sourceIds: ['src-tourism-bihar', 'src-bihar-s3waas'],
  },
};

export const DISTRICT_STORIES: DistrictStory[] = DISTRICTS.map((d) => {
  const profile = DISTRICT_PROFILES[d.slug];
  const landmarkIds = LANDMARKS.filter((lm) => lm.districtSlug === d.slug).map((lm) => lm.id);

  if (profile) {
    return {
      slug: d.slug,
      regionalVariant: profile.regionalVariant,
      regionalTraditionLabel: profile.regionalTraditionLabel,
      officialWebsiteUrl: profile.officialWebsiteUrl,
      subtitle: profile.subtitle,
      summary: profile.summary,
      historicalContext: profile.historicalContext,
      geographyAndNature: profile.geographyAndNature,
      livingCulture: profile.livingCulture,
      placesToDiscover: profile.placesToDiscover,
      districtToday: profile.districtToday,
      localFlavours: profile.localFlavours,
      interactiveExperience: profile.interactiveExperience,
      timelineEventIds: profile.timelineEventIds,
      landmarkIds,
      sourceIds: profile.sourceIds,
      isPriorityDeepProfile: true,
      linguisticReviewStatus: 'reviewed',
    };
  }

  return {
    slug: d.slug,
    regionalVariant: 'heritage-ledger',
    regionalTraditionLabel: { en: 'Bihar Administrative District', hi: 'बिहार प्रशासनिक ज़िला' },
    officialWebsiteUrl: `https://${d.slug.replace(/-/g, '')}.nic.in/`,
    summary: {
      en: `${d.name.en} (${d.name.hi}) is one of the 38 official administrative districts of Bihar.`,
      hi: `${d.name.hi} (${d.name.en}) बिहार के 38 आधिकारिक प्रशासनिक ज़िलों में से एक है।`,
    },
    historicalContext: {
      en: `Historical context for ${d.name.en}.`,
      hi: `${d.name.hi} का ऐतिहासिक संदर्भ।`,
    },
    geographyAndNature: {
      en: `Geography of ${d.name.en}.`,
      hi: `${d.name.hi} का भूगोल।`,
    },
    livingCulture: {
      en: `Living culture of ${d.name.en}.`,
      hi: `${d.name.hi} की जीवित संस्कृति।`,
    },
    timelineEventIds: [],
    landmarkIds,
    sourceIds: ['src-bihar-s3waas'],
    isPriorityDeepProfile: false,
    linguisticReviewStatus: 'reviewed',
  };
});

export function getDistrictStoryBySlug(slug: string): DistrictStory | undefined {
  return DISTRICT_STORIES.find((s) => s.slug === slug);
}
