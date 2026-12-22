// Generates the PNG/ICO app icons from public/icon.svg.
// Run once after changing the icon:  npm run generate-pwa-assets
import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config';

const brand = '#7a3e1d';

export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: brand } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: brand } },
  },
  images: ['public/icon.svg'],
});
