import type { ChapterStory } from '@/types/content';

export const CHAPTER_STORIES: ChapterStory[] = [
  {
    chapterSlug: 'discover-bihar',
    openingQuoteOrNote: {
      en: 'From the alluvial plains of the Ganga to the southern Vindhyan plateaus, Bihar spans 38 administrative districts shaped by millennia of documented human history.',
      hi: 'गंगा के उपजाऊ मैदानों से लेकर दक्षिणी पठारी क्षेत्रों तक, बिहार के 38 प्रशासनिक ज़िले सहस्राब्दियों के प्रलेखित इतिहास को सहेजे हुए हैं।',
    },
    sections: [
      {
        id: 'ch01-geography',
        title: { en: 'Geographical Setting & the Ganga', hi: 'भौगोलिक परिवेश और गंगा नदी' },
        body: {
          en: 'Bihar lies in eastern India across the middle Gangetic plain. Flowing from west to east, the Ganga divides the state into north and south Bihar, receiving major tributaries from the Himalayas and southern plateaus.',
          hi: 'बिहार पूर्वी भारत में मध्य गंगा के मैदान में स्थित है। पश्चिम से पूर्व की ओर बहती गंगा नदी राज्य को उत्तर और दक्षिण बिहार में विभाजित करती है।',
        },
        mediaAssetIds: ['img-ganga-patna-hero'],
        sourceIds: ['src-bihar-portal'],
      },
      {
        id: 'ch01-38-districts',
        title: { en: 'Thirty-Eight Districts', hi: 'अड़तीस प्रशासनिक ज़िले' },
        body: {
          en: 'Bihar is organized into 9 administrative divisions and 38 districts, with Patna as the state capital and Arwal formed as the 38th district in 2001.',
          hi: 'बिहार 9 प्रमंडलों और 38 ज़िलों में विभाजित है, जिसकी राजधानी पटना है और 2001 में अरवल 38वें ज़िले के रूप में गठित हुआ।',
        },
        mediaAssetIds: ['img-golghar-patna'],
        sourceIds: ['src-bihar-portal', 'src-bihar-s3waas'],
      },
    ],
    timelineEventIds: ['evt-bihar-38-districts'],
    landmarkIds: ['lm-golghar', 'lm-nalanda-mahavihara'],
    sourceIds: ['src-bihar-portal', 'src-bihar-s3waas'],
    future3dExperienceId: null,
  },
  {
    chapterSlug: 'the-land-and-its-people',
    openingQuoteOrNote: {
      en: 'River basins, seasonal agriculture, and diverse regional languages—including Maithili, Bhojpuri, Magahi, Angika, and Vajjika—shape everyday life across Bihar.',
      hi: 'नदी बेसिन, मौसमी कृषि और मैथिली, भोजपुरी, मगही, अंगिका व वज्जिका जैसी क्षेत्रीय भाषाएँ बिहार के जनजीवन का आधार हैं।',
    },
    sections: [
      {
        id: 'ch02-agriculture',
        title: { en: 'Agrarian Landscapes & Rivers', hi: 'कृषि परिदृश्य और नदियाँ' },
        body: {
          en: 'Fertile alluvial soils support rice, wheat, maize, pulses, and regional crops across districts such as Kaimur, Samastipur, Siwan, and Aurangabad.',
          hi: 'उपजाऊ जलोढ़ मिट्टी कैमूर, समस्तीपुर, सिवान और औरंगाबाद जैसे ज़िलों में धान, गेहूँ, मक्का और दलहन की खेती को संबल देती है।',
        },
        mediaAssetIds: ['img-kaimur-agriculture'],
        sourceIds: ['src-bihar-portal'],
      },
    ],
    timelineEventIds: [],
    landmarkIds: ['lm-kanwar-lake'],
    sourceIds: ['src-bihar-portal', 'src-bihar-s3waas'],
    future3dExperienceId: null,
  },
  {
    chapterSlug: 'ancient-knowledge-and-civilization',
    openingQuoteOrNote: {
      en: 'Archaeological excavations at Nalanda, Vikramshila, and Vaishali attest to Bihar’s prominence in early urbanism, governance, and monastic scholarship.',
      hi: 'नालंदा, विक्रमशिला और वैशाली में हुए पुरातात्विक उत्खनन प्राचीन शहरीकरण, गणराज्य शासन और मठवासी ज्ञान-परंपरा के प्रमाण हैं।',
    },
    sections: [
      {
        id: 'ch03-nalanda',
        title: { en: 'Nalanda Mahavihara', hi: 'नालंदा महाविहार' },
        body: {
          en: 'Recognized as a UNESCO World Heritage site, Nalanda Mahavihara preserves brick stupas, shrines, and viharas spanning roughly the 3rd century BCE to the 13th century CE.',
          hi: 'यूनेस्को विश्व विरासत स्थल नालंदा महाविहार में लगभग तीसरी शताब्दी ईसा पूर्व से 13वीं शताब्दी ईस्वी तक के ईंट-निर्मित स्तूप और विहार संरक्षित हैं।',
        },
        mediaAssetIds: ['img-nalanda-mahavihara'],
        sourceIds: ['src-unesco-nalanda'],
        uncertaintyNote: {
          en: 'Exact student enrollment figures cited in later traveler accounts vary across historical interpretations.',
          hi: 'बाद के यात्रा वृत्तांतों में वर्णित विद्यार्थियों की सटीक संख्या को लेकर ऐतिहासिक व्याख्याओं में भिन्नता है।',
        },
      },
      {
        id: 'ch03-vikramshila',
        title: { en: 'Vikramshila & Vaishali', hi: 'विक्रमशिला और वैशाली' },
        body: {
          en: 'Excavated by the Archaeological Survey of India at Antichak (Bhagalpur), Vikramshila flourished under the Pala dynasty, while Kolhua in Vaishali preserves the Ananda Stupa and Ashoka Pillar.',
          hi: 'भारतीय पुरातत्व सर्वेक्षण द्वारा अंतीचक (भागलपुर) में उत्खनित विक्रमशिला पाल काल में विकसित हुआ, वहीं वैशाली के कोल्हुआ में आनंद स्तूप और अशोक स्तंभ स्थित हैं।',
        },
        mediaAssetIds: ['img-vikramshila-bhagalpur', 'img-vaishali-stupa-pillar'],
        sourceIds: ['src-asi-patna'],
      },
    ],
    timelineEventIds: [
      'evt-ashoka-bodhgaya-barabar',
      'evt-nalanda-mahavihara',
      'evt-vikramshila-pala',
    ],
    landmarkIds: ['lm-nalanda-mahavihara', 'lm-vikramshila', 'lm-vaishali-stupa'],
    sourceIds: ['src-unesco-nalanda', 'src-asi-patna'],
    future3dExperienceId: '3d-nalanda-slot',
  },
  {
    chapterSlug: 'the-land-of-enlightenment',
    openingQuoteOrNote: {
      en: 'Bodh Gaya, Rajgir, Vaishali, and Patna Sahib hold enduring significance across Buddhist, Jain, and Sikh traditions.',
      hi: 'बोधगया, राजगीर, वैशाली और पटना साहिब बौद्ध, जैन और सिख परंपराओं में अत्यंत महत्वपूर्ण स्थान रखते हैं।',
    },
    sections: [
      {
        id: 'ch04-bodhgaya',
        title: { en: 'Mahabodhi Temple Complex, Bodh Gaya', hi: 'महाबोधि मंदिर परिसर, बोधगया' },
        body: {
          en: 'UNESCO documentation notes that the first shrine at Bodh Gaya dates to Emperor Ashoka in the 3rd century BCE, while the present brick temple largely reflects the late Gupta period (c. 5th–6th century CE).',
          hi: 'यूनेस्को अभिलेखों के अनुसार बोधगया में प्रारंभिक स्मारक तीसरी शताब्दी ईसा पूर्व में सम्राट अशोक से जुड़ा है, जबकि वर्तमान ईंट मंदिर मुख्यतः गुप्त काल (लगभग 5वीं–6ठी शताब्दी ईस्वी) का है।',
        },
        mediaAssetIds: ['img-mahabodhi-bodhgaya'],
        sourceIds: ['src-unesco-bodhgaya'],
      },
      {
        id: 'ch04-rajgir-patna',
        title: { en: 'Rajgir & Takht Sri Patna Sahib', hi: 'राजगीर और तख़्त श्री पटना साहिब' },
        body: {
          en: 'Rajgir in Nalanda district preserves early fortifications and stupa mounds such as Ajatsatru Stupa, while Patna Sahib commemorates the 1666 CE birthplace of Guru Gobind Singh Ji.',
          hi: 'नालंदा ज़िले के राजगीर में अजातशत्रु स्तूप जैसे प्राचीन अवशेष हैं, जबकि पटना साहिब गुरु गोबिंद सिंह जी (1666 ईस्वी) के जन्मस्थान के रूप में पूजनीय है।',
        },
        mediaAssetIds: ['vid-rajgir-ajatsatru-stupa', 'img-patna-sahib'],
        sourceIds: ['src-tourism-bihar', 'src-asi-patna'],
      },
    ],
    timelineEventIds: ['evt-ashoka-bodhgaya-barabar', 'evt-guru-gobind-singh-patna'],
    landmarkIds: ['lm-mahabodhi-temple', 'lm-patna-sahib', 'lm-vaishali-stupa'],
    sourceIds: ['src-unesco-bodhgaya', 'src-tourism-bihar', 'src-asi-patna'],
    future3dExperienceId: null,
  },
  {
    chapterSlug: 'timeless-architecture',
    openingQuoteOrNote: {
      en: 'From Mauryan rock-cut Barabar Caves to Sur-era sandstone mausoleums and 18th-century civic granaries, Bihar’s built heritage spans distinct architectural eras.',
      hi: 'मौर्यकालीन शैलकृत बराबर गुफाओं से लेकर शेरशाह सूरी के बलुआ पत्थर मकबरे और 18वीं सदी के गोलघर तक, बिहार का स्थापत्य विविध युगों का साक्षी है।',
    },
    sections: [
      {
        id: 'ch05-sasaram-golghar',
        title: { en: 'Sasaram, Golghar & Munger Fort', hi: 'सासाराम, गोलघर और मुंगेर किला' },
        body: {
          en: 'Completed in 1545 CE, the Tomb of Sher Shah Suri in Sasaram rises from an artificial lake; Golghar (1786 CE) stands in Patna, and Munger Fort guards a bend of the Ganga.',
          hi: '1545 ईस्वी में पूर्ण शेरशाह सूरी का मकबरा सासाराम के सरोवर में स्थित है; पटना में गोलघर (1786 ईस्वी) और गंगा किनारे मुंगेर किला प्रमुख धरोहर हैं।',
        },
        mediaAssetIds: ['img-sher-shah-suri-sasaram', 'img-golghar-patna', 'img-munger-fort'],
        sourceIds: ['src-asi-patna', 'src-tourism-bihar', 'src-munger-nic'],
      },
    ],
    timelineEventIds: ['evt-sher-shah-suri-sasaram', 'evt-golghar-1786'],
    landmarkIds: ['lm-sher-shah-suri', 'lm-golghar', 'lm-munger-fort'],
    sourceIds: ['src-asi-patna', 'src-tourism-bihar', 'src-munger-nic'],
    future3dExperienceId: '3d-manokamna-darbhanga-candidate',
  },
  {
    chapterSlug: 'natural-bihar',
    openingQuoteOrNote: {
      en: 'Wetlands along the Ganga plain, waterfalls in southern hill ranges, and granite formations in Banka and Jamui reflect Bihar’s ecological diversity.',
      hi: 'गंगा के मैदान की आर्द्रभूमियाँ, दक्षिणी पहाड़ियों के जलप्रपात और बांका व जमुई की चट्टानी पहाड़ियाँ बिहार की प्राकृतिक विविधता को दर्शाती हैं।',
    },
    sections: [
      {
        id: 'ch06-wetlands-hills',
        title: { en: 'Kanwar Lake, Kakolat & Mandar Hill', hi: 'कांवर झील, ककोलत और मंदार पर्वत' },
        body: {
          en: 'Kanwar Lake (Kabar Taal) in Begusarai is a Ramsar-designated freshwater wetland, while Kakolat Waterfall in Nawada and Mandar Hill in Banka anchor southern Bihar’s natural heritage.',
          hi: 'बेगूसराय की कांवर झील रामसर आर्द्रभूमि है, जबकि नवादा का ककोलत जलप्रपात और बांका का मंदार पर्वत दक्षिण बिहार की प्रमुख प्राकृतिक धरोहर हैं।',
        },
        mediaAssetIds: [
          'img-kanwar-lake-begusarai',
          'img-kakolat-waterfall-nawada',
          'img-banka-mandar-hill',
        ],
        sourceIds: ['src-forest-bihar', 'src-tourism-bihar'],
      },
    ],
    timelineEventIds: [],
    landmarkIds: ['lm-kanwar-lake', 'lm-kakolat-waterfall'],
    sourceIds: ['src-forest-bihar', 'src-tourism-bihar'],
    future3dExperienceId: null,
  },
  {
    chapterSlug: 'living-culture',
    openingQuoteOrNote: {
      en: 'Regional art forms—Madhubani of Mithila, Manjusha of Anga, Tikuli of Patna, Sujani embroidery, and Sikki craft—coexist with seasonal observances like Chhath Puja.',
      hi: 'क्षेत्रीय कलाएँ—मिथिला की मधुबनी, अंग की मंजुषा, पटना की टिकुली, सुजनी कढ़ाई व सिक्की शिल्प—और छठ पूजा बिहार की जीवंत संस्कृति के स्तंभ हैं।',
    },
    sections: [
      {
        id: 'ch07-regional-arts',
        title: { en: 'Distinct Folk-Art Lineages', hi: 'विशिष्ट लोक-कला परंपराएँ' },
        body: {
          en: 'Madhubani painting uses kachni linework and bharni fills; Manjusha art of Bhagalpur follows linear narrative scroll borders; Tikuli craft of Patna preserves miniature enamel-style detailing.',
          hi: 'मधुबनी चित्रकला में कचनी और भरनी शैली प्रमुख है; भागलपुर की मंजुषा कला रेखीय कथात्मक प्रकोष्ठों के लिए जानी जाती है; पटना की टिकुली कला सूक्ष्म अलंकरण के लिए प्रसिद्ध है।',
        },
        mediaAssetIds: ['img-madhubani-painting', 'img-manjusha-art', 'img-tikuli-art'],
        sourceIds: ['src-madhubani-nic', 'src-bihar-foundation-arts'],
      },
      {
        id: 'ch07-chhath',
        title: { en: 'Chhath Puja & River Traditions', hi: 'छठ पूजा और नदी परंपराएँ' },
        body: {
          en: 'Observed across Bihar’s riverbanks and ponds, Chhath Puja centers on offerings to the setting and rising sun.',
          hi: 'बिहार के नदी तटों और सरोवरों पर मनाया जाने वाला छठ पर्व अस्ताचलगामी और उदीयमान सूर्य को अर्घ्य देने की परंपरा पर केंद्रित है।',
        },
        mediaAssetIds: ['img-chhath-puja-bihar'],
        sourceIds: ['src-tourism-bihar'],
      },
    ],
    timelineEventIds: [],
    landmarkIds: [],
    sourceIds: ['src-madhubani-nic', 'src-bihar-foundation-arts', 'src-tourism-bihar'],
    future3dExperienceId: null,
  },
  {
    chapterSlug: 'bihar-today',
    openingQuoteOrNote: {
      en: 'Contemporary Bihar balances modern transport corridors, public universities, and agricultural livelihoods with active preservation of its built heritage.',
      hi: 'समकालीन बिहार आधुनिक परिवहन मार्गों, विश्वविद्यालयों और कृषि आजीविका के साथ अपनी ऐतिहासिक विरासत के संरक्षण को आगे बढ़ा रहा है।',
    },
    sections: [
      {
        id: 'ch08-infrastructure',
        title: { en: 'Civic Spaces & River Bridges', hi: 'नागरिक स्थल और नदी सेतु' },
        body: {
          en: 'Projects such as JP Ganga Path in Patna and the Arrah–Chhapra bridge across the Ganga connect communities across north and south Bihar.',
          hi: 'पटना में जेपी गंगा पथ और गंगा नदी पर आरा–छपरा सेतु जैसे मार्ग उत्तर और दक्षिण बिहार के बीच संपर्क को सुगम बनाते हैं।',
        },
        mediaAssetIds: ['img-marine-drive-patna', 'img-bhojpur-ara-bridge'],
        sourceIds: ['src-bihar-portal'],
      },
    ],
    timelineEventIds: ['evt-bihar-38-districts'],
    landmarkIds: ['lm-golghar'],
    sourceIds: ['src-bihar-portal'],
    future3dExperienceId: null,
  },
];

export function getChapterStoryBySlug(slug: string): ChapterStory | undefined {
  return CHAPTER_STORIES.find((c) => c.chapterSlug === slug);
}
