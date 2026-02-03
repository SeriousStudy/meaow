
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer as LapIcon } from 'lucide-react';
import { Lap } from '../types';

const Stopwatch: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<Lap[]>([]);
  
  const startTimeRef = useRef<number>(0);
  const requestRef = useRef<number | null>(null);

  const update = (timestamp: number) => {
    if (isRunning) {
      const elapsed = Date.now() - startTimeRef.current;
      setTime(elapsed);
      requestRef.current = requestAnimationFrame(update);
    }
  };

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - time;
      requestRef.current = requestAnimationFrame(update);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isRunning]);

  const toggleStopwatch = () => setIsRunning(!isRunning);

  const resetStopwatch = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const addLap = () => {
    const currentLapTime = laps.length > 0 ? time - laps[0].time : time;
    const newLap: Lap = { id: Date.now(), time: time, lapTime: currentLapTime };
    setLaps([newLap, ...laps]);
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const hundredths = Math.floor((ms % 1000) / 10);
    return {
      main: `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`,
      small: hundredths.toString().padStart(2, '0')
    };
  };

  const timeObj = formatTime(time);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex flex-col items-center mb-20">
        <div className="flex items-baseline gap-2 font-num">
          <span className="text-[8rem] md:text-[12rem] font-medium tracking-tighter leading-none text-white">
            {timeObj.main}
          </span>
          <span className="text-4xl md:text-6xl font-light opacity-20">
            {timeObj.small}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-10 mb-20">
        <button onClick={resetStopwatch} className="w-16 h-16 rounded-full glass hover:bg-white/10 flex items-center justify-center transition-all">
          <RotateCcw size={20} className="opacity-60" />
        </button>

        <button 
          onClick={toggleStopwatch}
          className="w-28 h-28 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-all shadow-2xl active:scale-95"
        >
          {isRunning ? <Pause size={44} fill="currentColor" /> : <Play size={44} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          onClick={addLap}
          disabled={!isRunning}
          className="w-16 h-16 rounded-full glass hover:bg-white/10 flex items-center justify-center transition-all disabled:opacity-10"
        >
          <LapIcon size={20} className="opacity-60" />
        </button>
      </div>

      <div className="w-full max-w-xl h-60 overflow-y-auto rounded-[2.5rem] glass-card p-6 shadow-2xl">
        {laps.length === 0 ? (
          <div className="h-full flex flex-center items-center justify-center text-[10px] font-bold uppercase tracking-[0.5em] opacity-20">
            No active laps
          </div>
        ) : (
          <div className="space-y-4">
            {laps.map((lap, index) => {
              const { main, small } = formatTime(lap.time);
              const { main: lMain, small: lSmall } = formatTime(lap.lapTime);
              return (
                <div key={lap.id} className="flex justify-between items-center px-8 py-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-black opacity-30 tracking-[0.2em] uppercase">M{laps.length - index}</span>
                  <div className="flex gap-6 items-baseline font-num">
                    <span className="text-sm opacity-30">+{lMain}.{lSmall}</span>
                    <span className="text-2xl font-medium">{main}.{small}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Stopwatch;
