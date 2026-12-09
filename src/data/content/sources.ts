import type { ContentSource } from '@/types/content';

export const CONTENT_SOURCES: Record<string, ContentSource> = {
  'src-bihar-portal': {
    id: 'src-bihar-portal',
    institution: 'Government of Bihar',
    title: 'State Portal of Bihar — Profile & Administration',
    url: 'https://state.bihar.gov.in/',
    accessDate: '2026-12-07',
    supportedClaim: 'Official administrative structure and 38-district governance of Bihar.',
    verificationStatus: 'verified',
  },
  'src-bihar-s3waas': {
    id: 'src-bihar-s3waas',
    institution: 'National Informatics Centre / Government of Bihar',
    title: 'Bihar District Portals Directory (S3WaaS)',
    url: 'https://bihar.s3waas.gov.in/',
    accessDate: '2026-12-07',
    supportedClaim: 'Official English/Hindi district names and district portal URLs.',
    verificationStatus: 'verified',
  },
  'src-unesco-nalanda': {
    id: 'src-unesco-nalanda',
    institution: 'UNESCO World Heritage Centre',
    title: 'Archaeological Site of Nalanda Mahavihara at Nalanda, Bihar',
    url: 'https://whc.unesco.org/en/list/1502/',
    accessDate: '2026-12-07',
    supportedClaim:
      'Chronology (c. 3rd century BCE – 13th century CE) and monastic remains of Nalanda.',
    verificationStatus: 'verified',
  },
  'src-unesco-bodhgaya': {
    id: 'src-unesco-bodhgaya',
    institution: 'UNESCO World Heritage Centre',
    title: 'Mahabodhi Temple Complex at Bodh Gaya',
    url: 'https://whc.unesco.org/en/list/1056/',
    accessDate: '2026-12-07',
    supportedClaim:
      'Ashokan origins (3rd century BCE) and Gupta-era brick temple architecture at Bodh Gaya.',
    verificationStatus: 'verified',
  },
  'src-asi-patna': {
    id: 'src-asi-patna',
    institution: 'Archaeological Survey of India',
    title: 'Patna Circle — Centrally Protected Monuments in Bihar',
    url: 'https://asi.nic.in/',
    accessDate: '2026-12-07',
    supportedClaim:
      'Protection and archaeological context of Vikramshila, Sher Shah Suri Tomb, Barabar Caves, and Vaishali.',
    verificationStatus: 'verified',
  },
  'src-tourism-bihar': {
    id: 'src-tourism-bihar',
    institution: 'Department of Tourism, Government of Bihar',
    title: 'Bihar Tourism Heritage, Nature & Culture Circuits',
    url: 'https://tourism.bihar.gov.in/',
    accessDate: '2026-12-07',
    supportedClaim:
      'Documented heritage monuments, Kakolat, Rajgir, Pawapuri, and Patna Sahib circuits.',
    verificationStatus: 'verified',
  },
  'src-madhubani-nic': {
    id: 'src-madhubani-nic',
    institution: 'District Administration Madhubani',
    title: 'Madhubani Handicraft & Mithila Painting Tradition',
    url: 'https://madhubani.nic.in/handicraft/',
    accessDate: '2026-12-07',
    supportedClaim:
      'Documented Mithila painting traditions, natural pigments, and kachni/bharni styles.',
    verificationStatus: 'verified',
  },
  'src-bihar-foundation-arts': {
    id: 'src-bihar-foundation-arts',
    institution: 'Bihar Foundation, Government of Bihar',
    title: 'Art & Crafts of Bihar (Madhubani, Manjusha, Tikuli, Sujani, Sikki)',
    url: 'https://biharfoundation.bihar.gov.in/know-your-bihar/art-culture/art-crafts',
    accessDate: '2026-12-07',
    supportedClaim:
      'Regional folk-art traditions including Manjusha (Bhagalpur), Tikuli (Patna), Sujani, and Sikki craft.',
    verificationStatus: 'verified',
  },
  'src-munger-nic': {
    id: 'src-munger-nic',
    institution: 'District Administration Munger',
    title: 'Munger District Heritage & Fort Overview',
    url: 'https://munger.nic.in/',
    accessDate: '2026-12-07',
    supportedClaim: 'Historical context of Munger Fort along the Ganga.',
    verificationStatus: 'verified',
  },
  'src-sonpur-guide': {
    id: 'src-sonpur-guide',
    institution: 'Sonepur Mela',
    title: 'Sonpur Mela visitor guide',
    url: 'https://sonepurmela.in/',
    accessDate: '2026-12-10',
    supportedClaim: 'Fairground, craft stalls and cultural programme.',
    verificationStatus: 'verified',
  },
  'src-saran-mela': {
    id: 'src-saran-mela',
    institution: 'District Administration Saran',
    title: 'About Sonepur Mela',
    url: 'https://saran.nic.in/about-sonepur-mela/',
    accessDate: '2026-12-10',
    supportedClaim:
      'Kartik Purnima pilgrimage, Hariharnath Temple and the Ganga–Gandak confluence.',
    verificationStatus: 'verified',
  },
  'src-forest-bihar': {
    id: 'src-forest-bihar',
    institution: 'Department of Environment, Forest and Climate Change, Government of Bihar',
    title: 'Protected Areas, Wetlands & Wildlife Reserves of Bihar',
    url: 'https://state.bihar.gov.in/forest/',
    accessDate: '2026-12-07',
    supportedClaim:
      'Valmiki Tiger Reserve (West Champaran) and Kanwar Lake (Begusarai) wetland status.',
    verificationStatus: 'verified',
  },
};

export function getSourcesByIds(ids: string[]): ContentSource[] {
  return ids.map((id) => CONTENT_SOURCES[id]).filter((s): s is ContentSource => Boolean(s));
}
