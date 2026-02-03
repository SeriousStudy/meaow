
import React, { useState } from 'react';
import { Palette, ChevronDown } from 'lucide-react';
import { ThemeType } from '../types';

interface ThemeSelectorProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

const themes = [
  { id: ThemeType.OBSIDIAN, name: 'Obsidian Void', color: 'bg-zinc-900' },
  { id: ThemeType.ANDROMEDA, name: 'Andromeda', color: 'bg-purple-900' },
  { id: ThemeType.SOLAR_FLARE, name: 'Solar Flare', color: 'bg-orange-900' },
  { id: ThemeType.NEPTUNE, name: 'Neptune Ice', color: 'bg-blue-900' },
  { id: ThemeType.MARS, name: 'Martian Dust', color: 'bg-rose-900' },
  { id: ThemeType.JUPITER, name: 'Gas Giant', color: 'bg-amber-900' },
  { id: ThemeType.ETHEREAL, name: 'Ethereal Blue', color: 'bg-cyan-900' },
  { id: ThemeType.CORE, name: 'Emerald Core', color: 'bg-emerald-900' },
  { id: ThemeType.VOID, name: 'Singularity', color: 'bg-black' },
];

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentTheme, onThemeChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-3 px-5 py-2.5 rounded-2xl glass hover:bg-white/10 transition-all text-xs font-bold active:scale-95 border-white/10">
        <Palette size={16} className="opacity-60" />
        <span className="hidden sm:inline">Celestial Skins</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-[60]" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-3 w-64 glass-card rounded-[2.5rem] shadow-2xl overflow-hidden z-[70] animate-in fade-in zoom-in-95 duration-300">
            <div className="p-3 grid grid-cols-1 gap-1 max-h-[400px] overflow-y-auto">
              {themes.map((theme) => (
                <button key={theme.id} onClick={() => { onThemeChange(theme.id); setIsOpen(false); }} className={`w-full flex items-center justify-between gap-3 px-4 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${currentTheme === theme.id ? 'bg-white/10 text-white' : 'opacity-40 hover:opacity-100 hover:bg-white/5'}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${theme.color} ring-2 ring-white/10`} />
                    {theme.name}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ThemeSelector;
