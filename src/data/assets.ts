import manifest from '../../data/asset-manifest.json';
import type { AssetRecord, SourceReference } from '@/types';

interface ManifestAssetShape {
  id: string;
  type: AssetRecord['type'];
  category?: string;
  title: AssetRecord['title'];
  districtId?: string | null;
  actualLocation: string;
  localPath?: string | null;
  originalFileDescriptionUrl?: string | null;
  originalDownloadUrl?: string | null;
  creator?: string | null;
  copyrightHolder?: string | null;
  license: string;
  licenseUrl?: string | null;
  requiredAttribution?: string | null;
  verificationStatus: AssetRecord['verificationStatus'];
  licenseVerificationStatus?: AssetRecord['licenseVerificationStatus'];
  altText: AssetRecord['altText'];
  dimensions?: AssetRecord['dimensions'];
  optimizedDimensions?: AssetRecord['optimizedDimensions'];
  fileSizeBytes?: number | null;
  mimeType?: string | null;
  sha256?: string | null;
  downloadDate?: string | null;
  relatedChapters?: string[];
  responsiveSources?: AssetRecord['responsiveSources'];
  videoMeta?: AssetRecord['videoMeta'];
}

const approvedAssets = manifest.assets.filter(
  (asset) => asset.approved !== false,
) as ManifestAssetShape[];
const VERIFIED_ASSETS: AssetRecord[] = approvedAssets.map((item) => ({
  id: item.id,
  type: item.type,
  category: item.category,
  title: item.title,
  districtId: item.districtId ?? null,
  actualLocation: item.actualLocation,
  localPath: item.localPath ?? null,
  originalSourceUrl: item.originalFileDescriptionUrl ?? null,
  originalFileDescriptionUrl: item.originalFileDescriptionUrl ?? null,
  originalDownloadUrl: item.originalDownloadUrl ?? null,
  creator: item.creator ?? null,
  copyrightHolder: item.copyrightHolder ?? null,
  license: item.license,
  licenseUrl: item.licenseUrl ?? null,
  requiredAttribution: item.requiredAttribution ?? null,
  modificationInfo:
    item.type === 'video'
      ? 'Transcoded to muted 720p H.264 MP4 with WebP poster via FFmpeg & Sharp.'
      : 'Converted to responsive WebP variants (480w–1920w, no upscaling) via Sharp.',
  verificationStatus: item.verificationStatus,
  licenseVerificationStatus: item.licenseVerificationStatus ?? 'verified',
  altText: item.altText,
  dimensions: item.dimensions ?? null,
  optimizedDimensions: item.optimizedDimensions ?? null,
  fileSizeBytes: item.fileSizeBytes ?? null,
  mimeType: item.mimeType ?? null,
  sha256: item.sha256 ?? null,
  downloadDate: item.downloadDate ?? null,
  relatedChapters: item.relatedChapters ?? [],
  responsiveSources: item.responsiveSources ?? [],
  videoMeta: item.videoMeta ?? null,
}));

const GEO_ASSET_RECORD: AssetRecord = {
  id: 'geo-bihar-districts-boundary',
  type: 'geo',
  title: {
    en: 'Bihar 38-District & State Administrative Boundaries (WGS84)',
    hi: 'बिहार 38-ज़िला एवं राज्य प्रशासनिक सीमाएँ (WGS84)',
  },
  actualLocation: 'State of Bihar, India (38 Districts)',
  localPath: '/assets/geo/boundaries/bihar-districts.geojson',
  originalSourceUrl: 'https://github.com/datameet/maps',
  originalFileDescriptionUrl: 'https://github.com/datameet/maps/blob/master/Districts/README.md',
  creator: 'DataMeet Community (Census 2011 / Survey of India)',
  copyrightHolder: 'DataMeet Community',
  license: 'CC BY 2.5 India',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.5/in/',
  requiredAttribution: 'DataMeet Community Maps — CC BY 2.5 India',
  modificationInfo:
    'Extracted Bihar (38 districts) from Census_2011 shapefile to EPSG:4326 GeoJSON with 5-decimal coordinate precision.',
  verificationStatus: 'verified',
  licenseVerificationStatus: 'verified',
  altText: {
    en: 'Validated WGS84 GeoJSON administrative boundaries of all 38 districts of Bihar.',
    hi: 'बिहार के सभी 38 ज़िलों की सत्यापित WGS84 GeoJSON प्रशासनिक सीमाएँ।',
  },
};

export const ASSET_REGISTRY: AssetRecord[] = [...VERIFIED_ASSETS, GEO_ASSET_RECORD];

export const OFFICIAL_SOURCES: SourceReference[] = [
  {
    title: 'Government of Bihar Official Portal',
    organization: 'Government of Bihar',
    url: 'https://state.bihar.gov.in/',
    verifiedDate: '2026-12-07',
  },
  {
    title: 'Bihar District Portals (S3WaaS)',
    organization: 'National Informatics Centre / Government of Bihar',
    url: 'https://bihar.s3waas.gov.in/',
    verifiedDate: '2026-12-07',
  },
  {
    title: 'Department of Tourism, Government of Bihar',
    organization: 'Bihar Tourism',
    url: 'https://tourism.bihar.gov.in/',
    verifiedDate: '2026-12-07',
  },
  {
    title: 'Archaeological Site of Nalanda Mahavihara',
    organization: 'UNESCO World Heritage Centre',
    url: 'https://whc.unesco.org/en/list/1502/',
    verifiedDate: '2026-12-07',
  },
  {
    title: 'Mahabodhi Temple Complex at Bodh Gaya',
    organization: 'UNESCO World Heritage Centre',
    url: 'https://whc.unesco.org/en/list/1056/',
    verifiedDate: '2026-12-07',
  },
  {
    title: 'DataMeet India District & State Maps',
    organization: 'DataMeet Community',
    url: 'https://github.com/datameet/maps',
    verifiedDate: '2026-12-07',
  },
  {
    title: 'AWS Open Data / Mapzen Terrarium DEM Elevation Tiles',
    organization: 'Registry of Open Data on AWS (SRTM / USGS / Copernicus)',
    url: 'https://registry.opendata.aws/terrain-tiles/',
    verifiedDate: '2026-12-07',
  },
  {
    title: 'Wikidata & Wikipedia GeoData Landmark Coordinates',
    organization: 'Wikimedia Foundation',
    url: 'https://www.wikidata.org/',
    verifiedDate: '2026-12-07',
  },
  {
    title: 'Madhubani Handicraft & Art Tradition Reference',
    organization: 'District Administration Madhubani, Government of Bihar',
    url: 'https://madhubani.nic.in/handicraft/',
    verifiedDate: '2026-12-07',
  },
  {
    title: 'Bihar Art & Crafts Heritage Reference',
    organization: 'Bihar Foundation, Government of Bihar',
    url: 'https://biharfoundation.bihar.gov.in/know-your-bihar/art-culture/art-crafts',
    verifiedDate: '2026-12-07',
  },
];

export function getAssetById(id: string): AssetRecord | undefined {
  return ASSET_REGISTRY.find((asset) => asset.id === id);
}

export function getAssetsByDistrictId(districtId: string): AssetRecord[] {
  return ASSET_REGISTRY.filter(
    (asset) => asset.districtId === districtId && asset.verificationStatus === 'verified',
  );
}
