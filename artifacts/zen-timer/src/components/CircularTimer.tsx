import React from 'react';

interface Props {
  progress: number;
  size?: number;
  strokeWidth?: number;
  children?: React.ReactNode;
  showRing?: boolean;
}

export const CircularTimer: React.FC<Props> = ({ progress, size = 320, strokeWidth = 1.5, children, showRing = true }) => {
  const center = size / 2;
  const radius = center - strokeWidth - 10;
  const circumference = 2 * Math.PI * radius;
  const safeProgress = Math.max(0, Math.min(1, progress || 0));
  const dashoffset = circumference - safeProgress * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {showRing && (
        <svg width={size} height={size} className="absolute inset-0 -rotate-90 pointer-events-none">
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="var(--color-muted)"
            strokeWidth={strokeWidth}
            className="opacity-40"
          />
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-[100ms] ease-linear"
            style={{
              filter: 'drop-shadow(0 0 10px rgba(90, 200, 160, 0.4))'
            }}
          />
        </svg>
      )}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
        {children}
      </div>
    </div>
  );
};
