import type { BilingualText, District, SourceReference } from '@/types';
import { getDistrictSearchableEnrichmentText } from './content/enrichment';

const OFFICIAL_BIHAR_DISTRICT_SOURCE: SourceReference = {
  title: 'Bihar Official District Directory (S3WaaS)',
  organization: 'Government of Bihar / National Informatics Centre',
  url: 'https://bihar.s3waas.gov.in/',
  verifiedDate: '2026-12-07',
};

const DIVISIONS: Record<string, BilingualText> = {
  Purnia: { en: 'Purnia', hi: 'पूर्णिया' },
  Magadh: { en: 'Magadh', hi: 'मगध' },
  Bhagalpur: { en: 'Bhagalpur', hi: 'भागलपुर' },
  Munger: { en: 'Munger', hi: 'मुंगेर' },
  Patna: { en: 'Patna', hi: 'पटना' },
  Darbhanga: { en: 'Darbhanga', hi: 'दरभंगा' },
  Tirhut: { en: 'Tirhut', hi: 'तिरहुत' },
  Saran: { en: 'Saran', hi: 'सारण' },
  Kosi: { en: 'Kosi', hi: 'कोसी' },
};

interface DistrictSeed {
  slug: string;
  en: string;
  hi: string;
  headquarters: BilingualText;
  division: keyof typeof DIVISIONS;
  alternativeNames?: string[];
  relatedChapterSlugs?: string[];
  mediaAssetIds?: string[];
}

const DISTRICT_SEEDS: DistrictSeed[] = [
  {
    slug: 'araria',
    en: 'Araria',
    hi: 'अररिया',
    headquarters: { en: 'Araria', hi: 'अररिया' },
    division: 'Purnia',
    mediaAssetIds: ['img-araria-forbesganj', 'img-araria-place-3'],
  },
  {
    slug: 'arwal',
    en: 'Arwal',
    hi: 'अरवल',
    headquarters: { en: 'Arwal', hi: 'अरवल' },
    division: 'Magadh',
    mediaAssetIds: ['img-arwal-son-river'],
  },
  {
    slug: 'aurangabad',
    en: 'Aurangabad',
    hi: 'औरंगाबाद',
    headquarters: { en: 'Aurangabad', hi: 'औरंगाबाद' },
    division: 'Magadh',
    mediaAssetIds: ['img-aurangabad-place-2', 'img-aurangabad-place-3', 'img-aurangabad-silar'],
  },
  {
    slug: 'banka',
    en: 'Banka',
    hi: 'बांका',
    headquarters: { en: 'Banka', hi: 'बांका' },
    division: 'Bhagalpur',
    relatedChapterSlugs: ['natural-bihar'],
    mediaAssetIds: ['img-banka-mandar-hill', 'img-banka-place-2'],
  },
  {
    slug: 'begusarai',
    en: 'Begusarai',
    hi: 'बेगूसराय',
    headquarters: { en: 'Begusarai', hi: 'बेगूसराय' },
    division: 'Munger',
    relatedChapterSlugs: ['natural-bihar'],
    mediaAssetIds: ['img-kanwar-lake-begusarai', 'img-begusarai-place-3'],
  },
  {
    slug: 'bhagalpur',
    en: 'Bhagalpur',
    hi: 'भागलपुर',
    headquarters: { en: 'Bhagalpur', hi: 'भागलपुर' },
    division: 'Bhagalpur',
    relatedChapterSlugs: [
      'the-land-and-its-people',
      'ancient-knowledge-and-civilization',
      'living-culture',
    ],
    mediaAssetIds: [
      'img-vikramshila-bhagalpur',
      'img-bhagalpur-place-5',
      'img-bhagalpur-place-4',
      'img-manjusha-art',
    ],
  },
  {
    slug: 'bhojpur',
    en: 'Bhojpur',
    hi: 'भोजपुर',
    headquarters: { en: 'Arrah (Ara)', hi: 'आरा' },
    division: 'Patna',
    alternativeNames: ['Ara', 'Arrah'],
    relatedChapterSlugs: ['bihar-today'],
    mediaAssetIds: ['img-bhojpur-place-5', 'img-bhojpur-ara-bridge', 'img-bhojpur-place-2'],
  },
  {
    slug: 'buxar',
    en: 'Buxar',
    hi: 'बक्सर',
    headquarters: { en: 'Buxar', hi: 'बक्सर' },
    division: 'Patna',
    mediaAssetIds: ['img-buxar-place-4', 'img-buxar-place-5', 'img-buxar-station'],
  },
  {
    slug: 'darbhanga',
    en: 'Darbhanga',
    hi: 'दरभंगा',
    headquarters: { en: 'Darbhanga', hi: 'दरभंगा' },
    division: 'Darbhanga',
    relatedChapterSlugs: ['the-land-and-its-people', 'living-culture'],
    mediaAssetIds: ['img-darbhanga-place-5', 'img-darbhanga-place-4', 'img-darbhanga-raj-archive'],
  },
  {
    slug: 'east-champaran',
    en: 'East Champaran',
    hi: 'पूर्वी चंपारण',
    headquarters: { en: 'Motihari', hi: 'मोतिहारी' },
    division: 'Tirhut',
    alternativeNames: ['Purvi Champaran', 'Motihari'],
    mediaAssetIds: [
      'img-east-champaran-motihari',
      'img-east-champaran-place-2',
      'img-east-champaran-place-5',
    ],
  },
  {
    slug: 'gaya',
    en: 'Gaya Ji',
    hi: 'गया जी',
    headquarters: { en: 'Gaya Ji (Gaya)', hi: 'गया जी (गया)' },
    division: 'Magadh',
    alternativeNames: ['Gaya', 'गया'],
    relatedChapterSlugs: ['discover-bihar', 'the-land-of-enlightenment', 'bihar-today'],
    mediaAssetIds: ['img-mahabodhi-bodhgaya', 'img-gaya-place-3', 'img-gaya-place-4'],
  },
  {
    slug: 'gopalganj',
    en: 'Gopalganj',
    hi: 'गोपालगंज',
    headquarters: { en: 'Gopalganj', hi: 'गोपालगंज' },
    division: 'Saran',
    mediaAssetIds: ['img-gopalganj-place-2', 'img-gopalganj-thawe'],
  },
  {
    slug: 'jamui',
    en: 'Jamui',
    hi: 'जमुई',
    headquarters: { en: 'Jamui', hi: 'जमुई' },
    division: 'Munger',
    relatedChapterSlugs: ['the-land-of-enlightenment'],
    mediaAssetIds: ['img-jamui-place-2', 'img-jamui-hill', 'img-jamui-place-4'],
  },
  {
    slug: 'jehanabad',
    en: 'Jehanabad',
    hi: 'जहानाबाद',
    headquarters: { en: 'Jehanabad', hi: 'जहानाबाद' },
    division: 'Magadh',
    relatedChapterSlugs: ['timeless-architecture'],
    mediaAssetIds: ['img-jehanabad-barabar', 'img-jehanabad-place-3', 'img-jehanabad-place-2'],
  },
  {
    slug: 'kaimur',
    en: 'Kaimur',
    hi: 'कैमूर',
    headquarters: { en: 'Bhabua', hi: 'भभुआ' },
    division: 'Patna',
    alternativeNames: ['Bhabua'],
    relatedChapterSlugs: ['timeless-architecture', 'natural-bihar'],
    mediaAssetIds: ['img-kaimur-place-2', 'img-kaimur-place-4', 'img-kaimur-agriculture'],
  },
  {
    slug: 'katihar',
    en: 'Katihar',
    hi: 'कटिहार',
    headquarters: { en: 'Katihar', hi: 'कटिहार' },
    division: 'Purnia',
    mediaAssetIds: ['img-katihar-yard', 'img-katihar-place-2'],
  },
  {
    slug: 'khagaria',
    en: 'Khagaria',
    hi: 'खगड़िया',
    headquarters: { en: 'Khagaria', hi: 'खगड़िया' },
    division: 'Munger',
    mediaAssetIds: ['img-khagaria-place-2'],
  },
  {
    slug: 'kishanganj',
    en: 'Kishanganj',
    hi: 'किशनगंज',
    headquarters: { en: 'Kishanganj', hi: 'किशनगंज' },
    division: 'Purnia',
    mediaAssetIds: ['img-kishanganj-place-2', 'img-kishanganj-town'],
  },
  {
    slug: 'lakhisarai',
    en: 'Lakhisarai',
    hi: 'लखीसराय',
    headquarters: { en: 'Lakhisarai', hi: 'लखीसराय' },
    division: 'Munger',
    mediaAssetIds: ['img-lakhisarai-place-2', 'img-lakhisarai-place-4', 'img-lakhisarai-place-3'],
  },
  {
    slug: 'madhepura',
    en: 'Madhepura',
    hi: 'मधेपुरा',
    headquarters: { en: 'Madhepura', hi: 'मधेपुरा' },
    division: 'Kosi',
    mediaAssetIds: ['img-madhepura-place-2', 'img-madhepura-station'],
  },
  {
    slug: 'madhubani',
    en: 'Madhubani',
    hi: 'मधुबनी',
    headquarters: { en: 'Madhubani', hi: 'मधुबनी' },
    division: 'Darbhanga',
    relatedChapterSlugs: ['living-culture'],
    mediaAssetIds: ['img-madhubani-place-2', 'img-madhubani-place-4', 'img-madhubani-painting'],
  },
  {
    slug: 'munger',
    en: 'Munger',
    hi: 'मुंगेर',
    headquarters: { en: 'Munger', hi: 'मुंगेर' },
    division: 'Munger',
    alternativeNames: ['Monghyr'],
    relatedChapterSlugs: ['timeless-architecture'],
    mediaAssetIds: ['img-munger-fort', 'img-munger-place-5'],
  },
  {
    slug: 'muzaffarpur',
    en: 'Muzaffarpur',
    hi: 'मुजफ्फरपुर',
    headquarters: { en: 'Muzaffarpur', hi: 'मुजफ्फरपुर' },
    division: 'Tirhut',
    relatedChapterSlugs: ['the-land-and-its-people', 'bihar-today'],
    mediaAssetIds: [
      'img-muzaffarpur-place-2',
      'img-muzaffarpur-place-3',
      'img-muzaffarpur-junction',
    ],
  },
  {
    slug: 'nalanda',
    en: 'Nalanda',
    hi: 'नालंदा',
    headquarters: { en: 'Bihar Sharif', hi: 'बिहार शरीफ' },
    division: 'Patna',
    alternativeNames: ['Bihar Sharif', 'Biharsharif'],
    relatedChapterSlugs: [
      'discover-bihar',
      'ancient-knowledge-and-civilization',
      'the-land-of-enlightenment',
    ],
    mediaAssetIds: ['img-nalanda-mahavihara', 'img-nalanda-place-5', 'img-rajgir-vaibhar-hills'],
  },
  {
    slug: 'nawada',
    en: 'Nawada',
    hi: 'नवादा',
    headquarters: { en: 'Nawada', hi: 'नवादा' },
    division: 'Magadh',
    relatedChapterSlugs: ['natural-bihar'],
    mediaAssetIds: ['img-kakolat-waterfall-nawada', 'img-nawada-place-2'],
  },
  {
    slug: 'patna',
    en: 'Patna',
    hi: 'पटना',
    headquarters: { en: 'Patna', hi: 'पटना' },
    division: 'Patna',
    alternativeNames: ['Pataliputra'],
    relatedChapterSlugs: [
      'discover-bihar',
      'ancient-knowledge-and-civilization',
      'the-land-of-enlightenment',
      'bihar-today',
    ],
    mediaAssetIds: [
      'img-golghar-patna',
      'img-patna-sahib',
      'img-ganga-patna-hero',
      'img-marine-drive-patna',
    ],
  },
  {
    slug: 'purnia',
    en: 'Purnia',
    hi: 'पूर्णिया',
    headquarters: { en: 'Purnia', hi: 'पूर्णिया' },
    division: 'Purnia',
    alternativeNames: ['Purnea'],
    relatedChapterSlugs: ['the-land-and-its-people', 'bihar-today'],
    mediaAssetIds: ['img-purnia-university'],
  },
  {
    slug: 'rohtas',
    en: 'Rohtas',
    hi: 'रोहतास',
    headquarters: { en: 'Sasaram', hi: 'सासाराम' },
    division: 'Patna',
    alternativeNames: ['Sasaram'],
    relatedChapterSlugs: ['timeless-architecture'],
    mediaAssetIds: [
      'img-rohtas-place-2',
      'img-rohtas-place-3',
      'img-rohtas-place-5',
      'img-rohtas-place-4',
    ],
  },
  {
    slug: 'saharsa',
    en: 'Saharsa',
    hi: 'सहरसा',
    headquarters: { en: 'Saharsa', hi: 'सहरसा' },
    division: 'Kosi',
    mediaAssetIds: ['img-saharsa-place-2', 'img-saharsa-place-4', 'img-saharsa-place-5'],
  },
  {
    slug: 'samastipur',
    en: 'Samastipur',
    hi: 'समस्तीपुर',
    headquarters: { en: 'Samastipur', hi: 'समस्तीपुर' },
    division: 'Darbhanga',
    mediaAssetIds: ['img-samastipur-place-2', 'img-samastipur-field'],
  },
  {
    slug: 'saran',
    en: 'Saran',
    hi: 'सारण',
    headquarters: { en: 'Chhapra', hi: 'छपरा' },
    division: 'Saran',
    alternativeNames: ['Chapra', 'Chhapra'],
    relatedChapterSlugs: ['living-culture'],
    mediaAssetIds: [
      'img-saran-place-2',
      'img-sonpur-fair-archive',
      'img-saran-place-5',
      'img-saran-gautam-asthan',
    ],
  },
  {
    slug: 'sheikhpura',
    en: 'Sheikhpura',
    hi: 'शेखपुरा',
    headquarters: { en: 'Sheikhpura', hi: 'शेखपुरा' },
    division: 'Munger',
    mediaAssetIds: ['img-sheikhpura-hill'],
  },
  {
    slug: 'sheohar',
    en: 'Sheohar',
    hi: 'शिवहर',
    headquarters: { en: 'Sheohar', hi: 'शिवहर' },
    division: 'Tirhut',
    mediaAssetIds: ['img-sheohar-temple'],
  },
  {
    slug: 'sitamarhi',
    en: 'Sitamarhi',
    hi: 'सीतामढ़ी',
    headquarters: { en: 'Dumra', hi: 'डुमरा' },
    division: 'Tirhut',
    alternativeNames: ['Dumra'],
    mediaAssetIds: ['img-sitamarhi-place-2', 'img-sitamarhi-janaki-kund'],
  },
  {
    slug: 'siwan',
    en: 'Siwan',
    hi: 'सिवान',
    headquarters: { en: 'Siwan', hi: 'सिवान' },
    division: 'Saran',
    mediaAssetIds: ['img-siwan-paddy', 'img-siwan-place-2'],
  },
  {
    slug: 'supaul',
    en: 'Supaul',
    hi: 'सुपौल',
    headquarters: { en: 'Supaul', hi: 'सुपौल' },
    division: 'Kosi',
    mediaAssetIds: ['img-supaul-station'],
  },
  {
    slug: 'vaishali',
    en: 'Vaishali',
    hi: 'वैशाली',
    headquarters: { en: 'Hajipur', hi: 'हाजीपुर' },
    division: 'Tirhut',
    alternativeNames: ['Hajipur'],
    relatedChapterSlugs: ['discover-bihar', 'ancient-knowledge-and-civilization'],
    mediaAssetIds: ['img-vaishali-stupa-pillar', 'img-vaishali-place-4', 'img-vaishali-place-3'],
  },
  {
    slug: 'west-champaran',
    en: 'West Champaran',
    hi: 'पश्चिम चंपारण',
    headquarters: { en: 'Bettiah', hi: 'बेतिया' },
    division: 'Tirhut',
    alternativeNames: ['Paschim Champaran', 'Bettiah'],
    relatedChapterSlugs: ['natural-bihar'],
    mediaAssetIds: [
      'img-west-champaran-place-3',
      'img-west-champaran-place-4',
      'img-west-champaran-bettiah',
    ],
  },
];

export const DISTRICTS: District[] = DISTRICT_SEEDS.map((seed) => ({
  id: `district-${seed.slug}`,
  slug: seed.slug,
  name: {
    en: seed.en,
    hi: seed.hi,
  },
  alternativeNames: seed.alternativeNames ?? [],
  headquarters: seed.headquarters,
  division: DIVISIONS[seed.division] ?? null,
  description: null,
  coordinates: null,
  boundaryRef: '/assets/geo/boundaries/bihar-districts.geojson',
  heritageLocations: [],
  naturalAttractions: [],
  culturalInfo: null,
  relatedChapterSlugs: seed.relatedChapterSlugs ?? [],
  mediaAssetIds: seed.mediaAssetIds ?? [],
  sources: [OFFICIAL_BIHAR_DISTRICT_SOURCE],
  verificationStatus: 'pending_verification',
}));

export function getDistrictBySlug(slug: string): District | undefined {
  return DISTRICTS.find((district) => district.slug === slug);
}

export function searchDistricts(query: string): District[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return DISTRICTS;
  }

  return DISTRICTS.filter((district) => {
    const matchesEnglish = district.name.en.toLowerCase().includes(normalized);
    const matchesHindi = district.name.hi.toLowerCase().includes(normalized);
    const matchesSlug = district.slug.toLowerCase().includes(normalized);
    const matchesAlt = district.alternativeNames.some((alt) =>
      alt.toLowerCase().includes(normalized),
    );
    const matchesHq =
      district.headquarters !== null &&
      (district.headquarters.en.toLowerCase().includes(normalized) ||
        district.headquarters.hi.toLowerCase().includes(normalized));
    const matchesEnrichment = getDistrictSearchableEnrichmentText(district.slug).includes(
      normalized,
    );

    return (
      matchesEnglish ||
      matchesHindi ||
      matchesSlug ||
      matchesAlt ||
      matchesHq ||
      matchesEnrichment
    );
  });
}
