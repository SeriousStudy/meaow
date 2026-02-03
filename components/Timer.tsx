
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, ChevronUp, ChevronDown } from 'lucide-react';
// Added AppSettings and SoundEngine imports to handle settings and audio feedback
import { AppSettings } from '../types';
import { soundEngine, AlarmSound } from '../services/SoundEngine';

interface TimerProps {
  settings: AppSettings;
}

const Timer: React.FC<TimerProps> = ({ settings }) => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isSetting, setIsSetting] = useState(true);
  
  // Use ReturnType<typeof setInterval> instead of NodeJS.Timeout for browser compatibility
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      // Play sound notification if enabled in settings
      if (settings.soundEnabled) {
        soundEngine.play(settings.selectedAlarm as AlarmSound);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, settings]);

  const startTimer = () => {
    const total = hours * 3600 + minutes * 60 + seconds;
    if (total > 0) {
      setTotalSeconds(total);
      setTimeLeft(total);
      setIsActive(true);
      setIsSetting(false);
    }
  };

  const togglePause = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(0);
    setIsSetting(true);
  };

  const formatTimeParts = (totalSecs: number) => {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return { h, m, s };
  };

  const displayTime = formatTimeParts(timeLeft);

  const CounterInput = ({ label, value, setter, max }: { label: string, value: number, setter: (v: number) => void, max: number }) => (
    <div className="flex flex-col items-center">
      <button onClick={() => setter(Math.min(max, value + 1))} className="p-2 opacity-30 hover:opacity-100 transition-opacity"><ChevronUp size={24} /></button>
      <div className="flex flex-col items-center">
        <span className="text-5xl md:text-6xl font-black mono">{value.toString().padStart(2, '0')}</span>
        <span className="text-[10px] font-bold uppercase tracking-widest opacity-30 mt-1">{label}</span>
      </div>
      <button onClick={() => setter(Math.max(0, value - 1))} className="p-2 opacity-30 hover:opacity-100 transition-opacity"><ChevronDown size={24} /></button>
    </div>
  );

  return (
    <div className="flex flex-col items-center">
      {isSetting ? (
        <div className="flex flex-col items-center">
          <div className="flex gap-4 md:gap-8 items-center mb-12">
            <CounterInput label="Hours" value={hours} setter={setHours} max={99} />
            <span className="text-4xl opacity-20 font-black mb-4">:</span>
            <CounterInput label="Minutes" value={minutes} setter={setMinutes} max={59} />
            <span className="text-4xl opacity-20 font-black mb-4">:</span>
            <CounterInput label="Seconds" value={seconds} setter={setSeconds} max={59} />
          </div>
          <button 
            onClick={startTimer}
            className="px-12 py-4 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform shadow-xl"
          >
            Start Countdown
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center mb-12">
            <svg className="absolute w-full h-full -rotate-90">
              <circle cx="50%" cy="50%" r="48%" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-10" />
              <circle 
                cx="50%" cy="50%" r="48%" fill="none" stroke="currentColor" strokeWidth="4"
                strokeDasharray="300%"
                strokeDashoffset={`${300 - (timeLeft / totalSeconds * 300)}%`}
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            <div className="flex items-center mono">
               <span className="text-7xl md:text-8xl font-black">
                {displayTime.h > 0 && `${displayTime.h.toString().padStart(2, '0')}:`}
                {displayTime.m.toString().padStart(2, '0')}:
                {displayTime.s.toString().padStart(2, '0')}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={resetTimer}
              className="p-4 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
            >
              <RotateCcw size={20} />
            </button>
            <button 
              onClick={togglePause}
              className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform active:scale-95 shadow-xl"
            >
              {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
            </button>
            <div className="w-14" /> {/* Spacer */}
          </div>
        </div>
      )}
    </div>
  );
};

export default Timer;
