import { CHAPTERS } from '@/data/chapters';
import type { CinematicSceneConfig } from '@/types';

function chapterById(id: string) {
  const found = CHAPTERS.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter "${id}" referenced by scenes.ts`);
  }
  return found;
}

const ch01 = chapterById('discover-bihar');
const ch02 = chapterById('the-land-and-its-people');
const ch03 = chapterById('ancient-knowledge-and-civilization');
const ch04 = chapterById('the-land-of-enlightenment');
const ch05 = chapterById('timeless-architecture');
const ch06 = chapterById('natural-bihar');
const ch07 = chapterById('living-culture');
const ch08 = chapterById('bihar-today');

export const CINEMATIC_SCENES: CinematicSceneConfig[] = [
  {
    id: 'scene-01-opening-wall',
    order: 1,
    chapterId: null,
    environment: 'wall',
    mediaAssetIds: [],
    heading: { en: 'Aapan Bihar', hi: 'आपन बिहार' },
    description: {
      en: 'A traditional hand-painted mud wall welcoming visitors into the documentary archive of Bihar.',
      hi: 'बिहार के वृत्तचित्र संग्रहालय में आगंतुकों का स्वागत करती एक पारंपरिक हस्त-चित्रित ग्राम भित्ति।',
    },
    transitionType: 'wall-opening',
    desktopAnimation: { scaleFrom: 1, scaleTo: 1.04, parallaxY: 0, scrub: 0.8 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1.01, parallaxY: 0, scrub: false },
    scrollDurationVh: 100,
    attributionConfig: { showInline: false, variant: 'folio-caption' },
    reducedMotionConfig: { mode: 'static' },
  },
  {
    id: 'scene-02-heritage-gateway',
    order: 2,
    chapterId: null,
    environment: 'hybrid',
    mediaAssetIds: ['img-golghar-patna'],
    heading: {
      en: 'Through the Painted Gateway',
      hi: 'चित्रित तोरण द्वार से प्रवेश',
    },
    description: {
      en: 'Original digital archway decoration opening from the village wall into real documentary photography of Bihar.',
      hi: 'ग्राम भित्ति के सजावटी तोरण द्वार से बिहार के वास्तविक वृत्तचित्र छायाचित्रों की ओर संक्रमण।',
    },
    transitionType: 'gateway-mask',
    desktopAnimation: { scaleFrom: 0.94, scaleTo: 1.06, parallaxY: -18, scrub: 0.9 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1.02, parallaxY: 0, scrub: false },
    scrollDurationVh: 95,
    attributionConfig: { showInline: true, variant: 'overlay-pill' },
    reducedMotionConfig: { mode: 'crossfade' },
  },
  {
    id: 'scene-03-discover-bihar',
    order: 3,
    chapterId: ch01.id,
    environment: 'documentary',
    mediaAssetIds: ['img-ganga-patna-hero'],
    heading: ch01.title,
    description: {
      en: 'The Ganga crosses Bihar from west to east. Here in Patna, boats rest on its southern bank. Beyond the city, the plains open into farmland.',
      hi: 'गंगा बिहार में पश्चिम से पूर्व की ओर बहती है। यहाँ पटना में उसके दक्षिणी किनारे पर नावें बँधी हैं। शहर से आगे मैदानों में खेत फैलते जाते हैं।',
    },
    transitionType: 'full-bleed-zoom',
    desktopAnimation: { scaleFrom: 1, scaleTo: 1.05, parallaxY: -24, scrub: 1 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1.02, parallaxY: -8, scrub: false },
    scrollDurationVh: 90,
    attributionConfig: { showInline: true, variant: 'overlay-pill' },
    reducedMotionConfig: { mode: 'static' },
  },
  {
    id: 'scene-04-land-and-people',
    order: 4,
    chapterId: ch02.id,
    environment: 'hybrid',
    mediaAssetIds: ['img-kaimur-agriculture'],
    heading: ch02.title,
    description: {
      en: 'In Kaimur, rice and wheat are part of the farming year. These fields tell a story of people working the land. At Nalanda, the clues are in brick.',
      hi: 'कैमूर में धान और गेहूँ की फसलें खेती के साल की लय तय करती हैं। इन खेतों में लोगों के काम की झलक मिलती है। नालंदा में ऐसी ही कहानी ईंटों में दर्ज है।',
    },
    transitionType: 'asymmetric-folio',
    desktopAnimation: { scaleFrom: 1, scaleTo: 1.04, parallaxY: -20, scrub: 0.8 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1, parallaxY: 0, scrub: false },
    scrollDurationVh: 85,
    attributionConfig: { showInline: true, variant: 'folio-caption' },
    reducedMotionConfig: { mode: 'static' },
  },
  {
    id: 'scene-05-ancient-knowledge',
    order: 5,
    chapterId: ch03.id,
    environment: 'documentary',
    mediaAssetIds: ['img-nalanda-mahavihara', 'img-vikramshila-bhagalpur'],
    heading: ch03.title,
    description: {
      en: 'At Nalanda, monks lived and studied in brick monasteries. Among the ruins are traces of another part of their day: worship.',
      hi: 'नालंदा के ईंटों से बने विहारों में भिक्षु रहते और पढ़ते थे। यहाँ के खंडहरों में उनकी उपासना के निशान भी बचे हैं।',
    },
    transitionType: 'gallery-sequence',
    desktopAnimation: { scaleFrom: 1, scaleTo: 1.045, parallaxY: -22, scrub: 1 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1.01, parallaxY: 0, scrub: false },
    scrollDurationVh: 95,
    attributionConfig: { showInline: true, variant: 'folio-caption' },
    reducedMotionConfig: { mode: 'static' },
  },
  {
    id: 'scene-06-enlightenment',
    order: 6,
    chapterId: ch04.id,
    environment: 'documentary',
    mediaAssetIds: [
      'img-mahabodhi-bodhgaya',
      'img-vaishali-stupa-pillar',
      'vid-rajgir-ajatsatru-stupa',
    ],
    heading: ch04.title,
    description: {
      en: 'At Bodh Gaya, pilgrims come to the Bodhi tree beside the Mahabodhi Temple. In Buddhist tradition, this is where Siddhartha Gautama attained enlightenment.',
      hi: 'बोधगया में तीर्थयात्री महाबोधि मंदिर के पास बोधि वृक्ष के दर्शन करने आते हैं। बौद्ध परंपरा के अनुसार यहीं सिद्धार्थ गौतम को बोध प्राप्त हुआ था।',
    },
    transitionType: 'calm-contemplation',
    desktopAnimation: { scaleFrom: 1, scaleTo: 1.035, parallaxY: -16, scrub: 1.2 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1, parallaxY: 0, scrub: false },
    scrollDurationVh: 100,
    attributionConfig: { showInline: true, variant: 'folio-caption' },
    reducedMotionConfig: { mode: 'static' },
  },
  {
    id: 'scene-07-timeless-architecture',
    order: 7,
    chapterId: ch05.id,
    environment: 'hybrid',
    mediaAssetIds: ['img-sher-shah-suri-sasaram', 'img-golghar-patna', 'img-munger-fort'],
    heading: ch05.title,
    description: {
      en: 'In Sasaram, water surrounds Sher Shah Suri’s tomb. Follow its outline from the platform up to the dome, then look at how differently the curved roof of Patna’s Golghar meets the sky.',
      hi: 'सासाराम में शेरशाह सूरी का मकबरा पानी से घिरा है। चबूतरे से गुंबद तक उसकी रूपरेखा देखिए। फिर पटना के गोलघर की गोलाई पर नज़र डालिए।',
    },
    transitionType: 'architectural-detail',
    desktopAnimation: { scaleFrom: 1, scaleTo: 1.04, parallaxY: -20, scrub: 0.9 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1, parallaxY: 0, scrub: false },
    scrollDurationVh: 90,
    attributionConfig: { showInline: true, variant: 'folio-caption' },
    reducedMotionConfig: { mode: 'static' },
  },
  {
    id: 'scene-08-natural-bihar',
    order: 8,
    chapterId: ch06.id,
    environment: 'documentary',
    mediaAssetIds: ['img-kanwar-lake-begusarai', 'img-kakolat-waterfall-nawada'],
    heading: ch06.title,
    description: {
      en: 'At Kanwar Lake in Begusarai, the monsoon changes how far the water spreads. Waterbirds feed in the shallows. Further south, water takes a different course over the rocks at Kakolat.',
      hi: 'बेगूसराय की काबर झील में मानसून के साथ पानी का फैलाव बदलता है। उथले पानी में जलपक्षी भोजन तलाशते हैं। दक्षिण में ककोलत पहुँचिए, जहाँ पानी चट्टानों से नीचे गिरता है।',
    },
    transitionType: 'full-bleed-zoom',
    desktopAnimation: { scaleFrom: 1, scaleTo: 1.04, parallaxY: -18, scrub: 1 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1, parallaxY: 0, scrub: false },
    scrollDurationVh: 85,
    attributionConfig: { showInline: true, variant: 'overlay-pill' },
    reducedMotionConfig: { mode: 'static' },
  },
  {
    id: 'scene-09-living-culture',
    order: 9,
    chapterId: ch07.id,
    environment: 'wall',
    mediaAssetIds: [
      'img-hero-ardhanarishvara',
      'img-sonpur-fair-archive',
      'img-madhubani-painting',
      'img-manjusha-art',
      'img-tikuli-art',
      'img-chhath-puja-bihar',
    ],
    heading: ch07.title,
    description: {
      en: 'You met Soni Jha’s Ardhanarishvara at the painted gateway. Look again at the tightly spaced lines inside the figure. In Mithila painting, this fine linework is called kachni.',
      hi: 'प्रवेश द्वार पर आपने सोनी झा की अर्धनारीश्वर कृति देखी थी। अब आकृति के भीतर पास-पास खिंची बारीक रेखाएँ देखिए। मिथिला चित्रकला में इस रेखांकन को कचनी कहते हैं।',
    },
    transitionType: 'living-mural',
    desktopAnimation: { scaleFrom: 1, scaleTo: 1.03, parallaxY: -14, scrub: 0.8 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1, parallaxY: 0, scrub: false },
    scrollDurationVh: 90,
    attributionConfig: { showInline: true, variant: 'folio-caption' },
    reducedMotionConfig: { mode: 'static' },
  },
  {
    id: 'scene-10-bihar-today',
    order: 10,
    chapterId: ch08.id,
    environment: 'hybrid',
    mediaAssetIds: ['img-marine-drive-patna'],
    heading: ch08.title,
    description: {
      en: 'Back in Patna, the JP Ganga Path follows the river where our journey began. On the evening of 14 July 2022, photographer Tichkulemishima recorded this view of the city’s riverfront.',
      hi: 'यात्रा फिर पटना लौट आई है। जिस गंगा के किनारे से हम चले थे, उसी के साथ-साथ जेपी गंगा पथ जाता है। 14 जुलाई 2022 की शाम फ़ोटोग्राफ़र Tichkulemishima ने नदी किनारे का यह दृश्य दर्ज किया।',
    },
    transitionType: 'modern-transition',
    desktopAnimation: { scaleFrom: 1, scaleTo: 1.04, parallaxY: -16, scrub: 0.8 },
    mobileAnimation: { scaleFrom: 1, scaleTo: 1, parallaxY: 0, scrub: false },
    scrollDurationVh: 85,
    attributionConfig: { showInline: true, variant: 'folio-caption' },
    reducedMotionConfig: { mode: 'static' },
  },
];
