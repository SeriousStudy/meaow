
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, SkipForward, Settings2, Check, Target } from 'lucide-react';
import { AppSettings } from '../types';
import { soundEngine, AlarmSound } from '../services/SoundEngine';

enum PomodoroStage {
  WORK = 'Tactical Focus',
  SHORT_BREAK = 'Short Repose',
  LONG_BREAK = 'Strategic Reset'
}

interface PomodoroProps {
  settings: AppSettings;
}

const Pomodoro: React.FC<PomodoroProps> = ({ settings }) => {
  const [stage, setStage] = useState<PomodoroStage>(PomodoroStage.WORK);
  const [workMinutes, setWorkMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [isAdjusting, setIsAdjusting] = useState(false);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleNextStage = useCallback(() => {
    setIsActive(false);
    if (settings.soundEnabled) soundEngine.play(settings.selectedAlarm as AlarmSound);
    
    if (stage === PomodoroStage.WORK) {
      const nextCount = sessionsCompleted + 1;
      setSessionsCompleted(nextCount);
      if (nextCount % 4 === 0) {
        setStage(PomodoroStage.LONG_BREAK);
        setTimeLeft(15 * 60);
      } else {
        setStage(PomodoroStage.SHORT_BREAK);
        setTimeLeft(breakMinutes * 60);
      }
      if (settings.autoStartBreaks) setTimeout(() => setIsActive(true), 200);
    } else {
      setStage(PomodoroStage.WORK);
      setTimeLeft(workMinutes * 60);
    }
  }, [stage, sessionsCompleted, workMinutes, breakMinutes, settings]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      handleNextStage();
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isActive, timeLeft, handleNextStage]);

  const toggleTimer = () => {
    setIsActive(!isActive);
    if (!isActive) soundEngine.play(settings.selectedAlarm as AlarmSound).catch(() => {});
  };
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(stage === PomodoroStage.WORK ? workMinutes * 60 : (stage === PomodoroStage.LONG_BREAK ? 15*60 : breakMinutes * 60));
  };

  const formatTime = (t: number) => {
    const m = Math.floor(t / 60).toString().padStart(2, '0');
    const s = (t % 60).toString().padStart(2, '0');
    return { m, s };
  };

  const t = formatTime(timeLeft);

  return (
    <div className="flex flex-col items-center gap-20">
      <div className="flex flex-col items-center gap-12">
        <div className="px-8 py-2.5 rounded-full bg-white/5 border border-white/10 flex items-center gap-4">
          <Target size={14} className="opacity-40" />
          <span className="text-[11px] font-bold uppercase tracking-[0.6em] opacity-60 font-num">{stage}</span>
        </div>
        
        <div className="flex items-center gap-6 md:gap-12 font-num text-[12rem] md:text-[20rem] font-bold leading-none tracking-tight text-white select-none">
          <div className="flex gap-2">
            <span>{t.m[0]}</span><span>{t.m[1]}</span>
          </div>
          <span className="opacity-10 scale-50">:</span>
          <div className="flex gap-2">
            <span>{t.s[0]}</span><span>{t.s[1]}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-16">
        <button onClick={resetTimer} className="w-20 h-20 rounded-3xl glass hover:bg-white/10 flex items-center justify-center transition-all opacity-40 hover:opacity-100 border-white/5 group">
          <RotateCcw size={24} className="group-hover:rotate-[-90deg] transition-all duration-700" />
        </button>
        <button onClick={toggleTimer} className="w-36 h-36 rounded-[2.5rem] bg-white text-black flex items-center justify-center hover:scale-110 transition-all shadow-2xl active:scale-95">
          {isActive ? <Pause size={56} fill="currentColor" /> : <Play size={56} fill="currentColor" className="ml-2" />}
        </button>
        <button onClick={handleNextStage} className="w-20 h-20 rounded-3xl glass hover:bg-white/10 flex items-center justify-center transition-all opacity-40 hover:opacity-100 border-white/5 group">
          <SkipForward size={24} className="group-hover:translate-x-1 transition-all" />
        </button>
      </div>

      <div className="flex flex-col items-center gap-8">
        {isAdjusting ? (
          <div className="glass-panel p-10 rounded-[3rem] flex flex-col gap-8 animate-in zoom-in-95 duration-500 ring-1 ring-white/10">
            <div className="flex gap-12">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Focus Session</label>
                <input type="number" value={workMinutes} onChange={(e) => setWorkMinutes(Number(e.target.value))} className="bg-white/5 w-24 text-center py-6 rounded-2xl font-num font-bold border border-white/10 text-2xl focus:ring-1 ring-white/40 outline-none" />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Break Repose</label>
                <input type="number" value={breakMinutes} onChange={(e) => setBreakMinutes(Number(e.target.value))} className="bg-white/5 w-24 text-center py-6 rounded-2xl font-num font-bold border border-white/10 text-2xl focus:ring-1 ring-white/40 outline-none" />
              </div>
            </div>
            <button onClick={() => { setIsAdjusting(false); resetTimer(); }} className="flex items-center justify-center gap-4 bg-white/10 py-5 rounded-3xl text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-white/20 transition-all border border-white/10"><Check size={18} /> Apply Mission Profile</button>
          </div>
        ) : (
          <button onClick={() => setIsAdjusting(true)} className="flex items-center gap-4 px-12 py-4 rounded-full glass hover:bg-white/10 transition-all text-[11px] font-bold uppercase tracking-[0.5em] opacity-40 hover:opacity-100 border-white/5">
            <Settings2 size={18} /> Edit Mission Parameters
          </button>
        )}
        <span className="text-[10px] font-bold tracking-[0.8em] uppercase opacity-20">Successful Cycles: {sessionsCompleted}</span>
      </div>
    </div>
  );
};

export default Pomodoro;
