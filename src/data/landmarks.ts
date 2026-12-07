import type { BilingualText } from '@/types';

export type LandmarkCategory = 'heritage' | 'spiritual' | 'nature' | 'culture';

export interface VerifiedLandmark {
  id: string;
  districtId: string;
  districtSlug: string;
  name: BilingualText;
  category: LandmarkCategory;
  longitude: number;
  latitude: number;
  coordinateSource: string;
  coordinateVerificationStatus: 'verified';
  description: BilingualText;
  assetIds: string[];
  officialReferenceUrl: string;
  relatedChapterSlug: string;
  verificationDate: string;
  boundaryNote?: string;
}

export const LANDMARKS: VerifiedLandmark[] = [
  {
    id: 'lm-nalanda-mahavihara',
    districtId: 'district-nalanda',
    districtSlug: 'nalanda',
    name: { en: 'Nalanda Mahavihara', hi: 'नालंदा महाविहार' },
    category: 'heritage',
    longitude: 85.443828,
    latitude: 25.136797,
    coordinateSource: 'Wikidata Q216243 (P625)',
    coordinateVerificationStatus: 'verified',
    description: {
      en: 'UNESCO World Heritage archaeological remains of the ancient monastic and scholastic institution of Nalanda.',
      hi: 'प्राचीन नालंदा महाविहार के यूनेस्को विश्व विरासत पुरातात्विक अवशेष।',
    },
    assetIds: ['img-nalanda-mahavihara'],
    officialReferenceUrl: 'https://whc.unesco.org/en/list/1502/',
    relatedChapterSlug: 'ancient-knowledge-and-civilization',
    verificationDate: '2026-12-07',
  },
  {
    id: 'lm-mahabodhi-temple',
    districtId: 'district-gaya',
    districtSlug: 'gaya',
    name: { en: 'Mahabodhi Temple Complex', hi: 'महाबोधि मंदिर परिसर' },
    category: 'spiritual',
    longitude: 84.9913,
    latitude: 24.696,
    coordinateSource: 'Wikipedia GeoData (Mahabodhi_Temple)',
    coordinateVerificationStatus: 'verified',
    description: {
      en: 'UNESCO World Heritage site in Bodh Gaya marking the sacred place associated with the enlightenment of Gautama Buddha.',
      hi: 'बोधगया स्थित यूनेस्को विश्व विरासत स्थल, जो भगवान बुद्ध की बोधि प्राप्ति से जुड़ा है।',
    },
    assetIds: ['img-mahabodhi-bodhgaya'],
    officialReferenceUrl: 'https://whc.unesco.org/en/list/1056/',
    relatedChapterSlug: 'the-land-of-enlightenment',
    verificationDate: '2026-12-07',
  },
  {
    id: 'lm-vikramshila',
    districtId: 'district-bhagalpur',
    districtSlug: 'bhagalpur',
    name: { en: 'Vikramshila Mahavihara', hi: 'विक्रमशिला महाविहार' },
    category: 'heritage',
    longitude: 87.2867,
    latitude: 25.3244,
    coordinateSource: 'Wikidata Q1634624 (P625)',
    coordinateVerificationStatus: 'verified',
    description: {
      en: 'Excavated remains of the Pala-era center of learning at Antichak in Bhagalpur district.',
      hi: 'भागलपुर ज़िले के अंतीचक में पालकालीन शिक्षा केंद्र विक्रमशिला के उत्खनित अवशेष।',
    },
    assetIds: ['img-vikramshila-bhagalpur'],
    officialReferenceUrl: 'https://asi.nic.in/',
    relatedChapterSlug: 'ancient-knowledge-and-civilization',
    verificationDate: '2026-12-07',
  },
  {
    id: 'lm-golghar',
    districtId: 'district-patna',
    districtSlug: 'patna',
    name: { en: 'Golghar', hi: 'गोलघर' },
    category: 'heritage',
    longitude: 85.139448,
    latitude: 25.620337,
    coordinateSource: 'Wikipedia GeoData (Golghar)',
    coordinateVerificationStatus: 'verified',
    description: {
      en: 'Historic 18th-century beehive-shaped granary monument in Patna overlooking the Ganga.',
      hi: 'पटना में गंगा तट के निकट स्थित 18वीं शताब्दी का ऐतिहासिक गोलघर स्मारक।',
    },
    assetIds: ['img-golghar-patna'],
    officialReferenceUrl: 'https://tourism.bihar.gov.in/',
    relatedChapterSlug: 'timeless-architecture',
    verificationDate: '2026-12-07',
  },
  {
    id: 'lm-patna-sahib',
    districtId: 'district-patna',
    districtSlug: 'patna',
    name: { en: 'Takht Sri Patna Sahib', hi: 'तख़्त श्री पटना साहिब' },
    category: 'spiritual',
    longitude: 85.230002,
    latitude: 25.595983,
    coordinateSource: 'Wikipedia GeoData (Takht_Sri_Patna_Sahib)',
    coordinateVerificationStatus: 'verified',
    description: {
      en: 'Revered Sikh Takht in Patna marking the birthplace of Guru Gobind Singh Ji.',
      hi: 'पटना में स्थित पवित्र सिख तख़्त, जो गुरु गोबिंद सिंह जी का जन्मस्थान है।',
    },
    assetIds: ['img-patna-sahib'],
    officialReferenceUrl: 'https://tourism.bihar.gov.in/',
    relatedChapterSlug: 'the-land-of-enlightenment',
    verificationDate: '2026-12-07',
  },
  {
    id: 'lm-munger-fort',
    districtId: 'district-munger',
    districtSlug: 'munger',
    name: { en: 'Munger Fort', hi: 'मुंगेर किला' },
    category: 'heritage',
    longitude: 86.4658,
    latitude: 25.3803,
    coordinateSource: 'Wikidata Q12062183 (P625)',
    coordinateVerificationStatus: 'verified',
    description: {
      en: 'Historic fort complex situated along a bend of the Ganga River in Munger.',
      hi: 'मुंगेर में गंगा नदी के मोड़ पर स्थित ऐतिहासिक दुर्ग परिसर।',
    },
    assetIds: ['img-munger-fort'],
    officialReferenceUrl: 'https://munger.nic.in/',
    relatedChapterSlug: 'timeless-architecture',
    verificationDate: '2026-12-07',
  },
  {
    id: 'lm-sher-shah-suri',
    districtId: 'district-rohtas',
    districtSlug: 'rohtas',
    name: { en: 'Tomb of Sher Shah Suri', hi: 'शेरशाह सूरी का मकबरा' },
    category: 'heritage',
    longitude: 84.0092,
    latitude: 24.9481,
    coordinateSource: 'Wikipedia GeoData (Tomb_of_Sher_Shah_Suri)',
    coordinateVerificationStatus: 'verified',
    description: {
      en: '16th-century Indo-Islamic sandstone mausoleum set within an artificial lake in Sasaram.',
      hi: 'सासाराम में कृत्रिम सरोवर के मध्य स्थित 16वीं शताब्दी का भव्य बलुआ पत्थर मकबरा।',
    },
    assetIds: ['img-sher-shah-suri-sasaram'],
    officialReferenceUrl: 'https://asi.nic.in/',
    relatedChapterSlug: 'timeless-architecture',
    verificationDate: '2026-12-07',
  },
  {
    id: 'lm-vaishali-stupa',
    districtId: 'district-vaishali',
    districtSlug: 'vaishali',
    name: { en: 'Vaishali & Ashoka Pillar', hi: 'वैशाली एवं अशोक स्तंभ' },
    category: 'heritage',
    longitude: 85.109,
    latitude: 26.0137,
    coordinateSource: 'Wikipedia GeoData (Vaishali_(ancient_city))',
    coordinateVerificationStatus: 'verified',
    description: {
      en: 'Ancient archaeological precinct of Vaishali associated with early republics, Ananda Stupa, and the Ashoka Pillar.',
      hi: 'प्राचीन वैशाली गणराज्य, आनंद स्तूप और अशोक स्तंभ से जुड़ा पुरातात्विक क्षेत्र।',
    },
    assetIds: ['img-vaishali-stupa-pillar'],
    officialReferenceUrl: 'https://asi.nic.in/',
    relatedChapterSlug: 'ancient-knowledge-and-civilization',
    verificationDate: '2026-12-07',
    boundaryNote:
      'Coordinates sit near the northern Vaishali–Muzaffarpur border in the Census 2011 shapefile.',
  },
  {
    id: 'lm-kakolat-waterfall',
    districtId: 'district-nawada',
    districtSlug: 'nawada',
    name: { en: 'Kakolat Waterfall', hi: 'ककोलत जलप्रपात' },
    category: 'nature',
    longitude: 85.628333,
    latitude: 24.699722,
    coordinateSource: 'Wikidata Q38316 (P625)',
    coordinateVerificationStatus: 'verified',
    description: {
      en: 'Natural waterfall set in the forested hills of Nawada district.',
      hi: 'नवादा ज़िले की पहाड़ियों में स्थित प्राकृतिक जलप्रपात।',
    },
    assetIds: ['img-kakolat-waterfall-nawada'],
    officialReferenceUrl: 'https://tourism.bihar.gov.in/',
    relatedChapterSlug: 'natural-bihar',
    verificationDate: '2026-12-07',
  },
  {
    id: 'lm-kanwar-lake',
    districtId: 'district-begusarai',
    districtSlug: 'begusarai',
    name: { en: 'Kanwar Lake (Kabar Taal)', hi: 'कांवर झील (कबर ताल)' },
    category: 'nature',
    longitude: 86.14,
    latitude: 25.61,
    coordinateSource: 'Wikipedia GeoData (Kanwar_Lake_Bird_Sanctuary)',
    coordinateVerificationStatus: 'verified',
    description: {
      en: 'Ramsar-designated freshwater oxbow wetland and bird sanctuary in Begusarai district.',
      hi: 'बेगूसराय ज़िले में स्थित रामसर आर्द्रभूमि और पक्षी अभयारण्य।',
    },
    assetIds: ['img-kanwar-lake-begusarai'],
    officialReferenceUrl: 'https://state.bihar.gov.in/forest/',
    relatedChapterSlug: 'natural-bihar',
    verificationDate: '2026-12-07',
  },
];

export function getLandmarksByCategory(category: LandmarkCategory | 'all'): VerifiedLandmark[] {
  if (category === 'all') return LANDMARKS;
  return LANDMARKS.filter((lm) => lm.category === category);
}

export function getLandmarkById(id: string): VerifiedLandmark | undefined {
  return LANDMARKS.find((lm) => lm.id === id);
}
