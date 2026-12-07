import type { HistoricalEvent } from '@/types/content';

export const HISTORICAL_EVENTS: HistoricalEvent[] = [
  {
    id: 'evt-ashoka-bodhgaya-barabar',
    era: 'BCE',
    yearSortKey: -250,
    isApproximate: true,
    dateLabel: { en: 'c. 3rd Century BCE', hi: 'लगभग तीसरी शताब्दी ईसा पूर्व' },
    title: {
      en: 'Mauryan Patronage at Bodh Gaya and Barabar Caves',
      hi: 'बोधगया और बराबर गुफाओं में मौर्यकालीन संरक्षण',
    },
    summary: {
      en: 'Emperor Ashoka established the earliest shrine structure at Bodh Gaya and dedicated rock-cut caves in the Barabar Hills (modern Jehanabad).',
      hi: 'सम्राट अशोक ने बोधगया में प्रारंभिक स्मारक की स्थापना की और बराबर की पहाड़ियों (वर्तमान जहानाबाद) में शैलकृत गुफाएँ निर्मित करवाईं।',
    },
    sourceIds: ['src-unesco-bodhgaya', 'src-asi-patna'],
    relatedDistrictSlugs: ['gaya', 'jehanabad', 'patna'],
  },
  {
    id: 'evt-nalanda-mahavihara',
    era: 'CE',
    yearSortKey: 450,
    isApproximate: true,
    dateLabel: { en: 'c. 5th – 12th Century CE', hi: 'लगभग 5वीं – 12वीं शताब्दी ईस्वी' },
    title: {
      en: 'Flourishing of Nalanda Mahavihara',
      hi: 'नालंदा महाविहार का उत्कर्ष काल',
    },
    summary: {
      en: 'Nalanda developed into a major monastic and scholastic center attracting scholars from across Asia, preserved today in extensive brick stupas and viharas.',
      hi: 'नालंदा एशिया भर के विद्वानों को आकर्षित करने वाला प्रमुख मठवासी और शैक्षणिक केंद्र बना, जिसके ईंट-निर्मित स्तूप और विहार आज भी सुरक्षित हैं।',
    },
    sourceIds: ['src-unesco-nalanda'],
    relatedDistrictSlugs: ['nalanda'],
  },
  {
    id: 'evt-vikramshila-pala',
    era: 'CE',
    yearSortKey: 800,
    isApproximate: true,
    dateLabel: { en: 'c. Late 8th – 12th Century CE', hi: 'लगभग 8वीं – 12वीं शताब्दी ईस्वी' },
    title: {
      en: 'Vikramshila Mahavihara under the Pala Dynasty',
      hi: 'पाल वंश के अंतर्गत विक्रमशिला महाविहार',
    },
    summary: {
      en: 'Founded in the Pala period at Antichak (Bhagalpur district), Vikramshila served alongside Nalanda as a major center of Buddhist learning.',
      hi: 'भागलपुर ज़िले के अंतीचक में पाल काल में स्थापित विक्रमशिला, नालंदा के साथ बौद्ध अध्ययन का एक प्रमुख केंद्र था।',
    },
    sourceIds: ['src-asi-patna'],
    relatedDistrictSlugs: ['bhagalpur'],
  },
  {
    id: 'evt-sher-shah-suri-sasaram',
    era: 'CE',
    yearSortKey: 1545,
    isApproximate: false,
    dateLabel: { en: '1545 CE', hi: '1545 ईस्वी' },
    title: {
      en: 'Completion of Sher Shah Suri’s Mausoleum at Sasaram',
      hi: 'सासाराम में शेरशाह सूरी के मकबरे का निर्माण पूर्ण',
    },
    summary: {
      en: 'Completed in 1545 CE in Rohtas district, the sandstone octagonal tomb stands within an artificial lake as a landmark of Indo-Islamic architecture.',
      hi: 'रोहतास ज़िले के सासाराम में 1545 ईस्वी में पूर्ण हुआ यह अष्टकोणीय बलुआ पत्थर मकबरा कृत्रिम सरोवर के मध्य स्थित है।',
    },
    sourceIds: ['src-asi-patna', 'src-tourism-bihar'],
    relatedDistrictSlugs: ['rohtas'],
  },
  {
    id: 'evt-guru-gobind-singh-patna',
    era: 'CE',
    yearSortKey: 1666,
    isApproximate: false,
    dateLabel: { en: '1666 CE', hi: '1666 ईस्वी' },
    title: {
      en: 'Birth of Guru Gobind Singh Ji at Patna Sahib',
      hi: 'पटना साहिब में गुरु गोबिंद सिंह जी का जन्म',
    },
    summary: {
      en: 'Patna Sahib is revered as the birthplace of Guru Gobind Singh Ji, the tenth Sikh Guru, commemorated at Takht Sri Patna Sahib.',
      hi: 'पटना साहिब सिखों के दसवें गुरु, गुरु गोबिंद सिंह जी का जन्मस्थान है, जहाँ तख़्त श्री पटना साहिब स्थित है।',
    },
    sourceIds: ['src-tourism-bihar'],
    relatedDistrictSlugs: ['patna'],
  },
  {
    id: 'evt-golghar-1786',
    era: 'CE',
    yearSortKey: 1786,
    isApproximate: false,
    dateLabel: { en: '1786 CE', hi: '1786 ईस्वी' },
    title: {
      en: 'Construction of Golghar in Patna',
      hi: 'पटना में गोलघर का निर्माण',
    },
    summary: {
      en: 'Built in 1786 CE as a massive granary structure with twin spiral staircases, Golghar remains an enduring civic landmark of Patna.',
      hi: '1786 ईस्वी में अन्नागार के रूप में दोहरी सर्पिल सीढ़ियों के साथ निर्मित गोलघर पटना का एक प्रमुख ऐतिहासिक स्मारक है।',
    },
    sourceIds: ['src-tourism-bihar'],
    relatedDistrictSlugs: ['patna'],
  },
  {
    id: 'evt-bihar-38-districts',
    era: 'CE',
    yearSortKey: 2001,
    isApproximate: false,
    dateLabel: { en: '2001 CE', hi: '2001 ईस्वी' },
    title: {
      en: 'Formation of Arwal as Bihar’s 38th District',
      hi: 'बिहार के 38वें ज़िले के रूप में अरवल का गठन',
    },
    summary: {
      en: 'Following administrative reorganization, Arwal was carved out of Jehanabad in 2001, establishing Bihar’s present structure of 38 districts.',
      hi: 'प्रशासनिक पुनर्गठन के पश्चात 2001 में जहानाबाद से अलग कर अरवल का गठन हुआ, जिससे बिहार के वर्तमान 38 ज़िलों का स्वरूप बना।',
    },
    sourceIds: ['src-bihar-portal', 'src-bihar-s3waas'],
    relatedDistrictSlugs: ['arwal', 'jehanabad'],
  },
];

export function getTimelineEventsByIds(ids: string[]): HistoricalEvent[] {
  const idSet = new Set(ids);
  return HISTORICAL_EVENTS.filter((e) => idSet.has(e.id)).sort(
    (a, b) => a.yearSortKey - b.yearSortKey,
  );
}
