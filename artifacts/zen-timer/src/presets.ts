export type ActionType = 'inhale' | 'hold' | 'exhale' | 'rapid' | 'recovery';
export type PresetType = 'countdown' | 'breathing' | 'wim-hof' | 'interval';

export interface Phase {
  name: string;
  duration: number; // 0 means unbounded count-up
  action: ActionType;
}

export interface Preset {
  id: string;
  name: string;
  description: string;
  type: PresetType;
  phases?: Phase[];
  defaultDuration?: number; // minutes
  defaultInterval?: number; // minutes
}

export const PRESETS: Preset[] = [
  {
    id: 'countdown',
    name: 'Timer',
    description: 'Simple meditation timer with ending bell.',
    type: 'countdown',
    defaultDuration: 10,
  },
  {
    id: 'box',
    name: 'Box Breathing',
    description: '4-4-4-4 to calm the nervous system.',
    type: 'breathing',
    phases: [
      { name: 'Inhale', duration: 4, action: 'inhale' },
      { name: 'Hold', duration: 4, action: 'hold' },
      { name: 'Exhale', duration: 4, action: 'exhale' },
      { name: 'Hold', duration: 4, action: 'hold' }
    ]
  },
  {
    id: '478',
    name: '4-7-8 Relax',
    description: "Dr. Weil's technique for sleep and anxiety.",
    type: 'breathing',
    phases: [
      { name: 'Inhale', duration: 4, action: 'inhale' },
      { name: 'Hold', duration: 7, action: 'hold' },
      { name: 'Exhale', duration: 8, action: 'exhale' }
    ]
  },
  {
    id: 'coherent',
    name: 'Coherent',
    description: '5 breaths per min for flow state.',
    type: 'breathing',
    phases: [
      { name: 'Inhale', duration: 6, action: 'inhale' },
      { name: 'Exhale', duration: 6, action: 'exhale' }
    ]
  },
  {
    id: 'wim-hof',
    name: 'Wim Hof',
    description: 'Energizing rapid breaths & breath holds.',
    type: 'wim-hof',
    phases: [
      { name: 'Rapid Breaths', duration: 60, action: 'rapid' },
      { name: 'Hold', duration: 0, action: 'hold' },
      { name: 'Recovery', duration: 15, action: 'recovery' }
    ]
  },
  {
    id: 'interval',
    name: 'Interval Bell',
    description: 'Meditation with periodic gentle bells.',
    type: 'interval',
    defaultDuration: 20,
    defaultInterval: 5
  }
];

export function formatTime(seconds: number): string {
  const isNegative = seconds < 0;
  const absSecs = Math.abs(seconds);
  const m = Math.floor(absSecs / 60);
  const s = Math.floor(absSecs % 60);
  const str = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  return isNegative ? `-${str}` : str;
}
