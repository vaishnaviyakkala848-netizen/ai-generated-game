import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { Track } from '../types';
import { TRACKS } from '../constants';

interface MusicPlayerProps {
  onTrackChange: (track: Track) => void;
  currentTrack: Track;
}

const COLOR_MAP: Record<string, string> = {
  fuchsia: 'bg-fuchsia-500',
  cyan: 'bg-cyan-500',
  lime: 'bg-lime-500'
};

const TEXT_COLOR_MAP: Record<string, string> = {
  fuchsia: 'text-fuchsia-500',
  cyan: 'text-cyan-500',
  lime: 'text-lime-500'
};

export default function MusicPlayer({ currentTrack, onTrackChange }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(currentTrack.url);
    } else {
      audioRef.current.src = currentTrack.url;
    }

    const audio = audioRef.current;

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      skipTrack(1);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);

    if (isPlaying) {
      audio.play().catch(console.error);
    }

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrack.id]); // Optimized dependency

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipTrack = (dir: number) => {
    const currentIndex = TRACKS.findIndex(t => t.id === currentTrack.id);
    let nextIndex = currentIndex + dir;
    if (nextIndex >= TRACKS.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = TRACKS.length - 1;
    onTrackChange(TRACKS[nextIndex]);
    setIsPlaying(true); // Auto-play on skip
  };

  return (
    <div className="h-full w-full px-8 flex items-center gap-8 max-w-[1920px] mx-auto font-pixel">
      {/* SIGNAL INFO */}
      <div className="flex items-center gap-6 w-72 shrink-0">
        <div className="w-12 h-12 border-2 border-[#00ffff]/40 bg-black flex items-center justify-center shrink-0 overflow-hidden relative">
           <div className="absolute inset-0 bg-fuchsia-500/10 animate-pulse" />
           <img src={currentTrack.cover} className="w-full h-full object-cover grayscale brightness-50" referrerPolicy="no-referrer" alt="" />
        </div>
        <div className="overflow-hidden space-y-1">
          <p className="text-[16px] font-black truncate uppercase tracking-tighter glitch-text text-white">{currentTrack.title}</p>
          <p className="text-[11px] text-fuchsia-500 truncate uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      {/* CORE INTERFACE */}
      <div className="flex-1 flex flex-col items-center gap-2 max-w-xl mx-auto">
        <div className="flex items-center gap-12">
          <button 
            onClick={() => skipTrack(-1)}
            className="text-[#00ffff]/40 hover:text-fuchsia-500 transition-colors cursor-none"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 bg-[#00ffff] text-black border-2 border-white/20 flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-[0_0_15px_#00ffff]"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current translate-x-0.5" />
            )}
          </button>

          <button 
            onClick={() => skipTrack(1)}
            className="text-[#00ffff]/40 hover:text-fuchsia-500 transition-colors cursor-none"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>

        <div className="w-full flex items-center gap-4">
          <span className="text-[12px] text-[#00ffff]/40 w-12 text-right">
            {Math.floor(progress * 2.22 / 60)}:{(Math.floor(progress * 2.22 % 60)).toString().padStart(2, '0')}
          </span>
          <div className="flex-1 h-3 bg-white/5 border border-white/10 relative cursor-none group">
            <motion.div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-fuchsia-500 to-[#00ffff] shadow-[0_0_10px_rgba(0,255,255,0.5)]"
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
            />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
          </div>
          <span className="text-[12px] text-[#00ffff]/40 w-12">03:42</span>
        </div>
      </div>

      {/* FREQUENCY LOCK */}
      <div className="w-72 flex justify-end items-center gap-6 shrink-0">
        <Volume2 className="w-5 h-5 text-fuchsia-500" />
        <div className="w-32 h-2 bg-white/5 border border-white/10 relative overflow-hidden">
          <div className="h-full bg-white/20 w-2/3 shadow-[0_0_5px_white]"></div>
        </div>
      </div>
    </div>
  );
}
