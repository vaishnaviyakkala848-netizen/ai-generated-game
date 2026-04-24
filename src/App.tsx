/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { TRACKS } from './constants';
import { Track } from './types';
import { Music, Gamepad2, Info } from 'lucide-react';

export default function App() {
  const [currentTrack, setCurrentTrack] = useState<Track>(TRACKS[0]);
  const [currentScore, setCurrentScore] = useState(0);

  return (
    <div className="bg-black text-[#00ffff] min-h-screen flex flex-col font-pixel selection:bg-fuchsia-500/50 relative overflow-hidden">
      {/* GLITCH OVERLAYS */}
      <div className="scanlines" />
      <div className="fixed inset-0 crt-flicker pointer-events-none bg-fuchsia-500/5 z-[60]" />
      
      {/* CRYPTIC HEADER */}
      <nav className="h-14 border-b-2 border-[#00ffff]/20 flex items-center justify-between px-6 bg-black shrink-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 border-2 border-fuchsia-500 animate-pulse flex items-center justify-center">
            <span className="text-fuchsia-500 text-lg font-black">X</span>
          </div>
          <span className="font-black text-2xl tracking-[0.2em] glitch-text uppercase italic text-white">
            NEURAL_STREAM_v0.1
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm tracking-[0.2em] text-[#00ffff]/60 uppercase">
          <span className="hover:text-fuchsia-500 cursor-none transition-colors border-b border-transparent hover:border-fuchsia-500">[ MONITOR ]</span>
          <span className="hover:text-fuchsia-500 cursor-none transition-colors border-b border-transparent hover:border-fuchsia-500 text-fuchsia-400">[ RHYTHM ]</span>
          <span className="hover:text-fuchsia-500 cursor-none transition-colors border-b border-transparent hover:border-fuchsia-500">[ SYSTEM_LOGS ]</span>
        </div>
      </nav>

      <main className="flex-1 flex min-h-[calc(100vh-160px)] z-10">
        {/* LEFT: SIGNAL DATA */}
        <aside className="hidden lg:flex w-64 border-r-2 border-[#00ffff]/10 p-6 flex-col gap-8 bg-black/80 overflow-y-auto">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-fuchsia-500 uppercase tracking-widest bg-fuchsia-500/10 p-1 px-2 mb-4">SIGNAL_IDENTITY</h3>
            <div className="border-2 border-[#00ffff]/20 p-4 space-y-4 bg-black/60">
              <motion.div 
                key={currentTrack.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="aspect-square border border-[#00ffff]/30 flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all duration-500"
              >
                <img src={currentTrack.cover} alt="" className="w-full h-full object-cover" />
              </motion.div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#00ffff] uppercase tracking-tighter truncate glitch-text">{currentTrack.title}</h4>
                <p className="text-[12px] text-fuchsia-400 font-mono uppercase tracking-widest truncate">{currentTrack.artist}</p>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <h3 className="text-xs font-bold text-[#00ffff]/40 uppercase tracking-widest">WAVEFORM_QUEUE</h3>
            <div className="space-y-0.5">
              {TRACKS.map((track, i) => (
                <div 
                  key={track.id}
                  onClick={() => setCurrentTrack(track)}
                  className={`flex items-center gap-3 p-2 transition-all cursor-none border ${currentTrack.id === track.id ? 'bg-[#00ffff]/10 border-[#00ffff]/40 border-l-4 border-l-fuchsia-500' : 'border-transparent opacity-40 hover:opacity-100 hover:bg-[#00ffff]/5'}`}
                >
                  <div className="text-[14px] text-fuchsia-500 opacity-50">
                    &gt;
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[12px] font-bold truncate tracking-tight">{track.title}</p>
                    <p className="text-[10px] text-white/30 truncate uppercase tracking-widest">{track.artist}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* CENTER: NEURAL ARENA */}
        <section className="flex-1 flex flex-col items-center justify-center relative p-8">
          <div className="absolute top-4 right-4 text-[10px] text-[#00ffff]/20 leading-none">
            0x00A1F<br/>0x00B2C<br/>0x00C3D
          </div>
          <SnakeGame onScoreUpdate={setCurrentScore} accentColor={currentTrack.color} />
          <div className="absolute bottom-4 left-4 text-[10px] text-fuchsia-500/20 leading-none">
            ENCRYPTION: ACTIVE<br/>NEURAL_SYNC: 98.4%<br/>PACKET_LOSS: 0.00%
          </div>
        </section>

        {/* RIGHT: BIOMETRIC FEED */}
        <aside className="hidden xl:flex w-64 border-l-2 border-[#00ffff]/10 p-6 flex-col bg-black/80 overflow-y-auto shrink-0">
          <h3 className="text-xs font-bold text-fuchsia-500 uppercase tracking-widest bg-fuchsia-500/10 p-1 px-2 mb-6">BIOMETRIC_DATA</h3>
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                <span className="text-[#00ffff]/60">SYNAPTIC_LOAD</span>
                <span className="text-fuchsia-500">{Math.min(100, 60 + currentScore / 5).toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-[#00ffff]/5 border border-[#00ffff]/20 relative overflow-hidden">
                <motion.div 
                  className="h-full bg-fuchsia-500 shadow-[0_0_10px_#ff00ff]"
                  animate={{ width: `${Math.min(100, 60 + currentScore / 5)}%` }}
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                <span className="text-[#00ffff]/60">DOPAMINE_LVL</span>
                <span className="text-[#00ffff]">{Math.min(100, 20 + currentScore / 5).toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-[#00ffff]/5 border border-[#00ffff]/20 relative overflow-hidden">
                <motion.div 
                  className="h-full bg-[#00ffff] shadow-[0_0_10px_#00ffff]"
                  animate={{ width: `${Math.min(100, 20 + currentScore / 5)}%` }}
                />
              </div>
            </div>

            <div className="mt-12 p-4 border border-fuchsia-500/30 bg-fuchsia-500/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-fuchsia-500" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-fuchsia-500" />
              <p className="text-[12px] leading-relaxed text-[#00ffff]/60 uppercase tracking-tighter">
                [ TIP ]: ENHANCE REACTION VECTORS BY TUNING INTO THE LOW FREQUENCY OSCILLATIONS.
              </p>
            </div>
          </div>
        </aside>
      </main>

      {/* FOOTER: SIGNAL INTERFACE */}
      <footer className="h-24 border-t-2 border-[#00ffff]/20 bg-black shrink-0 relative z-[70]">
        <MusicPlayer currentTrack={currentTrack} onTrackChange={setCurrentTrack} />
      </footer>
    </div>
  );
}
