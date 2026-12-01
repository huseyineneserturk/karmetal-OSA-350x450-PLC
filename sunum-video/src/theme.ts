import {loadFont as loadGrotesk} from '@remotion/google-fonts/SpaceGrotesk';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

const grotesk = loadGrotesk('normal', {weights: ['500', '700'], subsets: ['latin', 'latin-ext']});
const inter = loadInter('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin', 'latin-ext']});
const mono = loadMono('normal', {weights: ['500', '700'], subsets: ['latin', 'latin-ext']});

export const FONT = {
  display: grotesk.fontFamily,
  body: inter.fontFamily,
  mono: mono.fontFamily,
};

export const C = {
  bg: '#0D1014',
  panel: '#151A21',
  panel2: '#1B222B',
  line: 'rgba(255,255,255,0.09)',
  text: '#F2F4F7',
  dim: '#9AA4B2',
  faint: '#5B6573',
  red: '#E31E24',
  yellow: '#FFC400',
  teal: '#14B8A6',
  critical: '#E31E24',
  high: '#F97316',
  medium: '#EAB308',
  low: '#22C55E',
};

export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const TRANSITION = 12; // frames of overlap between scenes
