import React, { useEffect, useState } from 'react';
import { ActionType } from '../presets';

interface Props {
  action: ActionType;
  duration: number; // in seconds
  isActive: boolean;
}

export const BreathingOrb: React.FC<Props> = ({ action, duration, isActive }) => {
  const [scale, setScale] = useState(0.2);

  useEffect(() => {
    if (!isActive) {
      setScale(0.2);
      return;
    }
    
    const raf = requestAnimationFrame(() => {
      if (action === 'inhale' || action === 'recovery') {
        setScale(1);
      } else if (action === 'exhale') {
        setScale(0.2);
      }
    });

    return () => cancelAnimationFrame(raf);
  }, [action, isActive]);

  const isRapid = action === 'rapid' && isActive;
  
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div 
        className={`bg-accent rounded-full opacity-15 mix-blend-screen ${isRapid ? 'animate-rapid' : ''}`}
        style={{
          width: '85%',
          height: '85%',
          transform: isRapid ? undefined : `scale(${scale})`,
          transitionProperty: isRapid ? 'none' : 'transform',
          transitionDuration: isRapid ? '0s' : `${isActive ? duration : 0.5}s`,
          transitionTimingFunction: 'ease-in-out',
          boxShadow: '0 0 80px 30px var(--color-accent)',
          filter: 'blur(25px)',
        }}
      />
    </div>
  );
};
