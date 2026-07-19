import { useState, useEffect, useRef, useCallback } from 'react';
import { playBell } from '../utils/audio';

export function useTimer(
  durationMin: number,
  intervalMin?: number,
  onComplete?: () => void
) {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(durationMin * 60);
  const totalSeconds = durationMin * 60;
  
  const endTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastIntervalRef = useRef<number>(durationMin * 60);

  const tick = useCallback(() => {
    if (!endTimeRef.current) return;
    const now = Date.now();
    const remaining = Math.max(0, (endTimeRef.current - now) / 1000);
    setTimeLeft(remaining);
    
    if (intervalMin) {
      const intervalSec = intervalMin * 60;
      const nextIntervalTarget = lastIntervalRef.current - intervalSec;
      if (remaining <= nextIntervalTarget && nextIntervalTarget > 0) {
        playBell();
        lastIntervalRef.current = nextIntervalTarget;
      }
    }
    
    if (remaining > 0) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      setIsRunning(false);
      playBell();
      if (onComplete) onComplete();
    }
  }, [intervalMin, onComplete]);

  const start = useCallback(() => {
    if (isRunning) return;
    if (timeLeft === totalSeconds) {
      playBell();
    }
    
    setIsRunning(true);
    endTimeRef.current = Date.now() + timeLeft * 1000;
    
    if (intervalMin) {
      lastIntervalRef.current = timeLeft;
    }
    
    rafRef.current = requestAnimationFrame(tick);
  }, [isRunning, timeLeft, totalSeconds, tick, intervalMin]);

  const pause = useCallback(() => {
    setIsRunning(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    endTimeRef.current = null;
  }, []);

  const reset = useCallback(() => {
    pause();
    setTimeLeft(durationMin * 60);
    lastIntervalRef.current = durationMin * 60;
  }, [pause, durationMin]);

  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(durationMin * 60);
      lastIntervalRef.current = durationMin * 60;
    }
  }, [durationMin, isRunning]);

  return { 
    isRunning, 
    timeLeft, 
    progress: timeLeft / totalSeconds, 
    start, 
    pause, 
    reset 
  };
}
