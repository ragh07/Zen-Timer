let audioCtx: AudioContext | null = null;

export const playBell = () => {
  if (typeof window === 'undefined') return;
  
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(432, audioCtx.currentTime);
  
  const osc2 = audioCtx.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(432 * 2.01, audioCtx.currentTime);
  
  const gainNode2 = audioCtx.createGain();
  
  osc.connect(gainNode);
  osc2.connect(gainNode2);
  gainNode.connect(audioCtx.destination);
  gainNode2.connect(audioCtx.destination);
  
  const now = audioCtx.currentTime;
  
  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(0.6, now + 0.1);
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + 4);
  
  gainNode2.gain.setValueAtTime(0, now);
  gainNode2.gain.linearRampToValueAtTime(0.1, now + 0.05);
  gainNode2.gain.exponentialRampToValueAtTime(0.001, now + 2);
  
  osc.start(now);
  osc.stop(now + 4);
  osc2.start(now);
  osc2.stop(now + 2);
};
