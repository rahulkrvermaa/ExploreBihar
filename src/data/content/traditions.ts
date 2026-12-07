import type { CulturalTradition } from '@/types/content';

export const CULTURAL_TRADITIONS: CulturalTradition[] = [
  {
    id: 'trad-madhubani',
    name: { en: 'Madhubani (Mithila) Painting', hi: 'मधुबनी (मिथिला) चित्रकला' },
    region: { en: 'Mithila Region (Madhubani, Darbhanga)', hi: 'मिथिला क्षेत्र (मधुबनी, दरभंगा)' },
    summary: {
      en: 'Traditionally painted on freshly plastered walls and floors using fine linework (kachni) and natural pigment fills (bharni), depicting flora, fauna, and ceremonial motifs.',
      hi: 'पारंपरिक रूप से लिपी हुई दीवारों और आँगन में सूक्ष्म रेखांकन (कचनी) और प्राकृतिक रंगों (भरनी) से वनस्पति, जीव-जंतु और मांगलिक रूपांकनों का चित्रण।',
    },
    assetIds: ['img-madhubani-painting'],
    sourceIds: ['src-madhubani-nic', 'src-bihar-foundation-arts'],
  },
  {
    id: 'trad-manjusha',
    name: { en: 'Manjusha Art', hi: 'मंजुषा कला' },
    region: { en: 'Anga Region (Bhagalpur)', hi: 'अंग क्षेत्र (भागलपुर)' },
    summary: {
      en: 'Sequential narrative scroll and shrine painting rooted in the Anga region, characterized by linear compartment borders and regional botanical motifs.',
      hi: 'अंग क्षेत्र की कथात्मक चित्रकला परंपरा, जो रेखीय प्रकोष्ठों, मंदिर-स्तंभ बॉर्डर और क्षेत्रीय रूपांकनों के लिए प्रसिद्ध है।',
    },
    assetIds: ['img-manjusha-art'],
    sourceIds: ['src-bihar-foundation-arts'],
  },
  {
    id: 'trad-tikuli',
    name: { en: 'Tikuli Craft', hi: 'टिकुली कला' },
    region: { en: 'Patna & Central Bihar', hi: 'पटना एवं मध्य बिहार' },
    summary: {
      en: 'A centuries-old Patna craft tradition featuring intricate miniature-style detailing originally executed on glass with gold leaf and adapted onto wood/hardboard panels.',
      hi: 'पटना की सदियों पुरानी सूक्ष्म शिल्प परंपरा, जिसमें बारीक अलंकरण और पारंपरिक रूपांकनों का चित्रण किया जाता है।',
    },
    assetIds: ['img-tikuli-art'],
    sourceIds: ['src-bihar-foundation-arts'],
  },
  {
    id: 'trad-sujani-sikki',
    name: { en: 'Sujani Embroidery & Sikki Grass Craft', hi: 'सुजनी कढ़ाई एवं सिक्की शिल्प' },
    region: { en: 'North Bihar (Muzaffarpur, Mithila)', hi: 'उत्तर बिहार (मुजफ्फरपुर, मिथिला)' },
    summary: {
      en: 'Sujani uses fine running-stitch quilting to narrate community stories on layered cloth, while Sikki craft weaves golden river-grass into baskets and ceremonial objects.',
      hi: 'सुजनी में परतों वाले कपड़े पर बारीक धागे से लोक-कथाएँ उकेरी जाती हैं, जबकि सिक्की शिल्प में सुनहरी घास से टोकरियाँ और कलाकृतियाँ बुनी जाती हैं।',
    },
    assetIds: [],
    sourceIds: ['src-bihar-foundation-arts'],
  },
];
