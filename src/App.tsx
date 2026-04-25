/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Terminal, Activity, Disc, Zap, AlertTriangle } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-void text-white selection:bg-cyan-glow selection:text-black relative overflow-hidden flex flex-col">
      {/* Background Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/20 blur-[150px] rounded-full" />
      </div>

      <div className="scanlines opacity-20" />
      
      {/* Top Navbar */}
      <header className="h-16 flex items-center justify-between px-8 glass-panel z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.5)] flex items-center justify-center">
            <Activity className="w-5 h-5 text-black" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter uppercase font-sans">
            NEON<span className="text-cyan-glow">SNAKE</span>
          </h1>
        </div>
        
        <div className="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-white/50">
          <div className="flex items-center gap-2">
            System: <span className="text-green-400">Online</span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <div className="text-lg font-mono text-cyan-glow">23:45</div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden z-10 relative">
        
        {/* Left Information Bar */}
        <aside className="w-72 bg-black/20 backdrop-blur-sm border-r border-white/5 p-6 flex flex-col gap-8">
           <div>
             <h2 className="text-xs font-semibold text-white/40 uppercase tracking-[0.2em] mb-4">System Status</h2>
             <ul className="font-mono text-xs space-y-4 text-white/60">
               <li className="flex gap-3">
                  <span className="text-cyan-glow font-bold">0x01</span> 
                  Memory_Map: Stable
               </li>
               <li className="flex gap-3">
                  <span className="text-cyan-glow font-bold">0x02</span> 
                  Neural_Link: Active
               </li>
               <li className="flex gap-3">
                  <span className="text-purple-glow font-bold animate-pulse">0x03</span> 
                  Void_Buffer: Locked
               </li>
             </ul>
           </div>

           <div className="p-4 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-white/10 rounded-2xl">
              <div className="text-[10px] text-cyan-glow font-mono mb-1 uppercase tracking-widest">HIGHSCORE</div>
              <div className="text-2xl font-mono font-bold tracking-wider">004,820</div>
           </div>

           <div className="mt-auto p-4 bg-white/5 rounded-xl border border-white/5">
              <div className="flex items-center gap-2 text-xs text-white/40 mb-2">
                 <Terminal className="w-3 h-3" /> CONSOLE_OUTPUT
              </div>
              <div className="font-mono text-[10px] text-cyan-glow/50 space-y-1">
                 <p>&gt; Initializing bridge...</p>
                 <p>&gt; Connection established.</p>
                 <p>&gt; Ready for input.</p>
              </div>
           </div>
        </aside>

        {/* Center: Snake Game */}
        <section className="flex-1 flex flex-col p-8 items-center justify-center relative bg-black/10 overflow-y-auto">
          <SnakeGame />
        </section>

      </main>

      {/* Bottom Music Player / Footer */}
      <footer className="h-24 glass-panel-heavy flex items-center px-12 gap-12 z-20">
        <MusicPlayer />
      </footer>

      {/* Grid Overlay */}
      <div className="fixed bottom-0 left-0 w-full h-[2px] bg-cyan-glow/20 animate-scanline z-50 pointer-events-none" />
    </div>
  );
}

