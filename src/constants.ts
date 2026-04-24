import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'AI Synthwave',
    url: 'https://cdn.pixabay.com/audio/2022/03/15/audio_7314a1c6a6.mp3', // Synthwave placeholder
    cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300&h=300',
    color: 'fuchsia'
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Neural Beats',
    url: 'https://cdn.pixabay.com/audio/2021/11/23/audio_03960d703b.mp3', // Electronic placeholder
    cover: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300&h=300',
    color: 'cyan'
  },
  {
    id: '3',
    title: 'Glitch Horizon',
    artist: 'Binary Soul',
    url: 'https://cdn.pixabay.com/audio/2023/10/26/audio_903ed729e2.mp3', // Glitch placeholder
    cover: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=300&h=300',
    color: 'lime'
  }
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
