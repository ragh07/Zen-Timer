import { useState, useRef, useCallback, useEffect } from 'react';
import { Phase } from '../presets';
import { playBell } from '../utils/audio';

export function useBreathing(phases: Phase[]) {
  const [isRunning, setIsRunning] = useState(false);
  
  const phaseIndexRef = useRef(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  
  const cyclesRef = useRef(1);
  const [cycles, setCycles] = useState(1);
  
  const [timeLeft, setTimeLeft] = useState(phases[0]?.duration || 0);
  
  const endTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  
  useEffect(() => {
    phaseIndexRef.current = 0;
    setPhaseIndex(0);
    cyclesRef.current = 1;
    setCycles(1);
    setTimeLeft(phases[0]?.duration || 0);
    setIsRunning(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    endTimeRef.current = null;
  }, [phases]);

  const advancePhase = useCallback(() => {
    let nextIndex = phaseIndexRef.current + 1;
    let nextCycles = cyclesRef.current;
    if (nextIndex >= phases.length) {
      nextIndex = 0;
      nextCycles += 1;
    }
    
    phaseIndexRef.current = nextIndex;
    setPhaseIndex(nextIndex);
    
    cyclesRef.current = nextCycles;
    setCycles(nextCycles);
    
    const nextDuration = phases[nextIndex].duration;
    
    if (endTimeRef.current !== null) { 
      if (nextDuration === 0) {
        endTimeRef.current = Date.now();
      } else {
        endTimeRef.current = Date.now() + nextDuration * 1000;
      }
    } else {
      setTimeLeft(nextDuration);
    }
  }, [phases]);

  const tick = useCallback(() => {
    if (!endTimeRef.current) return;
    const now = Date.now();
    
    const p = phases[phaseIndexRef.current];
    if (!p) return;
    
    if (p.duration === 0) {
      const elapsed = (now - endTimeRef.current) / 1000;
      setTimeLeft(elapsed);
      rafRef.current = requestAnimationFrame(tick);
    } else {
      const remaining = (endTimeRef.current - now) / 1000;
      if (remaining <= 0) {
        advancePhase();
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setTimeLeft(remaining);
        rafRef.current = requestAnimationFrame(tick);
      }
    }
  }, [phases, advancePhase]);
  
  const start = useCallback(() => {
    if (isRunning) return;
    
    if (cyclesRef.current === 1 && phaseIndexRef.current === 0 && timeLeft === phases[0]?.duration) {
      playBell();
    }
    
    setIsRunning(true);
    
    const p = phases[phaseIndexRef.current];
    if (p.duration === 0) {
      endTimeRef.current = Date.now() - timeLeft * 1000;
    } else {
      endTimeRef.current = Date.now() + timeLeft * 1000;
    }
    
    rafRef.current = requestAnimationFrame(tick);
  }, [isRunning, timeLeft, tick, phases]);

  const pause = useCallback(() => {
    setIsRunning(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    endTimeRef.current = null;
  }, []);

  const reset = useCallback(() => {
    pause();
    phaseIndexRef.current = 0;
    setPhaseIndex(0);
    cyclesRef.current = 1;
    setCycles(1);
    setTimeLeft(phases[0]?.duration || 0);
  }, [pause, phases]);

  const currentPhase = phases[phaseIndex] || phases[0];

  return { 
    isRunning, 
    currentPhase, 
    timeLeft, 
    progress: currentPhase?.duration > 0 ? timeLeft / currentPhase.duration : 1, 
    cycles,
    start, 
    pause, 
    reset,
    nextPhase: advancePhase
  };
}
