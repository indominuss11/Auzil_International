import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

export const auzilTheme = defineTheme({
  name: 'auzil',
  extends: neutralTheme,
  color: {accent: ['#4F7A61', '#8DB79E'], neutralStyle: 'cool'},
  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {family: 'var(--font-body)', fallbacks: 'system-ui, sans-serif'},
  },
  radius: {base: 12, multiplier: 1},
  tokens: {'--font-family-heading': 'var(--font-display), system-ui, sans-serif'},
});
