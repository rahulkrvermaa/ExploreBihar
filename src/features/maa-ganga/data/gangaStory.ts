import type { BilingualText } from '@/types';

export type TimeOfDay = 'dawn' | 'daylight' | 'sunset' | 'evening';

export interface GangaMilestone {
  id: 'buxar' | 'patna' | 'mokama' | 'munger' | 'bhagalpur' | 'katihar';
  stepNumber: number;
  name: BilingualText;
  epigraph: BilingualText;
  riverTag: BilingualText;
  timeOfDay: TimeOfDay;
  timeLabel: BilingualText;
  culturalNote: BilingualText;
  ecologicalNote: BilingualText;
  assetId: string;
  districtSlugs: string[];
  /** Visual motif highlights active at this stop */
  motifs: ('temple' | 'boat' | 'birds' | 'dolphin' | 'diyas')[];
}

export interface GangaRiverbankDistrict {
  slug: string;
  name: BilingualText;
  bank: 'south' | 'north' | 'both';
  bankLabel: BilingualText;
  highlight: BilingualText;
  milestoneId: GangaMilestone['id'];
}

export const MAA_GANGA_META = {
  eyebrow: {
    en: 'Sacred Geography · 445 km Across Bihar',
    hi: 'पावन भूगोल · बिहार में ४४५ किमी की यात्रा',
  },
  title: {
    en: 'Maa Ganga — The Divine Lifeline of Bihar',
    hi: 'माँ गंगा — बिहार की जीवनधारा',
  },
  hindiSubtitle: 'माँ गंगा — बिहार की जीवनधारा',
  introBody: {
    en: 'Entering near Chausa in Buxar and flowing eastward past twelve historic districts to Katihar, the Ganga shapes Bihar’s soil, cities, sanctuaries, and living faith.',
    hi: 'बक्सर के चौसा से बिहार में प्रवेश कर कटिहार तक बारह ऐतिहासिक ज़िलों से बहती हुई गंगा बिहार की मिट्टी, नगरों, अभयारण्यों और जीवंत आस्था को आकार देती है।',
  },
  scrollCue: {
    en: 'Scroll to trace the river from west to east',
    hi: 'पश्चिम से पूर्व तक नदी की धारा के साथ स्क्रॉल करें',
  },
};

export const GANGA_MILESTONES: GangaMilestone[] = [
  {
    id: 'buxar',
    stepNumber: 1,
    name: {
      en: 'Buxar (Chausa)',
      hi: 'बक्सर (चौसा)',
    },
    epigraph: {
      en: 'The Western Gateway · Dawn over Chausa',
      hi: 'पश्चिमी प्रवेश द्वार · चौसा की प्रभात वेला',
    },
    riverTag: {
      en: 'Entry into Bihar · Karamnasa Confluence',
      hi: 'बिहार में प्रवेश · कर्मनाशा संगम',
    },
    timeOfDay: 'dawn',
    timeLabel: {
      en: 'Sunrise · Bhor',
      hi: 'सूर्योदय · भोर',
    },
    culturalNote: {
      en: 'At Chausa, Maa Ganga crosses into Bihar in the soft rose-gold light of dawn. Revered as Siddhashram—the hermitage of Sage Vishwamitra—Buxar’s Ramrekha Ghat has echoed with morning chants and Vedic scholarship for millennia.',
      hi: 'चौसा के समीप प्रातःकाल की अरुणिमा में माँ गंगा बिहार की धरती पर प्रवेश करती हैं। महर्षि विश्वामित्र के सिद्धाश्रम के रूप में पूजित बक्सर का रामरेखा घाट सहस्राब्दियों से वैदिक मंत्रोच्चार का साक्षी रहा है।',
    },
    ecologicalNote: {
      en: 'Wide alluvial sandbars and calm morning eddies mark the river’s entry into the middle Gangetic plain.',
      hi: 'चौड़े जलोढ़ बालू के तट और शांत भोर की लहरें मध्य गंगा के मैदान में नदी के प्रवेश को चिह्नित करती हैं।',
    },
    assetId: 'img-buxar-place-5',
    districtSlugs: ['buxar', 'bhojpur', 'saran'],
    motifs: ['temple', 'diyas', 'birds'],
  },
  {
    id: 'patna',
    stepNumber: 2,
    name: {
      en: 'Patna (Pataliputra)',
      hi: 'पटना (पाटलिपुत्र)',
    },
    epigraph: {
      en: 'Imperial Riverfront · Golden Daylight',
      hi: 'प्राचीन पाटलिपुत्र · स्वर्णिम दिवस',
    },
    riverTag: {
      en: 'Son & Gandak Sangam · Gandhi Ghat',
      hi: 'सोन व गंडक संगम · गांधी घाट',
    },
    timeOfDay: 'daylight',
    timeLabel: {
      en: 'Golden Daylight',
      hi: 'स्वर्णिम दिन',
    },
    culturalNote: {
      en: 'Swelled by the Ghaghara, Son, and Gandak, the Ganga broadens into a vast inland sea along Pataliputra. From the ancient Mauryan embankments to Takht Sri Patna Sahib and the evening lamps of Gandhi Ghat, river and city remain inseparable.',
      hi: 'घाघरा, सोन और गंडक के संगम से विशाल हुई गंगा पाटलिपुत्र के तट पर महासागर-सी विस्तृत हो जाती है। मौर्यकालीन तटबंधों से लेकर तख्त श्री पटना साहिब और गांधी घाट की आरती तक, नगर और नदी एकाकार हैं।',
    },
    ecologicalNote: {
      en: 'The confluence zone enriches the floodplain with Himalayan and Vindhyan sediments.',
      hi: 'यह त्रिवेणी-सदृश संगम हिमालयी और विंध्य क्षेत्र की उपजाऊ मिट्टी से पूरे मैदान को समृद्ध करता है।',
    },
    assetId: 'img-ganga-patna-hero',
    districtSlugs: ['patna', 'vaishali'],
    motifs: ['temple', 'boat', 'diyas'],
  },
  {
    id: 'mokama',
    stepNumber: 3,
    name: {
      en: 'Mokama & Simaria',
      hi: 'मोकामा एवं सिमरिया',
    },
    epigraph: {
      en: 'The Great Crossing & Tal Wetlands',
      hi: 'महान सेतु और टाल की आर्द्रभूमि',
    },
    riverTag: {
      en: 'Rajendra Setu · Kalpavas Tradition',
      hi: 'राजेंद्र सेतु · सिमरिया कल्पवास',
    },
    timeOfDay: 'daylight',
    timeLabel: {
      en: 'Midday Sun',
      hi: 'मध्याह्न प्रकाश',
    },
    culturalNote: {
      en: 'Between Mokama on the south bank and Simaria in Begusarai on the north, the historic Rajendra Setu unites Magadh and Mithila. Each Kartik month, pilgrims gather at Simaria Ghat for Kalpavas while the Mokama Tal blooms into Bihar’s pulse bowl.',
      hi: 'दक्षिण तट पर मोकामा और उत्तर में बेगूसराय के सिमरिया के बीच ऐतिहासिक राजेंद्र सेतु मगध और मिथिला को जोड़ता है। कार्तिक मास में सिमरिया घाट पर कल्पवास की परंपरा और मोकामा टाल की उर्वर भूमि बिहार की जीवनरेखा हैं।',
    },
    ecologicalNote: {
      en: 'Adjacent to the Kanwar Lake flyway, seasonal Tal floodplains shelter winter migratory birds.',
      hi: 'कांवर झील पक्षी मार्ग के समीप, मोकामा टाल की मौसमी आर्द्रभूमि प्रवासी पक्षियों को आश्रय देती है।',
    },
    assetId: 'img-begusarai-place-3',
    districtSlugs: ['samastipur', 'begusarai', 'lakhisarai'],
    motifs: ['boat', 'birds'],
  },
  {
    id: 'munger',
    stepNumber: 4,
    name: {
      en: 'Munger',
      hi: 'मुंगेर',
    },
    epigraph: {
      en: 'Uttarwahini Bend · Copper Sunset',
      hi: 'उत्तरवाहिनी गंगा · ताम्र संध्या',
    },
    riverTag: {
      en: 'Northward Curve · Kastaharni Ghat',
      hi: 'उत्तरवाहिनी मोड़ · कष्टहरणी घाट',
    },
    timeOfDay: 'sunset',
    timeLabel: {
      en: 'Sunset · Godhuli',
      hi: 'सूर्यास्त · गोधूलि',
    },
    culturalNote: {
      en: 'Curving gracefully northward against the rocky spurs of the Kharagpur hills, the Ganga becomes Uttarwahini at Munger—a rare and deeply auspicious turn. Beside the ancient ramparts of Munger Fort, Kastaharni Ghat glows in amber dusk.',
      hi: 'खड़गपुर की पहाड़ियों के सहारे उत्तर की ओर मुड़ती हुई गंगा मुंगेर में दुर्लभ ‘उत्तरवाहिनी’ रूप धारण करती हैं। मुंगेर किले की प्राचीर के नीचे कष्टहरणी घाट गोधूलि की स्वर्णिम आभा में चमक उठता है।',
    },
    ecologicalNote: {
      en: 'Rocky outcrops create deep, slow-moving pools ideal for riverine fish and freshwater turtles.',
      hi: 'चट्टानी तट गहरे और शांत कुंड बनाते हैं, जो मीठे पानी के कछुओं और मत्स्य जीवन के लिए अनुकूल हैं।',
    },
    assetId: 'img-munger-fort',
    districtSlugs: ['munger', 'khagaria'],
    motifs: ['temple', 'boat', 'diyas'],
  },
  {
    id: 'bhagalpur',
    stepNumber: 5,
    name: {
      en: 'Bhagalpur',
      hi: 'भागलपुर',
    },
    epigraph: {
      en: 'Sanctuary of the Gangetic Dolphin',
      hi: 'गांगेय डॉल्फ़िन का पावन आश्रय',
    },
    riverTag: {
      en: 'Vikramshila Sanctuary · Sultanganj',
      hi: 'विक्रमशिला अभयारण्य · सुल्तानगंज',
    },
    timeOfDay: 'sunset',
    timeLabel: {
      en: 'Amber Dusk',
      hi: 'सिंदूरी संध्या',
    },
    culturalNote: {
      en: 'From the sacred island rock of Ajgaibinath at Sultanganj—where Kanwariyas draw holy water—to the ancient university ruins of Vikramshila, Bhagalpur’s riverbanks weave together Tussar silk looms, monastic heritage, and living devotion.',
      hi: 'सुल्तानगंज के अजगैबीनाथ धाम से—जहाँ काँवरिये पवित्र जल भरते हैं—विक्रमशिला महाविहार के अवशेषों तक, भागलपुर के तट रेशम बुनाई, प्राचीन ज्ञान और आस्था का संगम हैं।',
    },
    ecologicalNote: {
      en: 'A 60 km stretch from Sultanganj to Kahalgaon forms the Vikramshila Gangetic Dolphin Sanctuary, protecting India’s National Aquatic Animal (Susu).',
      hi: 'सुल्तानगंज से कहलगांव तक का ६० किमी क्षेत्र विक्रमशिला गांगेय डॉल्फ़िन अभयारण्य है, जो भारत के राष्ट्रीय जलीय जीव ‘सोंस’ का संरक्षण करता है।',
    },
    assetId: 'img-vikramshila-bhagalpur',
    districtSlugs: ['bhagalpur'],
    motifs: ['dolphin', 'temple', 'boat'],
  },
  {
    id: 'katihar',
    stepNumber: 6,
    name: {
      en: 'Katihar (Kursela & Manihari)',
      hi: 'कटिहार (कुरसेला एवं मनिहारी)',
    },
    epigraph: {
      en: 'Kosi Sangam & Eastern Farewell · Evening',
      hi: 'कोसी संगम और पूर्वी विदाई · संध्या आरती',
    },
    riverTag: {
      en: 'Kursela Confluence · Manihari Ghat',
      hi: 'कुरसेला संगम · मनिहारी घाट',
    },
    timeOfDay: 'evening',
    timeLabel: {
      en: 'Evening · Sandhya',
      hi: 'संध्या · रात्रि',
    },
    culturalNote: {
      en: 'At Kursela, the mighty Kosi merges into the Ganga, widening the river before it passes Manihari Ghat. As twilight settles over the eastern plains, earthen diyas drift across the dark teal current, carrying Bihar’s prayers toward the sea.',
      hi: 'कुरसेला में महाकाय कोसी नदी गंगा में विलीन होती है और मनिहारी घाट के समीप धारा अत्यंत विशाल हो जाती है। संध्या के गहरे नीले जल पर तैरते मिट्टी के दीये बिहार की प्रार्थनाओं को सागर की ओर ले जाते हैं।',
    },
    ecologicalNote: {
      en: 'The Kosi–Ganga confluence sustains vast riverine wetlands, flood-pulse fisheries, and winter bird colonies.',
      hi: 'कोसी–गंगा संगम विस्तृत नदीय आर्द्रभूमि, मत्स्य संपदा और शीतकालीन पक्षी आवासों का पोषण करता है।',
    },
    assetId: 'img-katihar-yard',
    districtSlugs: ['katihar'],
    motifs: ['diyas', 'birds', 'boat'],
  },
];

export const GANGA_DISTRICTS: GangaRiverbankDistrict[] = [
  {
    slug: 'buxar',
    name: { en: 'Buxar', hi: 'बक्सर' },
    bank: 'south',
    bankLabel: { en: 'South Bank', hi: 'दक्षिणी तट' },
    highlight: { en: 'Entry at Chausa & Ramrekha Ghat', hi: 'चौसा प्रवेश व रामरेखा घाट' },
    milestoneId: 'buxar',
  },
  {
    slug: 'bhojpur',
    name: { en: 'Bhojpur', hi: 'भोजपुर' },
    bank: 'south',
    bankLabel: { en: 'South Bank', hi: 'दक्षिणी तट' },
    highlight: { en: 'Son–Ganga doab & Arrah–Chhapra bridge', hi: 'सोन–गंगा दोआब व आरा–छपरा सेतु' },
    milestoneId: 'buxar',
  },
  {
    slug: 'saran',
    name: { en: 'Saran', hi: 'सारण' },
    bank: 'north',
    bankLabel: { en: 'North Bank', hi: 'उत्तरी तट' },
    highlight: { en: 'Chirand Neolithic heritage & Sonpur', hi: 'चिरांद नवपाषाण स्थल व सोनपुर' },
    milestoneId: 'buxar',
  },
  {
    slug: 'patna',
    name: { en: 'Patna', hi: 'पटना' },
    bank: 'south',
    bankLabel: { en: 'South Bank', hi: 'दक्षिणी तट' },
    highlight: { en: 'Pataliputra, Gandhi Ghat & Patna Sahib', hi: 'पाटलिपुत्र, गांधी घाट व पटना साहिब' },
    milestoneId: 'patna',
  },
  {
    slug: 'vaishali',
    name: { en: 'Vaishali', hi: 'वैशाली' },
    bank: 'north',
    bankLabel: { en: 'North Bank', hi: 'उत्तरी तट' },
    highlight: { en: 'Gandak confluence at Hajipur', hi: 'हाजीपुर में गंडक संगम' },
    milestoneId: 'patna',
  },
  {
    slug: 'samastipur',
    name: { en: 'Samastipur', hi: 'समस्तीपुर' },
    bank: 'north',
    bankLabel: { en: 'North Bank', hi: 'उत्तरी तट' },
    highlight: { en: 'Vidyapati Dham & Mithila plains', hi: 'विद्यापति धाम व मिथिला मैदान' },
    milestoneId: 'mokama',
  },
  {
    slug: 'begusarai',
    name: { en: 'Begusarai', hi: 'बेगूसराई' },
    bank: 'north',
    bankLabel: { en: 'North Bank', hi: 'उत्तरी तट' },
    highlight: { en: 'Simaria Kalpavas & Kanwar Lake', hi: 'सिमरिया कल्पवास व कांवर झील' },
    milestoneId: 'mokama',
  },
  {
    slug: 'lakhisarai',
    name: { en: 'Lakhisarai', hi: 'लखीसराय' },
    bank: 'south',
    bankLabel: { en: 'South Bank', hi: 'दक्षिणी तट' },
    highlight: { en: 'Surajgarha ghats & Kiul–Harohar basin', hi: 'सूरजगढ़ा घाट व किऊल–हरोहर क्षेत्र' },
    milestoneId: 'mokama',
  },
  {
    slug: 'munger',
    name: { en: 'Munger', hi: 'मुंगेर' },
    bank: 'south',
    bankLabel: { en: 'South Bank', hi: 'दक्षिणी तट' },
    highlight: { en: 'Uttarwahini Ganga bend & Munger Fort', hi: 'उत्तरवाहिनी गंगा व मुंगेर किला' },
    milestoneId: 'munger',
  },
  {
    slug: 'khagaria',
    name: { en: 'Khagaria', hi: 'खगड़िया' },
    bank: 'north',
    bankLabel: { en: 'North Bank', hi: 'उत्तरी तट' },
    highlight: { en: 'Saptadhara floodplain & Kosi delta', hi: 'सप्तधारा मैदान व कोसी डेल्टा' },
    milestoneId: 'munger',
  },
  {
    slug: 'bhagalpur',
    name: { en: 'Bhagalpur', hi: 'भागलपुर' },
    bank: 'both',
    bankLabel: { en: 'Both Banks', hi: 'दोनों तट' },
    highlight: { en: 'Vikramshila Dolphin Sanctuary & Silk City', hi: 'विक्रमशिला डॉल्फ़िन अभयारण्य' },
    milestoneId: 'bhagalpur',
  },
  {
    slug: 'katihar',
    name: { en: 'Katihar', hi: 'कटिहार' },
    bank: 'north',
    bankLabel: { en: 'North Bank', hi: 'उत्तरी तट' },
    highlight: { en: 'Kursela Kosi Sangam & Manihari Ghat', hi: 'कुरसेला संगम व मनिहारी घाट' },
    milestoneId: 'katihar',
  },
];

export const CHHATH_FINALE = {
  eyebrow: {
    en: 'Sandhya Arghya · Living Devotion',
    hi: 'संध्या अर्घ्य · जीवंत आस्था',
  },
  title: {
    en: 'Chhath Puja on the Banks of Maa Ganga',
    hi: 'माँ गंगा के तट पर लोक आस्था का महापर्व छठ',
  },
  body: {
    en: 'As dusk settles across Bihar’s ghats, families stand waist-deep in the sacred waters of the Ganga, offering bamboo soops of thekua, sugarcane, and seasonal fruit to the setting and rising sun. Chhath Puja is an ecological prayer—honouring purity, gratitude, and the unbroken bond between river and community.',
    hi: 'जब बिहार के घाटों पर संध्या उतरती है, तब श्रद्धालु माँ गंगा के पावन जल में खड़े होकर बाँस के सूप में ठेकुआ, ईख और ऋतुफल सजाकर अस्ताचलगामी एवं उदीयमान सूर्य को अर्घ्य देते हैं। छठ पूजा स्वच्छता, कृतज्ञता और नदी व समाज के अटूट संबंध का पर्व है।',
  },
  pledgeTitle: {
    en: 'Aviral Ganga, Nirmal Ganga — Protecting Our Lifeline',
    hi: 'अविरल गंगा, निर्मल गंगा — हमारी जीवनधारा का संरक्षण',
  },
  pledgeBody: {
    en: 'From keeping our ghats plastic-free to safeguarding the endangered Gangetic Dolphin in Bhagalpur, preserving Maa Ganga means preserving Bihar’s ecology, culture, and future generations.',
    hi: 'घाटों को प्लास्टिक-मुक्त रखने से लेकर भागलपुर में लुप्तप्राय गांगेय डॉल्फ़िन के संरक्षण तक—माँ गंगा की रक्षा करना बिहार की संस्कृति, पारिस्थितिकी और भावी पीढ़ियों की रक्षा करना है।',
  },
  assetId: 'img-chhath-puja-bihar',
};
