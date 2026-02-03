
import React from 'react';
import { X, Bell, Zap, Volume2, Globe, Check } from 'lucide-react';
// Fixed: AlarmSound is exported from SoundEngine, not types
import { AppSettings } from '../types';
import { soundEngine, AlarmSound } from '../services/SoundEngine';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  appSettings: AppSettings;
  setAppSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, appSettings, setAppSettings }) => {
  if (!isOpen) return null;

  const alarmTypes: AlarmSound[] = ['Digital Echo', 'Harmonic Chime', 'Space Pulse', 'Mechanical Bell'];

  const toggleSound = () => {
    setAppSettings(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }));
    if (!appSettings.soundEnabled) soundEngine.play(appSettings.selectedAlarm as AlarmSound);
  };

  const toggleAutoStart = () => {
    setAppSettings(prev => ({ ...prev, autoStartBreaks: !prev.autoStartBreaks }));
  };

  const selectAlarm = (alarm: AlarmSound) => {
    setAppSettings(prev => ({ ...prev, selectedAlarm: alarm }));
    soundEngine.play(alarm);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative w-full max-w-lg glass-card border-white/5 rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-500">
        <div className="flex items-center justify-between p-8 border-b border-white/5">
          <h2 className="text-2xl font-serif">System Preferences</h2>
          <button onClick={onClose} className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors"><X size={20} /></button>
        </div>

        <div className="p-10 overflow-y-auto max-h-[60vh] space-y-10">
          <section className="space-y-8">
            <div className="flex items-center justify-between cursor-pointer group" onClick={toggleSound}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${appSettings.soundEnabled ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 opacity-40'}`}>
                  <Bell size={18} />
                </div>
                <div>
                  <p className="font-bold text-sm tracking-tight">Audio Synthesis</p>
                  <p className="text-[10px] opacity-30 uppercase tracking-widest">Master alarm toggle</p>
                </div>
              </div>
              <div className={`w-12 h-6 rounded-full transition-all flex items-center px-1 ${appSettings.soundEnabled ? 'bg-emerald-500' : 'bg-white/10'}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-lg transition-all ${appSettings.soundEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            </div>

            <div className="flex items-center justify-between cursor-pointer group" onClick={toggleAutoStart}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${appSettings.autoStartBreaks ? 'bg-blue-500/10 text-blue-400' : 'bg-white/5 opacity-40'}`}>
                  <Zap size={18} />
                </div>
                <div>
                  <p className="font-bold text-sm tracking-tight">Autonomous Cycles</p>
                  <p className="text-[10px] opacity-30 uppercase tracking-widest">Auto-start breaks</p>
                </div>
              </div>
              <div className={`w-12 h-6 rounded-full transition-all flex items-center px-1 ${appSettings.autoStartBreaks ? 'bg-blue-500' : 'bg-white/10'}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-lg transition-all ${appSettings.autoStartBreaks ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 opacity-20 mb-6">
                <Volume2 size={16} />
                <p className="text-[10px] font-black uppercase tracking-[0.4em]">Celestial Harmonics</p>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {alarmTypes.map((sound) => (
                  <button key={sound} onClick={() => selectAlarm(sound)} className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl border transition-all ${appSettings.selectedAlarm === sound ? 'bg-white/10 border-white/20' : 'border-transparent hover:bg-white/5'}`}>
                    <span className={`text-sm font-medium ${appSettings.selectedAlarm === sound ? 'text-white' : 'opacity-40'}`}>{sound}</span>
                    {appSettings.selectedAlarm === sound && <Check size={16} className="text-emerald-400" />}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="p-8 bg-white/5 flex justify-end">
          <button onClick={onClose} className="px-10 py-4 rounded-full bg-white text-black text-xs font-black uppercase tracking-widest hover:scale-105 transition-transform">Initialize Config</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
