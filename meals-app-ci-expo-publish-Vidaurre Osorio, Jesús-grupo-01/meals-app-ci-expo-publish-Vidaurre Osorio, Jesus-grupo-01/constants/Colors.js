
// Colores de Categorías (compartidos entre todos los themes)
const categoryColors = {
  criolla: '#E91E63',
  rapido: '#FF5722',
  sopas: '#FF9800',
  marina: '#FFC107',
  light: '#2196F3',
  exotica: '#4CAF50',
  desayuno: '#00BCD4',
  chifa: '#8BC34A',
  postres: '#E040FB',
  tradicional: '#00ACC1',
};

// Theme Light (Original)
const LightTheme = {
  // Colores Principales (Brand)
  primary: '#008000',
  primaryLight: '#52b788',
  primaryMedium: '#2d6a4f',
  primaryDark: '#1b4332',

  // Fondos
  backgroundLight: '#f8f9fa',
  backgroundGray: '#f5f5f5',
  backgroundWhite: '#fff',
  backgroundGreenLight: '#f0f8ea',
  backgroundGreenPale: '#d8f3dc',

  // Textos
  textDark: '#1a1a1a',
  textGray: '#6c757d',
  textDarkGray: '#3a3a3a',
  textVeryDark: '#2d3748',
  textBlack: '#000',
  textWhite: '#fff',
  

  // Acentos y Estados
  accentGreen: '#c3e6c3',
  accentGreenUnderline: '#52b788',

  // Badges y Características
  badgeBlue: '#007bff',
  badgeBlueLight: '#007bff20',

  // Complejidad (Complexity)
  complexitySimple: '#28a745',
  complexityChallenging: '#ffc107',
  complexityHard: '#dc3545',

  // Affordability
  affordabilityPricey: '#fd7e14',
  affordabilityLuxurious: '#6f42c1',

  // Genéricos
  white: '#fff',
  black: '#000',
  gray: '#ccc',
  grayMedium: '#6c757d',

  // Sombras
  shadowBlack: '#000',
  shadowBlackOpacity: 'rgba(0, 0, 0, 0.3)',

  // Transparencias
  whiteTransparent: '#ffffff50',

  // Colores de Categorías
  categories: categoryColors,
};

// Theme Dark (Nuevo)
const DarkTheme = {
  // Colores Principales (Brand) - Versión más brillante para dark mode
  primary: '#52b788',
  primaryLight: '#74c69d',
  primaryMedium: '#40916c',
  primaryDark: '#2d6a4f',

  // Fondos - Tonos oscuros
  backgroundLight: '#1a1a1a',
  backgroundGray: '#2d2d2d',
  backgroundWhite: '#242424',
  backgroundGreenLight: '#1e2d24',
  backgroundGreenPale: '#2a3f31',

  // Textos - Tonos claros
  textDark: '#f8f9fa',
  textGray: '#b0b0b0',
  textDarkGray: '#d1d1d1',
  textVeryDark: '#e8e8e8',
  textBlack: '#fff',
  textWhite: '#1a1a1a',

  // Acentos y Estados
  accentGreen: '#2a3f31',
  accentGreenUnderline: '#74c69d',

  // Badges y Características - Tonos ajustados
  badgeBlue: '#4da3ff',
  badgeBlueLight: '#4da3ff30',

  // Complejidad (Complexity) - Más brillantes
  complexitySimple: '#4ecb71',
  complexityChallenging: '#ffd54f',
  complexityHard: '#ef5350',

  // Affordability - Más brillantes
  affordabilityPricey: '#ff9a44',
  affordabilityLuxurious: '#9575cd',

  // Genéricos
  white: '#1a1a1a',
  black: '#fff',
  gray: '#555',
  grayMedium: '#b0b0b0',

  // Sombras
  shadowBlack: '#000',
  shadowBlackOpacity: 'rgba(0, 0, 0, 0.6)',

  // Transparencias
  whiteTransparent: '#ffffff30',

  // Colores de Categorías (mantienen los mismos colores vibrantes)
  categories: categoryColors,
};

// Theme Oceano (Nuevo - Alternativo con tonos azules)
const OceanTheme = {
  // Colores Principales - Tonos azul océano
  primary: '#006994',
  primaryLight: '#0891b2',
  primaryMedium: '#0e7490',
  primaryDark: '#164e63',

  // Fondos
  backgroundLight: '#f0f9ff',
  backgroundGray: '#e0f2fe',
  backgroundWhite: '#fff',
  backgroundGreenLight: '#e0f2fe',
  backgroundGreenPale: '#bae6fd',

  // Textos
  textDark: '#164e63',
  textGray: '#64748b',
  textDarkGray: '#475569',
  textVeryDark: '#1e293b',
  textBlack: '#0c0a09',
  textWhite: '#fff',

  // Acentos y Estados
  accentGreen: '#7dd3fc',
  accentGreenUnderline: '#0891b2',

  // Badges y Características
  badgeBlue: '#0284c7',
  badgeBlueLight: '#0284c720',

  // Complejidad (Complexity)
  complexitySimple: '#059669',
  complexityChallenging: '#ea580c',
  complexityHard: '#dc2626',

  // Affordability
  affordabilityPricey: '#f97316',
  affordabilityLuxurious: '#7c3aed',

  // Genéricos
  white: '#fff',
  black: '#0c0a09',
  gray: '#cbd5e1',
  grayMedium: '#64748b',

  // Sombras
  shadowBlack: '#0c0a09',
  shadowBlackOpacity: 'rgba(12, 10, 9, 0.3)',

  // Transparencias
  whiteTransparent: '#ffffff50',

  // Colores de Categorías
  categories: categoryColors,
};

// Theme Sunset (Nuevo - Alternativo con tonos cálidos)
const SunsetTheme = {
  // Colores Principales - Tonos naranja/rojizo
  primary: '#dc2626',
  primaryLight: '#f87171',
  primaryMedium: '#dc2626',
  primaryDark: '#991b1b',

  // Fondos
  backgroundLight: '#fef2f2',
  backgroundGray: '#fee2e2',
  backgroundWhite: '#fff',
  backgroundGreenLight: '#fef2f2',
  backgroundGreenPale: '#fecaca',

  // Textos
  textDark: '#7f1d1d',
  textGray: '#78716c',
  textDarkGray: '#57534e',
  textVeryDark: '#292524',
  textBlack: '#1c1917',
  textWhite: '#fff',

  // Acentos y Estados
  accentGreen: '#fca5a5',
  accentGreenUnderline: '#f87171',

  // Badges y Características
  badgeBlue: '#ea580c',
  badgeBlueLight: '#ea580c20',

  // Complejidad (Complexity)
  complexitySimple: '#65a30d',
  complexityChallenging: '#eab308',
  complexityHard: '#b91c1c',

  // Affordability
  affordabilityPricey: '#f59e0b',
  affordabilityLuxurious: '#a855f7',

  // Genéricos
  white: '#fff',
  black: '#1c1917',
  gray: '#d6d3d1',
  grayMedium: '#78716c',

  // Sombras
  shadowBlack: '#1c1917',
  shadowBlackOpacity: 'rgba(28, 25, 23, 0.3)',

  // Transparencias
  whiteTransparent: '#ffffff50',

  // Colores de Categorías
  categories: categoryColors,
};

// Exportar themes
export const Themes = {
  light: LightTheme,
  dark: DarkTheme,
  ocean: OceanTheme,
  sunset: SunsetTheme,
};

// Exportar theme por defecto (para compatibilidad con código existente)
export default LightTheme;
