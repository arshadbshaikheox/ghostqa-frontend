/**
 * Loader Configuration - Easy Toggle Between Dark and Light Themes
 * 
 * Use this to quickly switch between:
 * - Dark Water Ripple Loader (premium, immersive)
 * - Light Water Ripple Loader (clean, minimal)
 * 
 * Simply change the LOADER_THEME constant and your app will use the selected loader.
 */

export type LoaderTheme = 'light' | 'dark';

/**
 * Set to 'light' for bright, minimal aesthetic
 * Set to 'dark' for immersive, premium feel
 */
export const LOADER_THEME: LoaderTheme = 'light';

/**
 * Loader configuration based on theme
 */
export const LOADER_CONFIG = {
  light: {
    name: 'Light Water Ripple',
    description: 'Clean, minimal, bright aesthetic',
    colors: {
      background: 'white to light cyan gradient',
      primary: 'Teal (#0f766e)',
      accent: 'Light cyan (#7feaff)',
    },
    bestFor: 'Modern, minimalist UI applications',
  },
  dark: {
    name: 'Dark Water Ripple',
    description: 'Immersive, premium, engaging',
    colors: {
      background: 'Dark blue to cyan gradient',
      primary: 'Cyan (#06b6d4)',
      accent: 'Purple (#a855f7)',
    },
    bestFor: 'Premium, immersive experiences',
  },
};

/**
 * Get the appropriate loader component based on theme
 * @param theme - 'light' or 'dark'
 * @returns Loader component factory
 */
export function getLoaderComponent(theme: LoaderTheme) {
  if (theme === 'light') {
    return async () => {
      const { LightWaterRippleLoader } = await import(
        './LightWaterRippleLoader'
      );
      return LightWaterRippleLoader;
    };
  } else {
    return async () => {
      const { WaterRippleLoader } = await import('./WaterRippleLoader');
      return WaterRippleLoader;
    };
  }
}

/**
 * Example: How to use in your component
 * 
 * import { LOADER_THEME, LOADER_CONFIG } from './loaderConfig';
 * import { LightWaterRippleLoader } from './LightWaterRippleLoader';
 * import { WaterRippleLoader } from './WaterRippleLoader';
 * 
 * export const GenerationPage = () => {
 *   const [loading, setLoading] = useState(false);
 *
 *   return (
 *     render LightWaterRippleLoader if LOADER_THEME === 'light'
 *     otherwise render WaterRippleLoader
 *     along with page content
 *   );
 * };
 */

/**
 * Theme comparison data for UI selection
 */
export const THEME_COMPARISON = [
  {
    theme: 'light',
    aspects: {
      'Visual Style': 'Bright, clean, minimal',
      'Background': 'White to light cyan gradient',
      'Text Colors': 'Dark teal and slate',
      'Ripple Colors': 'Light blues and teals',
      'Best For': 'Modern, professional applications',
      'Mood': 'Calm, friendly, welcoming',
      'Performance': 'Excellent',
      'Accessibility': 'High contrast on light background',
    },
  },
  {
    theme: 'dark',
    aspects: {
      'Visual Style': 'Immersive, premium, tech-forward',
      'Background': 'Dark blue to cyan gradient',
      'Text Colors': 'Light cyan and gray',
      'Ripple Colors': 'Bright blues and purples',
      'Best For': 'Premium, immersive experiences',
      'Mood': 'Sophisticated, engaging, energetic',
      'Performance': 'Excellent',
      'Accessibility': 'High contrast on dark background',
    },
  },
];
