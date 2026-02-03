
export enum ToolType {
  POMODORO = 'pomodoro',
  STOPWATCH = 'stopwatch',
  TIMER = 'timer'
}

export enum ViewType {
  TOOLS = 'tools',
  MANAGEMENT = 'management'
}

export enum ThemeType {
  OBSIDIAN = 'obsidian',
  ANDROMEDA = 'andromeda',
  SOLAR_FLARE = 'solar-flare',
  NEPTUNE = 'neptune',
  MARS = 'mars',
  JUPITER = 'jupiter',
  STARDUST = 'stardust',
  VOID = 'void',
  ETHEREAL = 'ethereal',
  CORE = 'core'
}

export interface AppSettings {
  soundEnabled: boolean;
  autoStartBreaks: boolean;
  selectedAlarm: string;
}

export interface PomodoroSettings {
  workTime: number;
  shortBreak: number;
  longBreak: number;
}

export interface Lap {
  id: number;
  time: number;
  lapTime: number;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface ScheduleItem {
  id: string;
  time: string;
  task: string;
}
