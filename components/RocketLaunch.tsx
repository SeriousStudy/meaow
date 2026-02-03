
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Zap, Radio, Rocket } from 'lucide-react';

interface RocketLaunchProps {
  setShake: (val: boolean) => void;
}

const RocketLaunch: React.FC<RocketLaunchProps> = ({ setShake }) => {
  const [isLaunching, setIsLaunching] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const triggerLaunch = useCallback(() => {
    if (isLaunching) return;
    
    setCountdown(3);
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev === 1) {
          clearInterval(timer);
          performLiftoff();
          return null;
        }
        return prev ? prev - 1 : null;
      });
    }, 1000);
  }, [isLaunching]);

  const performLiftoff = () => {
    setIsLaunching(true);
    setShake(true);
    
    // Scroll to top logic - synced with launch
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Spawn Flame Particles on global canvas
    const flameInterval = setInterval(() => {
        const rocketPos = document.getElementById('rocket-model')?.getBoundingClientRect();
        if (rocketPos) {
           (window as any).spawnFlame(rocketPos.left + rocketPos.width / 2, rocketPos.bottom - 20);
        }
    }, 16);

    // Dynamic shockwave
    const shockwave = document.getElementById('shockwave');
    if (shockwave) {
        shockwave.style.width = '3000px';
        shockwave.style.height = '3000px';
        shockwave.style.opacity = '0';
        shockwave.style.transition = 'width 1.5s ease-out, height 1.5s ease-out, opacity 1.5s ease-out';
    }

    setTimeout(() => {
      setShake(false);
      clearInterval(flameInterval);
      if (shockwave) {
          shockwave.style.width = '0';
          shockwave.style.height = '0';
          shockwave.style.opacity = '1';
          shockwave.style.transition = 'none';
      }
    }, 6000);

    // Reset after launch sequence completes
    setTimeout(() => {
      setIsLaunching(false);
    }, 15000);
  };

  return (
    <div className="flex flex-col items-center justify-end h-full w-full pb-40">
      
      {/* 1. LAUNCH INTERFACE */}
      <div className={`mb-48 flex flex-col items-center gap-10 transition-all duration-1000 ${isLaunching ? 'opacity-0 scale-95' : 'opacity-100'}`}>
         {countdown !== null ? (
           <div className="relative">
             <div className="absolute inset-0 bg-white/20 blur-[60px] animate-pulse rounded-full" />
             <div className="relative font-num text-[12rem] md:text-[18rem] font-black text-white leading-none tracking-tighter">
               {countdown}
             </div>
           </div>
         ) : (
           <div className="flex flex-col items-center gap-12">
              <button 
                onClick={triggerLaunch}
                className="group relative w-48 h-48 rounded-full glass-card hover:bg-white/10 transition-all flex flex-col items-center justify-center gap-4 border-white/20 active:scale-90 overflow-hidden"
              >
                 <div className="absolute inset-0 shimmer opacity-20" />
                 <div className="relative p-5 rounded-full bg-cyan-500/10 group-hover:scale-110 transition-transform duration-700">
                    <Rocket className="text-cyan-400 w-10 h-10" />
                 </div>
                 <span className="text-[11px] font-black uppercase tracking-[0.6em] opacity-40">Initiate Launch</span>
              </button>
              
              <div className="flex items-center gap-4 px-8 py-3 rounded-full border border-white/5 bg-white/5">
                 <Radio size={14} className="text-emerald-400 animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Starship System: GO for Flight</span>
              </div>
           </div>
         )}
      </div>

      {/* 2. STARSHIP 3D MODEL (HIGH-FIDELITY SVG) */}
      <div 
        id="rocket-model"
        className={`relative z-20 transition-all ease-in-out ${isLaunching ? 'duration-[8000ms] -translate-y-[300vh] scale-75' : 'duration-[2000ms] translate-y-0 scale-100'}`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 1, 1)' }}
      >
        {/* Realistic Flame Plume */}
        {isLaunching && (
          <div className="absolute top-[85%] left-1/2 -translate-x-1/2 w-48 h-[600px] z-[-1]">
             {/* Mach Diamond Core */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-60 bg-gradient-to-t from-transparent via-cyan-400/80 to-white blur-md opacity-90 animate-pulse" />
             {/* Main Combustion Plume */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[500px] bg-gradient-to-t from-transparent via-orange-600/60 to-orange-400/80 blur-2xl opacity-80" />
             {/* Global Bloom */}
             <div className="absolute top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-orange-600 blur-[120px] opacity-20 animate-ping" />
          </div>
        )}

        {/* 3D RENDERED STARSHIP SVG */}
        <svg width="240" height="720" viewBox="0 0 240 720" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_40px_60px_rgba(0,0,0,0.8)]">
          <defs>
            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#71717a" />
              <stop offset="50%" stopColor="#e4e4e7" />
              <stop offset="100%" stopColor="#52525b" />
            </linearGradient>
            <linearGradient id="noseGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d4d4d8" />
              <stop offset="100%" stopColor="#71717a" />
            </linearGradient>
          </defs>
          
          {/* Main Body Cylinders */}
          <path d="M60 120 C 60 40, 180 40, 180 120 L 180 600 L 60 600 Z" fill="url(#bodyGradient)" />
          
          {/* Section Lines for Realism */}
          <rect x="60" y="240" width="120" height="2" fill="black" fillOpacity="0.1" />
          <rect x="60" y="360" width="120" height="2" fill="black" fillOpacity="0.1" />
          <rect x="60" y="480" width="120" height="2" fill="black" fillOpacity="0.1" />
          
          {/* Nose Cone Tip Details */}
          <path d="M120 40 L 125 45 L 115 45 Z" fill="#27272a" />
          
          {/* Top Aeroflaps (Fins) */}
          <path d="M60 140 L 10 180 L 60 220 Z" fill="#3f3f46" />
          <path d="M180 140 L 230 180 L 180 220 Z" fill="#3f3f46" />
          
          {/* Bottom Aeroflaps (Large Fins) */}
          <path d="M60 500 L 0 620 L 60 600 Z" fill="#27272a" />
          <path d="M180 500 L 240 620 L 180 600 Z" fill="#27272a" />
          
          {/* Raptor Engines Base */}
          <rect x="75" y="600" width="90" height="15" fill="#18181b" rx="4" />
          <circle cx="95" cy="615" r="12" fill="#09090b" />
          <circle cx="120" cy="620" r="14" fill="#09090b" />
          <circle cx="145" cy="615" r="12" fill="#09090b" />
          
          {/* SpaceX Detail Windows/Hatches */}
          <circle cx="120" cy="200" r="4" fill="black" fillOpacity="0.2" />
          <rect x="115" y="400" width="10" height="40" fill="black" fillOpacity="0.1" rx="2" />
        </svg>
      </div>

      {/* 3. GROUND PAD */}
      <div className={`absolute bottom-0 w-full flex flex-col items-center transition-opacity duration-1000 ${isLaunching ? 'opacity-0' : 'opacity-100'}`}>
         <div className="w-[400px] h-2 bg-zinc-800 border-t border-white/10 z-30" />
         <div className="flex justify-between w-[320px] -mt-6">
            <div className="w-10 h-40 bg-zinc-900 border-r border-white/5" />
            <div className="w-10 h-40 bg-zinc-900 border-l border-white/5" />
         </div>
         <div className="w-full h-20 bg-black z-40 flex items-center justify-center">
            <span className="text-[8px] font-black text-white/5 uppercase tracking-[0.8em]">Launch Complex 39A</span>
         </div>
      </div>
    </div>
  );
};

export default RocketLaunch;
