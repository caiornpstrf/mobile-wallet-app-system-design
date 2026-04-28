import { createTheme } from '@shopify/restyle';

// Shades and tints calculated with:
//   shade = main × (1 - percentage)
//   tint  = main + (255 - main) × percentage
// All brand and semantic families: 10 shades (00–09), main at index 05.
// Gray: 12 shades (00–11), no designated main.

const fontVariant = {
  defaults: {
    fontSize: 16,
    color: 'app-gray-00',
  },
  'size-64': {
    fontSize: 64,
  },
  'size-32': {
    fontSize: 32,
  },
  'size-24': {
    fontSize: 24,
  },
  'size-20': {
    fontSize: 20,
  },
  'size-18': {
    fontSize: 18,
  },
  'size-16': {
    fontSize: 16,
  },
  'size-14': {
    fontSize: 14,
  },
  'size-12': {
    fontSize: 12,
  },
};

export const theme = createTheme({
  colors: {
    // ─── Primary — rose/mauve (from logo, mandatory) ───────────────────
    'app-primary-00': '#6e373b', // -40%
    'app-primary-01': '#814045', // -30%
    'app-primary-02': '#934a4f', // -20%
    'app-primary-03': '#a65359', // -10%
    'app-primary-04': '#af575e', //  -5%
    'app-primary-05': '#b85c63', // Main
    'app-primary-06': '#c67d82', // +20%
    'app-primary-07': '#d49da1', // +40%
    'app-primary-08': '#e3bec1', // +60%
    'app-primary-09': '#f1dee0', // +80%

    // ─── Secondary — coral/peach (alternative: lavender muted) ───────────
    // Alternativa lavanda muted (~#9c7fb8) — uncomment if you want to switch:
    'app-secondary-00': '#5e4c6e', // -40%
    'app-secondary-01': '#6d5981', // -30%
    'app-secondary-02': '#7d6693', // -20%
    'app-secondary-03': '#8c72a6', // -10%
    'app-secondary-04': '#9479af', //  -5%
    'app-secondary-05': '#9c7fb8', // Main
    'app-secondary-06': '#b099c6', // +20%
    'app-secondary-07': '#c4b2d4', // +40%
    'app-secondary-08': '#d7cce3', // +60%
    'app-secondary-09': '#ebe5f1', // +80%
    // 'app-secondary-00': '#824a40', // -40%
    // 'app-secondary-01': '#98574a', // -30%
    // 'app-secondary-02': '#ae6355', // -20%
    // 'app-secondary-03': '#c3705f', // -10%
    // 'app-secondary-04': '#ce7665', //  -5%
    // 'app-secondary-05': '#d97c6a', // Main
    // 'app-secondary-06': '#e19688', // +20%
    // 'app-secondary-07': '#e8b0a6', // +40%
    // 'app-secondary-08': '#f0cbc3', // +60%
    // 'app-secondary-09': '#f7e5e1', // +80%

    // ─── Accent — teal/green ─────────────────────────────────────────────────
    'app-accent-00': '#2c5b58', // -40%
    'app-accent-01': '#346a66', // -30%
    'app-accent-02': '#3b7975', // -20%
    'app-accent-03': '#438883', // -10%
    'app-accent-04': '#468f8b', //  -5%
    'app-accent-05': '#4a9792', // Main
    'app-accent-06': '#6eaca8', // +20%
    'app-accent-07': '#92c1be', // +40%
    'app-accent-08': '#b7d5d3', // +60%
    'app-accent-09': '#dbeae9', // +80%

    // ─── Gray — 12 shades (00–11), black to white ─────────────────────────────
    'app-gray-00': '#2A2A2A', //   0% - Black
    'app-gray-01': '#3f3f3f', //  10%
    'app-gray-02': '#555555', //  20%
    'app-gray-03': '#6a6a6a', //  30%
    'app-gray-04': '#7f7f7f', //  40%
    'app-gray-05': '#959595', //  50%
    'app-gray-06': '#b3b3b3', //  60%
    'app-gray-07': '#c4c4c4', //  70%
    'app-gray-08': '#d5d5d5', //  80%
    'app-gray-09': '#e6e6e6', //  90%
    'app-gray-10': '#f7f7f7', //  95%
    'app-gray-11': '#ffffff', // 100% - White

    // ─── Shadow — black with opacity variations ───────────────────────────────
    'app-shadow-00': '#000000FF',
    'app-shadow-01': '#000000A0',
    'app-shadow-02': '#00000090',
    'app-shadow-03': '#00000080',
    'app-shadow-04': '#00000070',
    'app-shadow-05': '#00000060',
    'app-shadow-06': '#00000050',
    'app-shadow-07': '#00000040',
    'app-shadow-08': '#00000030',
    'app-shadow-09': '#00000020',
    'app-shadow-10': '#00000010',

    // ─── Semantic — 10 shades (00–09), main at index 05 ──────────────────────
    'app-error-00': '#992e2e', // -40%
    'app-error-01': '#b33636', // -30%
    'app-error-02': '#cc3e3e', // -20%
    'app-error-03': '#e64545', // -10%
    'app-error-04': '#f24949', //  -5%
    'app-error-05': '#ff4d4d', // Main
    'app-error-06': '#ff7171', // +20%
    'app-error-07': '#ff9494', // +40%
    'app-error-08': '#ffb8b8', // +60%
    'app-error-09': '#ffdbdb', // +80%

    'app-success-00': '#2e6930', // -40%
    'app-success-01': '#357b38', // -30%
    'app-success-02': '#3d8c40', // -20%
    'app-success-03': '#449e48', // -10%
    'app-success-04': '#48a64c', //  -5%
    'app-success-05': '#4caf50', // Main
    'app-success-06': '#70bf73', // +20%
    'app-success-07': '#94cf96', // +40%
    'app-success-08': '#b7dfb9', // +60%
    'app-success-09': '#dbefdc', // +80%

    'app-warning-00': '#995b00', // -40%
    'app-warning-01': '#b36a00', // -30%
    'app-warning-02': '#cc7a00', // -20%
    'app-warning-03': '#e68900', // -10%
    'app-warning-04': '#f29000', //  -5%
    'app-warning-05': '#ff9800', // Main
    'app-warning-06': '#ffad33', // +20%
    'app-warning-07': '#ffc166', // +40%
    'app-warning-08': '#ffd699', // +60%
    'app-warning-09': '#ffeacc', // +80%

    'app-info-00': '#145a92', // -40%
    'app-info-01': '#1769aa', // -30%
    'app-info-02': '#1a78c2', // -20%
    'app-info-03': '#1e87db', // -10%
    'app-info-04': '#1f8fe7', //  -5%
    'app-info-05': '#2196f3', // Main
    'app-info-06': '#4dabf5', // +20%
    'app-info-07': '#7ac0f8', // +40%
    'app-info-08': '#a6d5fa', // +60%
    'app-info-09': '#d3eafd', // +80%

    'app-transparent': 'transparent',
  },
  spacing: {
    none: 0,
    'space-04': 4,
    'space-08': 8,
    'space-12': 12,
    'space-16': 16,
    'space-24': 24,
    'space-32': 32,
    'space-40': 40,
    'space-48': 48,
    'space-64': 64,
  },
  borderRadii: {
    none: 0,
    'radius-04': 4,
    'radius-06': 6,
    'radius-12': 12,
    'radius-16': 16,
    'radius-20': 20,
    'radius-24': 24,
    pill: 5000,
    full: 9999,
  },
  textVariants: fontVariant,
  iconVariants: fontVariant,
  breakpoints: {},
  zIndices: {
    behind: -1,
    base: 0,
    infront: 1,
    header: 5,
    dropdown: 10,
    overlay: 20,
    modal: 30,
    alert: 40,
    toast: 50,
    topmost: 9999,
  },
});

export type Theme = typeof theme;
export type Colors = keyof Theme['colors'];
export type Spacing = keyof Theme['spacing'];
export type BorderRadii = keyof Theme['borderRadii'];
export type TextVariants = keyof Theme['textVariants'];
