
import React, { useState, useEffect, useRef } from 'react';
import { ToolType, ThemeType, ViewType, AppSettings } from './types';
import Pomodoro from './components/Pomodoro';
import Stopwatch from './components/Stopwatch';
import Timer from './components/Timer';
import TimeManagement from './components/TimeManagement';
import ThemeSelector from './components/ThemeSelector';
import SettingsModal from './components/SettingsModal';
import RocketLaunch from './components/RocketLaunch';
import { soundEngine, AlarmSound } from './services/SoundEngine';
import { 
  Settings, Clock, Timer as TimerIcon, StopCircle, LayoutDashboard, Telescope, 
  Wind, Music, History, Zap, Target, ChevronDown, Volume2, Maximize,
  Activity, Globe, Terminal, Shield, Cpu, Zap as Flash, Command, Star,
  Satellite, Radio, Map, BarChart3, Database, Layers, Eye
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>(ToolType.POMODORO);
  const [activeView, setActiveView] = useState<ViewType>(ViewType.TOOLS);
  const [theme, setTheme] = useState<ThemeType>(ThemeType.VOID);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [altitude, setAltitude] = useState(0);

  const themeConfig: Record<ThemeType, { nebula1: string, nebula2: string, accent: string }> = {
    [ThemeType.OBSIDIAN]: { nebula1: '#111', nebula2: '#000', accent: '#fff' },
    [ThemeType.ANDROMEDA]: { nebula1: '#3c096c', nebula2: '#10002b', accent: '#9d4edd' },
    [ThemeType.SOLAR_FLARE]: { nebula1: '#9b2226', nebula2: '#ae2012', accent: '#e9d8a6' },
    [ThemeType.NEPTUNE]: { nebula1: '#0077b6', nebula2: '#023e8a', accent: '#00f2ff' },
    [ThemeType.MARS]: { nebula1: '#6a040f', nebula2: '#370617', accent: '#ff4d6d' },
    [ThemeType.JUPITER]: { nebula1: '#bc6c25', nebula2: '#dda15e', accent: '#fefae0' },
    [ThemeType.STARDUST]: { nebula1: '#4a4e69', nebula2: '#22223b', accent: '#f2e9e4' },
    [ThemeType.VOID]: { nebula1: '#050505', nebula2: '#000', accent: '#333' },
    [ThemeType.ETHEREAL]: { nebula1: '#48cae4', nebula2: '#00b4d8', accent: '#fff' },
    [ThemeType.CORE]: { nebula1: '#2d6a4f', nebula2: '#1b4332', accent: '#d8f3dc' },
  };

  useEffect(() => {
    const config = themeConfig[theme];
    document.documentElement.style.setProperty('--nebula-1', config.nebula1);
    document.documentElement.style.setProperty('--nebula-2', config.nebula2);
    document.documentElement.style.setProperty('--accent', config.accent);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
        setAltitude(Math.floor(window.scrollY / 10));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [appSettings, setAppSettings] = useState<AppSettings>({
    soundEnabled: true,
    autoStartBreaks: false,
    selectedAlarm: 'Harmonic Chime'
  });

  return (
    <div className={`relative min-h-screen w-full transition-all duration-[2s] flex flex-col items-center ${isShaking ? 'shake' : ''}`}>
      
      {/* 1. HUD: TACTICAL HEADER */}
      <header className="fixed top-0 w-full max-w-[95vw] mt-6 z-[60] flex justify-between items-center glass-card px-10 py-5 rounded-[2rem] border-white/5 animate-in slide-in-from-top-12 duration-1000">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl mission-ui group-hover:rotate-12 transition-all shadow-[0_0_30px_rgba(0,242,255,0.15)]">
              <Telescope className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-xl font-num font-black tracking-tighter text-white">INTERSTELLAR HUB</h1>
              <div className="flex items-center gap-2 opacity-40 text-[8px] font-bold tracking-[0.4em] uppercase">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Altitude: {altitude} KM
              </div>
            </div>
          </div>
          
          <div className="h-8 w-px bg-white/10 hidden lg:block" />
          
          <nav className="hidden lg:flex items-center gap-8">
             {['Stellar', 'Telemetry', 'Logistics', 'Security'].map(l => (
               <button key={l} className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 hover:opacity-100 transition-all hover:translate-y-[-1px]">{l}</button>
             ))}
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden xl:flex items-center gap-10 mr-10">
             <div className="flex flex-col items-end gap-1">
                <span className="text-[8px] font-black opacity-20 uppercase tracking-widest">Core Velocity</span>
                <span className="font-mono text-[10px] text-cyan-400">7.82 km/s</span>
             </div>
             <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 shimmer" style={{width: '75%'}} />
             </div>
          </div>
          <ThemeSelector currentTheme={theme} onThemeChange={setTheme} />
          <button onClick={() => setIsSettingsOpen(true)} className="w-12 h-12 flex items-center justify-center rounded-2xl glass hover:bg-white/10 transition-all border-white/10">
            <Settings size={20} className="opacity-70" />
          </button>
        </div>
      </header>

      {/* 2. PRIMARY MISSION CONTROL */}
      <main className="w-full max-w-7xl pt-44 px-6 space-y-40 pb-60">
        
        {/* MODULE 01: TEMPORAL MATRIX */}
        <section className="space-y-16 animate-in fade-in duration-1000">
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-4 px-8 py-3 rounded-full mission-ui">
               <Layers size={14} className="text-cyan-400 opacity-60" />
               <span className="text-[10px] font-black tracking-[1em] opacity-50 uppercase">Temporal Logic Engine</span>
            </div>
            
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { id: ToolType.POMODORO, label: 'Neural Focus', icon: Clock, desc: 'Deep Work Protocol' },
                { id: ToolType.TIMER, label: 'Countdown', icon: TimerIcon, desc: 'Target Deadline' },
                { id: ToolType.STOPWATCH, label: 'Precision Split', icon: StopCircle, desc: 'Chrono Baseline' },
              ].map(tool => (
                <button key={tool.id} onClick={() => setActiveTool(tool.id)} className={`p-10 rounded-[2.5rem] text-left transition-all duration-700 relative overflow-hidden group ${activeTool === tool.id ? 'glass-card border-white/20' : 'opacity-20 hover:opacity-100 hover:bg-white/5'}`}>
                  {activeTool === tool.id && <div className="absolute inset-0 shimmer opacity-20" />}
                  <tool.icon size={32} className={`mb-6 transition-transform group-hover:scale-110 ${activeTool === tool.id ? 'text-white' : 'opacity-50'}`} />
                  <span className="block text-sm font-black uppercase tracking-widest mb-2">{tool.label}</span>
                  <span className="block text-[10px] opacity-40 uppercase tracking-tight">{tool.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card p-16 md:p-24 rounded-[4rem] min-h-[650px] flex items-center justify-center relative shadow-[0_0_120px_rgba(0,0,0,0.8)] border-white/5 overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
             <div className="absolute top-10 left-10 opacity-[0.05] group-hover:scale-110 transition-transform"><Database size={240} /></div>
             <div className="w-full max-w-5xl z-10">
                {activeTool === ToolType.POMODORO && <Pomodoro settings={appSettings} />}
                {activeTool === ToolType.STOPWATCH && <Stopwatch />}
                {activeTool === ToolType.TIMER && <Timer settings={appSettings} />}
             </div>
          </div>
        </section>

        {/* MODULE 02: MULTI-SYSTEM TELEMETRY */}
        <section className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           {/* Acoustic & Sound Matrix */}
           <div className="lg:col-span-2 glass-card p-12 rounded-[3.5rem] space-y-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-400"><Radio size={24} /></div>
                  <div>
                    <h3 className="font-num font-bold text-lg tracking-widest uppercase">Stellar Frequency</h3>
                    <p className="text-[9px] font-black opacity-20 uppercase tracking-[0.4em]">Atmospheric Synthesis</p>
                  </div>
                </div>
                <div className="w-24 h-8 bg-black/40 rounded-xl flex items-center justify-center gap-1 px-3">
                   {[4,7,3,9,5,2,8].map((h, i) => <div key={i} className="w-1 bg-cyan-500/40 rounded-full animate-pulse" style={{height: `${h*10}%`}} />)}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                 {['Void Hum', 'Deep Rain', 'Binary Flow', 'Nebula', 'Solar Wind', 'Pulse', 'Station', 'Zenith'].map(s => (
                   <button key={s} className="p-6 rounded-2xl glass-card border-white/5 hover:border-cyan-500/30 transition-all text-left group">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-40 block mb-2 group-hover:text-cyan-400 transition-colors">{s}</span>
                      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-500/40 group-hover:w-full transition-all" style={{width: '20%'}} />
                      </div>
                   </button>
                 ))}
              </div>
           </div>

           {/* Biometric Link */}
           <div className="glass-card p-12 rounded-[3.5rem] space-y-10">
              <div className="flex items-center gap-5">
                 <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-400"><Activity size={24} /></div>
                 <h3 className="font-num font-bold text-lg tracking-widest uppercase">Neural Link</h3>
              </div>
              <div className="space-y-6">
                 {[
                   { l: 'Clarity', v: '94%', c: 'bg-cyan-500' },
                   { l: 'Stress', v: '12%', c: 'bg-rose-500' },
                   { l: 'Pulse', v: '78bpm', c: 'bg-emerald-500' }
                 ].map(b => (
                   <div key={b.l} className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase opacity-30 tracking-widest">
                        <span>{b.l}</span>
                        <span>{b.v}</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full ${b.c} shimmer`} style={{width: b.v.includes('%') ? b.v : '75%'}} />
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* Global World Clock */}
           <div className="glass-card p-12 rounded-[3.5rem] space-y-10 bg-gradient-to-br from-white/[0.03] to-transparent">
              <div className="flex items-center gap-5">
                 <div className="p-4 rounded-2xl bg-amber-500/10 text-amber-400"><Globe size={24} /></div>
                 <h3 className="font-num font-bold text-lg tracking-widest uppercase">Coverage</h3>
              </div>
              <div className="space-y-6">
                 {['KSC-Florida', 'Starbase-TX', 'Vandenberg-CA'].map(city => (
                   <div key={city} className="flex justify-between items-center p-4 rounded-2xl bg-black/20 border border-white/5">
                      <span className="text-[9px] font-black opacity-30 uppercase tracking-widest">{city}</span>
                      <span className="font-mono text-[10px] text-amber-400">ACTIVE</span>
                   </div>
                 ))}
              </div>
           </div>
        </section>

        {/* MODULE 03: MISSION LOGS & STRATEGY */}
        <section className="space-y-12">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 rounded-[2.5rem] glass-card flex items-center justify-center border-white/10 shadow-2xl">
                   <LayoutDashboard className="text-white opacity-90 w-8 h-8" />
                </div>
                <div>
                   <h2 className="text-4xl font-num font-black tracking-tighter">MISSION DIRECTIVES</h2>
                   <p className="text-[11px] font-black opacity-20 tracking-[0.7em] uppercase mt-2">Strategic Deployment Protocol</p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-4 text-[10px] font-black opacity-20 uppercase tracking-widest">
                 <Shield size={16} /> Data End-to-End Encrypted
              </div>
           </div>
           <TimeManagement onBack={() => window.scrollTo({top: 0, behavior: 'smooth'})} />
        </section>

        {/* MODULE 04: THE STARSHIP PROTOCOL (SPACEX LAUNCH) */}
        <section className="pt-20 flex flex-col items-center justify-center gap-12 relative">
           <div className="absolute -top-20 opacity-[0.02] pointer-events-none"><Satellite size={400} /></div>
           <div className="text-center space-y-6 z-10">
              <span className="px-6 py-2 rounded-full border border-cyan-500/30 text-[10px] font-black tracking-[1em] text-cyan-400 uppercase ml-[1em] bg-cyan-500/5">End Mission Sequence</span>
              <h2 className="text-7xl font-num font-black tracking-tighter text-glow">THE STARSHIP PROTOCOL</h2>
              <p className="text-sm opacity-40 max-w-xl mx-auto leading-relaxed font-medium uppercase tracking-[0.1em]">
                 Upon successful completion of daily tactical goals, initiate the orbital insertion sequence. Reach escape velocity.
              </p>
           </div>
           
           <div className="relative h-[900px] w-full flex items-center justify-center">
              <RocketLaunch setShake={setIsShaking} />
           </div>
        </section>

      </main>

      {/* 4. TACTICAL FOOTER */}
      <footer className="w-full bg-black/60 backdrop-blur-3xl border-t border-white/10 p-16 z-50">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 items-center">
            <div className="flex items-center gap-8">
               <div className="w-14 h-14 rounded-2xl mission-ui flex items-center justify-center">
                  <Cpu size={28} className="text-white/40" />
               </div>
               <div>
                  <span className="text-[9px] font-black opacity-30 uppercase tracking-[0.5em] block mb-1">Compute Core</span>
                  <div className="flex gap-1.5">
                    {[1,2,3,4,5,6,7,8].map(i => <div key={i} className={`w-3 h-1 ${i < 6 ? 'bg-cyan-500 shadow-[0_0_10px_cyan]' : 'bg-white/10'}`} />)}
                  </div>
               </div>
            </div>

            <div className="flex flex-col items-center gap-3">
               <span className="text-[10px] font-black uppercase tracking-[1em] opacity-20">Prime Time v4.5.0-LTS</span>
               <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-cyan-500/60 font-mono text-[9px]"><Flash size={12} /> SYNCED</div>
                  <div className="flex items-center gap-2 text-emerald-500/60 font-mono text-[9px]"><Map size={12} /> ORBITAL</div>
               </div>
            </div>

            <div className="flex justify-end items-center gap-10">
               <div className="text-right">
                  <span className="text-[9px] font-black opacity-20 uppercase tracking-[0.3em] block mb-1">Session Integrity</span>
                  <span className="font-mono text-[10px] text-emerald-400">99.982% OPTIMAL</span>
               </div>
               <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_15px_cyan] animate-pulse" />
            </div>
         </div>
         <div className="mt-16 pt-8 border-t border-white/5 flex justify-between text-[8px] font-black opacity-10 uppercase tracking-[0.6em]">
            <span>System Architecture: Studio Prime</span>
            <span>Launch Pad 39A Deployment</span>
         </div>
      </footer>

      {isSettingsOpen && <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} appSettings={appSettings} setAppSettings={setAppSettings} />}
    </div>
  );
};

export default App;
