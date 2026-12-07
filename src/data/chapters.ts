import type { Chapter } from '@/types';

export const CHAPTERS: Chapter[] = [
  {
    id: 'discover-bihar',
    slug: 'discover-bihar',
    sequence: '01',
    title: {
      en: 'Discover Bihar',
      hi: 'बिहार को जानें',
    },
    subtitle: {
      en: 'An introduction to the living heart of eastern India',
      hi: 'पूर्वी भारत के जीवंत केंद्र का परिचय',
    },
    description: {
      en: 'An opening documentary overview of Bihar across its 38 administrative districts, tracing how river plains, ancient scholarship, and living communities shape the state today.',
      hi: 'बिहार के सभी 38 प्रशासनिक ज़िलों का प्रारंभिक वृत्तचित्र परिचय—नदी मैदानों, प्राचीन ज्ञान-परंपरा और जीवंत समाज की झलक।',
    },
    relatedDistrictSlugs: ['patna', 'nalanda', 'gaya', 'vaishali'],
    assetIds: ['img-ganga-patna-hero', 'img-golghar-patna'],
    sources: [
      {
        title: 'Government of Bihar Official Portal',
        organization: 'Government of Bihar',
        url: 'https://state.bihar.gov.in/',
        verifiedDate: '2026-12-07',
      },
    ],
    verificationStatus: 'verified',
    cameraConfig: { position: [0, 12, 24], target: [0, 0, 0], fov: 45 },
    audioConfig: { trackAssetId: null, ambientLabel: null },
  },
  {
    id: 'the-land-and-its-people',
    slug: 'the-land-and-its-people',
    sequence: '02',
    title: {
      en: 'The Land and Its People',
      hi: 'भूमि और जनजीवन',
    },
    subtitle: {
      en: 'Gangetic plains, fertile basins, and regional diversity',
      hi: 'गंगा के मैदान, उपजाऊ क्षेत्र और क्षेत्रीय विविधता',
    },
    description: {
      en: 'Explores the geography of the Ganga basin, northern floodplains, and southern plateaus alongside the languages and everyday livelihoods across Bihar.',
      hi: 'गंगा बेसिन, उत्तरी बाढ़ के मैदानों और दक्षिणी पठारी क्षेत्रों के भूगोल तथा बिहार की भाषाओं और जनजीवन का अध्ययन।',
    },
    relatedDistrictSlugs: ['bhagalpur', 'muzaffarpur', 'darbhanga', 'purnia'],
    assetIds: ['img-kaimur-agriculture', 'geo-bihar-districts-boundary'],
    sources: [
      {
        title: 'Bihar District Portals (S3WaaS)',
        organization: 'National Informatics Centre / Government of Bihar',
        url: 'https://bihar.s3waas.gov.in/',
        verifiedDate: '2026-12-07',
      },
    ],
    verificationStatus: 'verified',
    cameraConfig: { position: [4, 16, 20], target: [0, 0, 0], fov: 42 },
    audioConfig: { trackAssetId: null, ambientLabel: null },
  },
  {
    id: 'ancient-knowledge-and-civilization',
    slug: 'ancient-knowledge-and-civilization',
    sequence: '03',
    title: {
      en: 'Ancient Knowledge and Civilization',
      hi: 'प्राचीन ज्ञान और सभ्यता',
    },
    subtitle: {
      en: 'Centers of learning, governance, and early republics',
      hi: 'अध्ययन, शासन और प्राचीन गणराज्यों के केंद्र',
    },
    description: {
      en: 'Documents the historical legacy of Nalanda Mahavihara, ancient Pataliputra, and Vaishali, grounded in archaeological and UNESCO heritage records.',
      hi: 'पुरातत्व और यूनेस्को विरासत अभिलेखों पर आधारित नालंदा महाविहार, प्राचीन पाटलिपुत्र और वैशाली की ऐतिहासिक विरासत।',
    },
    relatedDistrictSlugs: ['nalanda', 'patna', 'vaishali', 'bhagalpur'],
    assetIds: ['img-nalanda-mahavihara', 'vid-rajgir-ajatsatru-stupa', 'img-vikramshila-bhagalpur'],
    sources: [
      {
        title: 'Archaeological Site of Nalanda Mahavihara',
        organization: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1502/',
        verifiedDate: '2026-12-07',
      },
    ],
    verificationStatus: 'verified',
    cameraConfig: { position: [-6, 8, 18], target: [0, 1, 0], fov: 40 },
    audioConfig: { trackAssetId: null, ambientLabel: null },
  },
  {
    id: 'the-land-of-enlightenment',
    slug: 'the-land-of-enlightenment',
    sequence: '04',
    title: {
      en: 'The Land of Enlightenment',
      hi: 'ज्ञान और बोधि की भूमि',
    },
    subtitle: {
      en: 'Spiritual traditions rooted in Bodh Gaya, Rajgir, and Pawapuri',
      hi: 'बोधगया, राजगीर और पावापुरी में निहित आध्यात्मिक परंपराएँ',
    },
    description: {
      en: 'Traces the sacred heritage of Buddhism, Jainism, and Sikhism across Bodh Gaya, Rajgir, Pawapuri, and Patna Sahib using verified institutional sources.',
      hi: 'सत्यापित संस्थागत स्रोतों के माध्यम से बोधगया, राजगीर, पावापुरी और पटना साहिब में बौद्ध, जैन और सिख परंपराओं की विरासत।',
    },
    relatedDistrictSlugs: ['gaya', 'nalanda', 'patna', 'jamui'],
    assetIds: ['img-mahabodhi-bodhgaya', 'img-vaishali-stupa-pillar', 'img-rajgir-vaibhar-hills'],
    sources: [
      {
        title: 'Mahabodhi Temple Complex at Bodh Gaya',
        organization: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1056/',
        verifiedDate: '2026-12-07',
      },
    ],
    verificationStatus: 'verified',
    cameraConfig: { position: [0, 6, 15], target: [0, 1.5, 0], fov: 38 },
    audioConfig: { trackAssetId: null, ambientLabel: null },
  },
  {
    id: 'timeless-architecture',
    slug: 'timeless-architecture',
    sequence: '05',
    title: {
      en: 'Timeless Architecture',
      hi: 'कालजयी स्थापत्य कला',
    },
    subtitle: {
      en: 'Stone, brick, and Indo-Islamic monuments across centuries',
      hi: 'सदियों में विकसित पाषाण, ईंट और इंडो-इस्लामिक स्मारक',
    },
    description: {
      en: 'Examines monumental architecture including the Tomb of Sher Shah Suri in Sasaram, Barabar Caves in Jehanabad, and historic forts across the state.',
      hi: 'सासाराम स्थित शेरशाह सूरी का मकबरा, जहानाबाद की बराबर गुफाएँ और राज्य के ऐतिहासिक दुर्गों के स्थापत्य का दस्तावेज़ीकरण।',
    },
    relatedDistrictSlugs: ['rohtas', 'jehanabad', 'kaimur', 'munger'],
    assetIds: [
      'img-sher-shah-suri-sasaram',
      'img-golghar-patna',
      'img-munger-fort',
      'img-darbhanga-raj-archive',
    ],
    sources: [
      {
        title: 'Bihar Tourism Heritage Directory',
        organization: 'Department of Tourism, Government of Bihar',
        url: 'https://tourism.bihar.gov.in/',
        verifiedDate: '2026-12-07',
      },
    ],
    verificationStatus: 'verified',
    cameraConfig: { position: [5, 7, 16], target: [0, 1, 0], fov: 40 },
    audioConfig: { trackAssetId: null, ambientLabel: null },
  },
  {
    id: 'natural-bihar',
    slug: 'natural-bihar',
    sequence: '06',
    title: {
      en: 'Natural Bihar',
      hi: 'प्राकृतिक बिहार',
    },
    subtitle: {
      en: 'Forests, waterfalls, wetlands, and wildlife sanctuaries',
      hi: 'वन, जलप्रपात, आर्द्रभूमि और वन्यजीव अभयारण्य',
    },
    description: {
      en: 'Highlights verified natural landscapes including Valmiki Tiger Reserve in West Champaran, Kaimur hills, and Kanwar Lake wetland ecosystems.',
      hi: 'पश्चिम चम्पारण स्थित वाल्मीकि टाइगर रिजर्व, कैमूर की पहाड़ियों और कांवर झील आर्द्रभूमि पारिस्थितिकी तंत्र का परिचय।',
    },
    relatedDistrictSlugs: ['west-champaran', 'kaimur', 'begusarai', 'nawada', 'banka'],
    assetIds: [
      'img-kanwar-lake-begusarai',
      'img-kakolat-waterfall-nawada',
      'img-banka-mandar-hill',
    ],
    sources: [
      {
        title: 'Department of Environment, Forest and Climate Change',
        organization: 'Government of Bihar',
        url: 'https://state.bihar.gov.in/forest/',
        verifiedDate: '2026-12-07',
      },
    ],
    verificationStatus: 'verified',
    cameraConfig: { position: [-8, 10, 22], target: [0, 0, 0], fov: 45 },
    audioConfig: { trackAssetId: null, ambientLabel: null },
  },
  {
    id: 'living-culture',
    slug: 'living-culture',
    sequence: '07',
    title: {
      en: 'Living Culture',
      hi: 'जीवंत संस्कृति',
    },
    subtitle: {
      en: 'Mithila painting, folk traditions, festivals, and crafts',
      hi: 'मिथिला चित्रकला, लोक परंपराएँ, पर्व और हस्तशिल्प',
    },
    description: {
      en: 'Celebrates living artistic traditions—from Madhubani (Mithila) art and Bhagalpuri silk weaving to Chhath Puja and regional folk music.',
      hi: 'मधुबनी (मिथिला) चित्रकला और भागलपुरी रेशम बुनाई से लेकर छठ पूजा और क्षेत्रीय लोक संगीत तक की जीवंत कला परंपराएँ।',
    },
    relatedDistrictSlugs: ['madhubani', 'bhagalpur', 'darbhanga', 'saran'],
    assetIds: [
      'img-madhubani-painting',
      'img-manjusha-art',
      'img-tikuli-art',
      'img-chhath-puja-bihar',
    ],
    sources: [
      {
        title: 'Bihar Tourism Culture & Heritage',
        organization: 'Department of Tourism, Government of Bihar',
        url: 'https://tourism.bihar.gov.in/',
        verifiedDate: '2026-12-07',
      },
    ],
    verificationStatus: 'verified',
    cameraConfig: { position: [0, 5, 14], target: [0, 0, 0], fov: 40 },
    audioConfig: { trackAssetId: null, ambientLabel: null },
  },
  {
    id: 'bihar-today',
    slug: 'bihar-today',
    sequence: '08',
    title: {
      en: 'Bihar Today',
      hi: 'आज का बिहार',
    },
    subtitle: {
      en: 'Contemporary civic life, education, and future horizons',
      hi: 'समकालीन नागरिक जीवन, शिक्षा और भविष्य के क्षितिज',
    },
    description: {
      en: 'Looks at contemporary Bihar—modern infrastructure, civic institutions, and the communities carrying heritage forward into the twenty-first century.',
      hi: 'समकालीन बिहार—आधुनिक आधारभूत संरचना, नागरिक संस्थानों और 21वीं सदी में विरासत को आगे बढ़ाने वाले समाज की झलक।',
    },
    relatedDistrictSlugs: ['patna', 'muzaffarpur', 'gaya', 'purnia'],
    assetIds: ['img-marine-drive-patna'],
    sources: [
      {
        title: 'Government of Bihar Official Portal',
        organization: 'Government of Bihar',
        url: 'https://state.bihar.gov.in/',
        verifiedDate: '2026-12-07',
      },
    ],
    verificationStatus: 'verified',
    cameraConfig: { position: [0, 14, 26], target: [0, 0, 0], fov: 45 },
    audioConfig: { trackAssetId: null, ambientLabel: null },
  },
];

export function getChapterBySlug(slug: string): Chapter | undefined {
  return CHAPTERS.find((chapter) => chapter.slug === slug);
}
