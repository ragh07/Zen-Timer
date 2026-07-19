import React from 'react';
import { Preset } from '../presets';

interface Props {
  preset: Preset;
  onClick: () => void;
}

export const PresetCard: React.FC<Props> = ({ preset, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="text-left w-full p-8 rounded-[2rem] bg-muted/40 border border-white/5 hover:bg-muted/60 hover:border-accent/30 transition-all duration-700 group relative overflow-hidden flex flex-col justify-between min-h-[180px] shadow-2xl shadow-black/50"
    >
      <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-700" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ boxShadow: 'inset 0 0 40px rgba(90, 200, 160, 0.1)' }} />
      
      <h3 className="text-2xl font-light text-foreground mb-4 group-hover:text-accent transition-colors duration-700 tracking-wider relative z-10">
        {preset.name}
      </h3>
      <p className="text-sm text-muted-foreground font-light leading-relaxed group-hover:text-foreground/80 transition-colors relative z-10">
        {preset.description}
      </p>
    </button>
  );
};
