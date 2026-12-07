import type { Heritage3DExperience } from '@/types/content';

/**
 * Strictly isolated synthetic development/test GLB fixture.
 * NEVER include this entry in HERITAGE_3D_EXPERIENCES, landmarks, or production navigation.
 * It is used solely to verify GLTFLoader, OrbitControls, GSAP camera transitions, hotspots,
 * and resource disposal in automated tests and QA when real Bihar models await permission.
 */
export const SYNTHETIC_TEST_FIXTURE_EXPERIENCE: Heritage3DExperience = {
  id: 'fixture-synthetic-prism',
  landmarkId: 'synthetic-test-fixture',
  districtId: 'synthetic-test-fixture',
  title: {
    en: 'Synthetic Test Prism (Development Fixture Only)',
    hi: 'सिंथेटिक परीक्षण प्रिज्म (केवल विकास एवं परीक्षण हेतु)',
  },
  description: {
    en: 'Synthetic 8-vertex geometric GLB fixture used solely to test Three.js rendering, camera presets, hotspots, and disposal. Not a real monument or Bihar heritage scan.',
    hi: 'Three.js रेंडरिंग, कैमरा प्रीसेट, हॉटस्पॉट और संसाधन निपटान के परीक्षण हेतु निर्मित कृत्रिम GLB ज्यामिति। यह कोई वास्तविक स्मारक या बिहार धरोहर स्कैन नहीं है।',
  },
  captureMethod: 'Synthetic test geometry generated for automated QA',
  captureTechnology: 'Programmatic glTF 2.0 Binary Test Fixture',
  reconstructionDate: null,
  reconstructionIdentifier: null,
  modelFormat: 'GLB (glTF 2.0 Binary)',
  modelPath: '/private-assets/fixtures/synthetic-test-prism.glb',
  modelSizeBytes: 908,
  fileSize: '908 B (synthetic test fixture)',
  modelChecksumSha256: 'bf729334819b6370f104e1ce8c16bb2d9fa5828de413fa2a5e71d67508be98ba',
  modelSource: 'local-synthetic-test-fixture',
  creator: 'BiharVerse QA Harness',
  license: 'CC0-1.0 (Synthetic Test Fixture)',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  permissionStatus: 'approved',
  developmentOnly: true,
  commercialUseAllowed: false,
  publicDistributionAllowed: false,
  derivativeDistributionAllowed: false,
  originalSource: 'local-synthetic-test-fixture',
  originalLicence: 'CC0-1.0 (Synthetic Test Fixture)',
  attribution: 'BiharVerse QA Harness',
  checksum: 'bf729334819b6370f104e1ce8c16bb2d9fa5828de413fa2a5e71d67508be98ba',
  acquisitionMethod: 'Programmatic glTF 2.0 binary test fixture',
  provenanceStatus: 'pending',
  modificationRestrictions: {
    en: 'Development test fixture only; excluded from production heritage experiences.',
    hi: 'केवल विकास परीक्षण हेतु; उत्पादन धरोहर अनुभवों से पृथक।',
  },
  previewAssetId: null,
  cameraConfig: { position: [2.8, 2.2, 3.2], target: [0, 0.7, 0], fov: 42 },
  cameraPresets: [
    {
      id: 'overall',
      label: { en: 'Overall Structure', hi: 'समग्र संरचना' },
      position: [2.8, 2.2, 3.2],
      target: [0, 0.7, 0],
      fov: 42,
    },
    {
      id: 'front',
      label: { en: 'Front Surface', hi: 'सम्मुख सतह' },
      position: [0, 1.0, 3.4],
      target: [0, 0.7, 0],
      fov: 40,
    },
    {
      id: 'elevated',
      label: { en: 'Elevated View', hi: 'ऊपरी दृश्य' },
      position: [2.2, 3.4, 2.2],
      target: [0, 0.6, 0],
      fov: 42,
    },
  ],
  coordinateSystemNote: {
    en: 'Synthetic fixture coordinates; not architectural survey metres.',
    hi: 'कृत्रिम परीक्षण निर्देशांक; वास्तविक वास्तुकला माप नहीं।',
  },
  hotspots: [
    {
      id: 'fixture-front-surface',
      position: [0, 0.7, 0.52],
      cameraPresetId: 'front',
      label: { en: 'Front surface', hi: 'सम्मुख सतह' },
      description: {
        en: 'Neutral hotspot marker attached to visible front geometry of the synthetic test prism.',
        hi: 'सिंथेटिक परीक्षण प्रिज्म की दृश्य सम्मुख ज्यामिति पर स्थित तटस्थ हॉटस्पॉट चिह्न।',
      },
      sourceReference: 'Synthetic QA fixture geometry',
      visible: true,
    },
    {
      id: 'fixture-upper-section',
      position: [0, 1.4, 0],
      cameraPresetId: 'elevated',
      label: { en: 'Upper visible section', hi: 'ऊपरी दृश्य भाग' },
      description: {
        en: 'Neutral hotspot marker attached to the upper visible cap of the synthetic test prism.',
        hi: 'सिंथेटिक परीक्षण प्रिज्म के ऊपरी दृश्य भाग पर स्थित तटस्थ हॉटस्पॉट चिह्न।',
      },
      sourceReference: 'Synthetic QA fixture geometry',
      visible: true,
    },
  ],
  reconstructionLimitations: {
    en: 'Synthetic test fixture only — not a real Bihar monument scan.',
    hi: 'केवल कृत्रिम परीक्षण मॉडल — कोई वास्तविक बिहार स्मारक स्कैन नहीं।',
  },
  publicationStatus: 'available',
  verificationStatus: 'synthetic_test_fixture',
};
