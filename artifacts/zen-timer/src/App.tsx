import React, { useState, useEffect } from 'react';
import { PRESETS, Preset, formatTime } from './presets';
import { PresetCard } from './components/PresetCard';
import { CircularTimer } from './components/CircularTimer';
import { BreathingOrb } from './components/BreathingOrb';
import { useTimer } from './hooks/useTimer';
import { useBreathing } from './hooks/useBreathing';
import { Play, Pause, Square } from 'lucide-react';

const Controls = ({ isRunning, onStart, onPause, onStop, extra }: any) => (
  <div className="absolute bottom-16 left-0 right-0 flex flex-col items-center justify-center gap-8 z-30">
    {extra}
    <div className="flex items-center gap-8">
      {isRunning ? (
        <button onClick={onPause} className="w-14 h-14 rounded-full flex items-center justify-center bg-muted/30 text-foreground hover:bg-muted/60 transition-colors border border-white/5">
          <Pause className="w-5 h-5" strokeWidth={1.5} />
        </button>
      ) : (
        <button onClick={onStart} className="w-16 h-16 rounded-full flex items-center justify-center bg-accent/10 text-accent hover:bg-accent/20 hover:scale-105 transition-all border border-accent/20">
          <Play className="w-6 h-6 ml-1" strokeWidth={1.5} />
        </button>
      )}
      <button onClick={onStop} className="w-14 h-14 rounded-full flex items-center justify-center bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-all border border-transparent hover:border-white/5">
        <Square className="w-5 h-5" strokeWidth={1.5} />
      </button>
    </div>
  </div>
);

const SessionContainer = ({ children, onBack }: any) => (
  <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 relative overflow-hidden bg-background">
    <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
    
    <button 
      onClick={onBack}
      className="absolute top-8 left-8 text-muted-foreground/60 hover:text-foreground transition-colors tracking-widest text-xs uppercase z-40 p-4 -ml-4"
    >
      ← back
    </button>
    
    {children}
  </div>
);

const TimerView = ({ preset, durationMin, setDurationMin, intervalMin, setIntervalMin, onBack }: any) => {
  const { isRunning, timeLeft, progress, start, pause, reset } = useTimer(
    durationMin,
    preset.type === 'interval' ? intervalMin : undefined
  );

  return (
    <SessionContainer onBack={() => { reset(); onBack(); }}>
      {!isRunning && timeLeft === durationMin * 60 && (
        <div className="absolute top-32 left-0 right-0 flex justify-center gap-12 opacity-60 hover:opacity-100 transition-opacity z-30">
          <div className="flex flex-col items-center gap-3">
            <label className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Duration</label>
            <select 
              value={durationMin} 
              onChange={e => setDurationMin(Number(e.target.value))}
              className="bg-transparent text-foreground border-b border-muted-foreground/30 pb-1 outline-none text-center appearance-none cursor-pointer tracking-wider font-light"
            >
              {[5, 10, 15, 20, 25, 30, 45, 60].map(m => (
                <option key={m} value={m} className="bg-background text-foreground">{m} min</option>
              ))}
            </select>
          </div>
          {preset.type === 'interval' && (
            <div className="flex flex-col items-center gap-3">
              <label className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Interval</label>
              <select 
                value={intervalMin} 
                onChange={e => setIntervalMin(Number(e.target.value))}
                className="bg-transparent text-foreground border-b border-muted-foreground/30 pb-1 outline-none text-center appearance-none cursor-pointer tracking-wider font-light"
              >
                {[1, 2, 5, 10].map(m => (
                  <option key={m} value={m} className="bg-background text-foreground">{m} min</option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      <CircularTimer progress={progress} size={340}>
        <div className="text-7xl font-mono tracking-tight font-extralight tabular-nums text-foreground">
          {formatTime(timeLeft)}
        </div>
        <div className="text-muted-foreground tracking-[0.3em] text-xs mt-6 uppercase opacity-70">
          {preset.name}
        </div>
      </CircularTimer>

      <Controls isRunning={isRunning} onStart={start} onPause={pause} onStop={() => { reset(); onBack(); }} />
    </SessionContainer>
  );
};

const BreathingView = ({ preset, onBack }: any) => {
  const { isRunning, currentPhase, timeLeft, progress, cycles, start, pause, reset, nextPhase } = useBreathing(preset.phases!);

  return (
    <SessionContainer onBack={() => { reset(); onBack(); }}>
      <CircularTimer progress={progress} size={340} showRing={currentPhase.duration > 0}>
        <BreathingOrb action={currentPhase.action} duration={currentPhase.duration} isActive={isRunning} />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="text-7xl font-mono tracking-tight font-extralight tabular-nums text-foreground h-[84px] flex items-center justify-center">
            {formatTime(timeLeft)}
          </div>
          
          <div className="h-10 mt-6 overflow-hidden flex items-center justify-center relative w-full">
             <div className="text-accent tracking-[0.3em] text-sm uppercase font-normal animate-in fade-in slide-in-from-bottom-2 duration-700" key={currentPhase.name}>
                {currentPhase.name}
             </div>
          </div>
          
          <div className="text-muted-foreground tracking-[0.2em] text-[10px] mt-6 uppercase opacity-50">
            {preset.type === 'wim-hof' ? `Round ${cycles}` : `Cycle ${cycles}`}
          </div>
        </div>
      </CircularTimer>

      <Controls 
        isRunning={isRunning} 
        onStart={start} 
        onPause={pause} 
        onStop={() => { reset(); onBack(); }} 
        extra={
          currentPhase.duration === 0 && isRunning ? (
            <button 
              onClick={nextPhase} 
              className="px-8 py-3 rounded-full border border-accent/30 text-accent hover:bg-accent/10 transition-colors tracking-[0.2em] text-xs uppercase mb-6"
            >
              Finish Hold
            </button>
          ) : null
        }
      />
    </SessionContainer>
  );
};

export default function App() {
  const [activePreset, setActivePreset] = useState<Preset | null>(null);
  const [durationMin, setDurationMin] = useState(10);
  const [intervalMin, setIntervalMin] = useState(5);

  useEffect(() => {
    const saved = localStorage.getItem('zenTimer_preset');
    if (saved) {
      const p = PRESETS.find(x => x.id === saved);
      if (p) {
        if (p.defaultDuration) setDurationMin(p.defaultDuration);
        if (p.defaultInterval) setIntervalMin(p.defaultInterval);
      }
    }
  }, []);

  const handleSelectPreset = (p: Preset) => {
    setActivePreset(p);
    if (p.defaultDuration) setDurationMin(p.defaultDuration);
    if (p.defaultInterval) setIntervalMin(p.defaultInterval);
    localStorage.setItem('zenTimer_preset', p.id);
  };

  if (!activePreset) {
    return (
      <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden bg-background">
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
        
        <header className="mb-20 text-center z-10 relative mt-8">
          <h1 className="text-[2.5rem] font-extralight tracking-[0.15em] text-foreground mb-4 flex items-center justify-center gap-4">
            zen timer <span className="text-3xl opacity-80" style={{ filter: 'grayscale(0.3) sepia(1) hue-rotate(100deg) brightness(1.2)' }}>🍃</span>
          </h1>
          <p className="text-muted-foreground font-light tracking-widest text-sm uppercase opacity-70">choose your sanctuary</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full z-10">
          {PRESETS.map((p) => (
            <PresetCard key={p.id} preset={p} onClick={() => handleSelectPreset(p)} />
          ))}
        </div>
      </div>
    );
  }

  if (activePreset.type === 'countdown' || activePreset.type === 'interval') {
    return <TimerView preset={activePreset} durationMin={durationMin} setDurationMin={setDurationMin} intervalMin={intervalMin} setIntervalMin={setIntervalMin} onBack={() => setActivePreset(null)} />;
  } else {
    return <BreathingView preset={activePreset} onBack={() => setActivePreset(null)} />;
  }
}
