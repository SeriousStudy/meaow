
import React, { useState } from 'react';
import { ArrowLeft, Plus, Check, Trash2, Calendar, ListTodo, Trophy, Sparkles, Terminal, Activity } from 'lucide-react';
import { TodoItem, ScheduleItem } from '../types';

interface TimeManagementProps {
  onBack: () => void;
}

const TimeManagement: React.FC<TimeManagementProps> = ({ onBack }) => {
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: '1', text: 'Optimize Propulsion Logic', completed: false },
    { id: '2', text: 'Neural Interface Calibration', completed: true },
    { id: '3', text: 'Deep Space Comm Link Test', completed: false },
  ]);
  const [newTodo, setNewTodo] = useState('');
  const [schedule, setSchedule] = useState<ScheduleItem[]>([
    { id: '1', time: '08:00', task: 'Pre-flight Diagnostics' },
    { id: '2', time: '10:30', task: 'Core Architecture Build' },
    { id: '3', time: '14:00', task: 'Stellar Computation' },
    { id: '4', time: '19:00', task: 'System Shutdown' },
  ]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setTodos([{ id: Date.now().toString(), text: newTodo, completed: false }, ...todos]);
    setNewTodo('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="w-full flex flex-col gap-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* PRIMARY COMMAND LOG (TASKS) */}
        <section className="glass-card p-14 rounded-[3.5rem] space-y-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl mission-ui flex items-center justify-center text-cyan-400">
                <Terminal size={24} />
              </div>
              <div>
                 <h3 className="text-2xl font-num font-bold">FOCUS PROTOCOL</h3>
                 <p className="text-[10px] font-black opacity-20 tracking-widest uppercase">Kernel Task Priority</p>
              </div>
            </div>
            <div className="text-right">
               <span className="text-3xl font-num font-bold opacity-80">{todos.filter(t => !t.completed).length}</span>
               <p className="text-[8px] font-black opacity-20 uppercase tracking-widest">Pending</p>
            </div>
          </div>

          <form onSubmit={addTodo} className="relative group">
            <input 
              type="text" 
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Inject new mission directive..."
              className="w-full bg-white/5 border border-white/5 rounded-[2rem] px-10 py-7 focus:outline-none focus:ring-2 ring-cyan-500/40 transition-all placeholder:opacity-20 text-xl font-num"
            />
            <button type="submit" className="absolute right-4 top-4 bottom-4 w-16 rounded-[1.5rem] bg-white text-black hover:scale-105 active:scale-95 transition-all flex items-center justify-center shadow-2xl">
              <Plus size={28} />
            </button>
          </form>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-4">
            {todos.map(todo => (
              <div 
                key={todo.id} 
                className={`group flex items-center justify-between p-8 rounded-[2.5rem] mission-ui transition-all ${todo.completed ? 'opacity-20' : 'hover:bg-white/[0.03]'}`}
              >
                <div className="flex items-center gap-8">
                  <button 
                    onClick={() => toggleTodo(todo.id)}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-700 ${todo.completed ? 'bg-cyan-500 border-cyan-500 scale-110' : 'border-white/10 hover:border-white/30'}`}
                  >
                    {todo.completed && <Check size={20} className="text-black font-black" />}
                  </button>
                  <span className={`text-xl font-num font-medium tracking-tight ${todo.completed ? 'line-through' : ''}`}>
                    {todo.text}
                  </span>
                </div>
                <button onClick={() => deleteTodo(todo.id)} className="p-4 text-rose-500 opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-500/10 rounded-2xl">
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* TIMELINE ARCHITECTURE (SCHEDULE) */}
        <section className="glass-card p-14 rounded-[3.5rem] space-y-12 flex flex-col">
           <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl mission-ui flex items-center justify-center text-amber-400">
                <Activity size={24} />
              </div>
              <div>
                 <h3 className="text-2xl font-num font-bold">TACTICAL TIMELINE</h3>
                 <p className="text-[10px] font-black opacity-20 tracking-widest uppercase">Chronological Sequence</p>
              </div>
           </div>

           <div className="flex-1 space-y-8">
              {schedule.map((item, idx) => (
                <div key={item.id} className="flex gap-10 group">
                   <div className="flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full border-2 border-white/20 group-hover:border-cyan-400 transition-colors" />
                      {idx !== schedule.length - 1 && <div className="w-px h-20 bg-white/5 group-hover:bg-white/10 transition-colors" />}
                   </div>
                   <div className="flex flex-col gap-2 -mt-1">
                      <span className="font-mono text-[11px] text-cyan-500 opacity-60 tracking-widest">{item.time}</span>
                      <div className="px-10 py-6 rounded-[2rem] mission-ui bg-white/[0.02] border-white/5 min-w-[300px] group-hover:scale-105 transition-all">
                        <span className="text-xl font-num font-bold text-white/80">{item.task}</span>
                      </div>
                   </div>
                </div>
              ))}
           </div>

           <div className="mt-12 p-10 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-[2.5rem] border border-cyan-500/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10 opacity-[0.05] group-hover:rotate-12 transition-all">
                 <Sparkles size={80} className="text-cyan-400" />
              </div>
              <p className="text-lg font-num leading-relaxed text-white/40 italic relative z-10">
                "Precision is not just a habit, it is the fundamental frequency of the interstellar mind."
              </p>
           </div>
        </section>
      </div>
    </div>
  );
};

export default TimeManagement;
