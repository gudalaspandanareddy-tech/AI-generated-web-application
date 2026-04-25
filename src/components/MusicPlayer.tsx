import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "SYNTH_VOICE_01",
    artist: "ARCHIVE_DEPT",
    duration: "3:42",
    color: "cyan-neon"
  },
  {
    id: 2,
    title: "NEON_DRIFT_X",
    artist: "NULL_POINTER",
    duration: "4:15",
    color: "magenta-neon"
  },
  {
    id: 3,
    title: "GLITCH_IN_THE_SHELL",
    artist: "VOID_RUNNER",
    duration: "2:58",
    color: "glitch-green"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="flex-1 flex items-center gap-12 w-full">
      {/* Track Info */}
      <div className="flex items-center gap-6 w-72">
        <div className="w-12 h-12 bg-white/10 rounded-lg overflow-hidden border border-white/20 relative group">
          <div className={`w-full h-full bg-gradient-to-tr from-cyan-500 to-purple-500 opacity-60 ${isPlaying ? 'animate-pulse' : ''}`} />
          <div className="absolute inset-0 flex items-center justify-center">
            <Music className={`w-6 h-6 text-white ${isPlaying ? 'animate-spin-slow' : ''}`} />
          </div>
        </div>
        <div>
          <div className="text-sm font-bold text-white tracking-tight">{currentTrack.title}</div>
          <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">
            {currentTrack.artist} // 128 BPM
          </div>
        </div>
      </div>

      {/* Controls & Progress */}
      <div className="flex-1 flex flex-col items-center gap-2">
        <div className="flex items-center gap-8">
          <button 
            onClick={prevTrack}
            className="text-white/40 hover:text-cyan-glow transition-colors"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-12 h-12 flex items-center justify-center bg-white text-black rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>
          <button 
            onClick={nextTrack}
            className="text-white/40 hover:text-cyan-glow transition-colors"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
        
        <div className="w-full max-w-md flex items-center gap-3">
          <span className="text-[10px] font-mono text-white/40 tracking-tighter">1:42</span>
          <div className="h-1 flex-1 bg-white/10 rounded-full relative">
            <motion.div 
              className="absolute h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
              animate={{ width: isPlaying ? "45%" : "20%" }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]" />
            </motion.div>
          </div>
          <span className="text-[10px] font-mono text-white/40 tracking-tighter">{currentTrack.duration}</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="w-72 flex justify-end gap-6 items-center">
        <div className="flex items-center gap-3">
          <Volume2 className="w-4 h-4 text-white/40" />
          <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-[80%] bg-white/40 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
