import type { BilingualText } from '@/types';

export interface AudioTrackRecord {
  id: string;
  title: BilingualText;
  provenanceNote: BilingualText;
  localPath: string;
  sizeBytes: number;
  creator: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  scenes: string[];
}

export const AUDIO_TRACKS: AudioTrackRecord[] = [
  {
    id: 'amb-river-swale',
    title: {
      en: 'Flowing River Ambience (Illustrative)',
      hi: 'प्रवाहित नदी परिवेश ध्वनि (उदाहरणार्थ)',
    },
    provenanceNote: {
      en: 'Illustrative environmental river recording by Ksd5 (Wikimedia Commons, CC0); not recorded on the Ganga.',
      hi: 'Ksd5 द्वारा रिकॉर्ड की गई उदाहरणार्थ नदी ध्वनि (Wikimedia Commons, CC0); गंगा तट की प्रत्यक्ष रिकॉर्डिंग नहीं है।',
    },
    localPath: '/assets/audio/river-swale-cc0.ogg',
    sizeBytes: 1092440,
    creator: 'Ksd5',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Swale.ogg',
    scenes: ['ganga-patna', 'discover-bihar', 'natural-bihar'],
  },
  {
    id: 'amb-wind-trees',
    title: {
      en: 'Natural Breeze Ambience (Illustrative)',
      hi: 'प्राकृतिक पवन परिवेश ध्वनि (उदाहरणार्थ)',
    },
    provenanceNote: {
      en: 'Illustrative natural wind ambience by nille (Wikimedia Commons, Public domain); not recorded in Bihar.',
      hi: 'nille द्वारा रिकॉर्ड की गई उदाहरणार्थ पवन ध्वनि (Public domain); बिहार की प्रत्यक्ष रिकॉर्डिंग नहीं है।',
    },
    localPath: '/assets/audio/wind-ambience-pd.ogg',
    sizeBytes: 3467115,
    creator: 'nille',
    license: 'Public domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:20090610_0_ambience.ogg',
    scenes: [
      'ancient-knowledge-and-civilization',
      'the-land-of-enlightenment',
      'timeless-architecture',
    ],
  },
];

export function getAudioTrackById(id: string): AudioTrackRecord | undefined {
  return AUDIO_TRACKS.find((t) => t.id === id);
}
