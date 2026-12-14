import { Platform } from 'react-native';

export const theme = {
  colors: {
    background: '#171219', surface: '#261D2B', parchment: '#FFF4DF',
    primary: '#802339', gold: '#F2CC8A', muted: '#C9B7C6', border: '#584451',
    ink: '#281F2A', power: '#ED907C', defense: '#8AB9E8', magic: '#C2A0ED', speed: '#F2CC8A',
    easy: '#BDE3CF', medium: '#F4D98A', hard: '#F4BD91', veryHard: '#E8B0CC',
  },
  spacing: { small: 8, medium: 16, large: 24 },
  fonts: { title: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' }) },
};
