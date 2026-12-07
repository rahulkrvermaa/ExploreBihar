import type { StyleSpecification } from 'maplibre-gl';
import { HERITAGE_MAP_COLORS } from './mapConfig';

export function createHeritageMapStyle(): StyleSpecification {
  return {
    version: 8,
    name: 'Aapan Bihar Heritage Atlas',
    sources: {},
    layers: [
      {
        id: 'background',
        type: 'background',
        paint: {
          'background-color': HERITAGE_MAP_COLORS.mudPlaster,
        },
      },
    ],
  };
}
