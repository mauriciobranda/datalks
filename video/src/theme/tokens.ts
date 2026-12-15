export const BRAND_COLORS = {
  basalt: '#252A2E',
  cream: '#F3E8D8',
  gold: '#D99A32',
  white: '#FFFDF8',
  red: '#B44A3C',
  mutedDark: '#B9B3A9',
  mutedLight: '#5A554E',
} as const;

export interface SeriesPalette {
  primary: string;
  secondary: string;
  accent: string;
  alert: string;
}

export const SERIES_PALETTES = {
  cidadeAbertaCaxias: {
    primary: '#712B52', // vinho-uva
    secondary: '#285B4D', // verde-serra
    accent: BRAND_COLORS.gold,
    alert: BRAND_COLORS.red,
  },
  cotidianoEmEscala: {
    primary: '#1E5B70',
    secondary: '#2E7D6B',
    accent: BRAND_COLORS.gold,
    alert: BRAND_COLORS.red,
  },
  economiaReal: {
    primary: '#355E4B',
    secondary: '#8A5A2B',
    accent: BRAND_COLORS.gold,
    alert: BRAND_COLORS.red,
  },
  culturaComportamento: {
    primary: '#6B3FA0',
    secondary: '#C45B3B',
    accent: BRAND_COLORS.gold,
    alert: BRAND_COLORS.red,
  },
} as const satisfies Record<string, SeriesPalette>;

export const BRAND_IDENTITY = {
  name: 'DataTalks.ia',
  handle: '@datatalks.ia',
  tagline: 'Os números falam. A gente traduz.',
  fontFamily: 'Poppins, Arial, sans-serif',
} as const;
