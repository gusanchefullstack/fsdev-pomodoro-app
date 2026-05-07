export type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';
export type AccentColor = 'red' | 'cyan' | 'purple';
export type FontChoice = 'kumbh' | 'roboto' | 'space';

export interface TimerSettings {
  pomodoro: number;
  shortBreak: number;
  longBreak: number;
}

export interface AppSettings {
  times: TimerSettings;
  font: FontChoice;
  color: AccentColor;
}
