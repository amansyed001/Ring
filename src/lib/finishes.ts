export type FinishId = 'silver' | 'stealth' | 'gold' | 'slate';

export interface RingFinish {
  id: FinishId;
  name: string;
  shortName: string;
  subtitle: string;
  hex: string;
  swatchGradient: string;
  metalColor: number;
  bevelColor: number;
  roughness: number;
  metalness: number;
  priceDelta: number;
}

export const RING_FINISHES: RingFinish[] = [
  {
    id: 'silver',
    name: 'Brushed Silver',
    shortName: 'Silver',
    subtitle: 'Grade 5 raw aerospace titanium with satin circumferential brushing.',
    hex: '#C9CDD4',
    swatchGradient: 'linear-gradient(135deg, #ECEFF2 0%, #B8BFC9 50%, #D9DCE2 100%)',
    metalColor: 0xd2d6dc,
    bevelColor: 0xebeef2,
    roughness: 0.24,
    metalness: 0.96,
    priceDelta: 0,
  },
  {
    id: 'stealth',
    name: 'Stealth Titanium',
    shortName: 'Stealth',
    subtitle: 'Diamond-like carbon coating over sandblasted charcoal titanium.',
    hex: '#282C34',
    swatchGradient: 'linear-gradient(135deg, #4A505C 0%, #1F2329 55%, #373D47 100%)',
    metalColor: 0x2b303a,
    bevelColor: 0x4b5260,
    roughness: 0.34,
    metalness: 0.92,
    priceDelta: 50,
  },
  {
    id: 'gold',
    name: 'Dawn Gold',
    shortName: 'Dawn Gold',
    subtitle: 'Warm PVD champagne-gold finish tuned to morning skin undertones.',
    hex: '#D7B996',
    swatchGradient: 'linear-gradient(135deg, #F2DEC3 0%, #C49E74 52%, #E5CBA9 100%)',
    metalColor: 0xd8b890,
    bevelColor: 0xf2dfc2,
    roughness: 0.22,
    metalness: 0.96,
    priceDelta: 50,
  },
  {
    id: 'slate',
    name: 'Glacial Slate',
    shortName: 'Slate',
    subtitle: 'Cool blue-pewter anodized finish inspired by high-altitude granite.',
    hex: '#6E7F94',
    swatchGradient: 'linear-gradient(135deg, #98A9BF 0%, #4E5E73 52%, #7C8FA8 100%)',
    metalColor: 0x6f8198,
    bevelColor: 0xa6b7cb,
    roughness: 0.26,
    metalness: 0.94,
    priceDelta: 0,
  },
];

export const BASE_PRICE = 349;
export const RING_SIZES = [6, 7, 8, 9, 10, 11, 12, 13] as const;
