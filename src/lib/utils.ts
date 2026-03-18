//m -> s
export const minToSec = (min: number): number => {
  return min * 60;
};
//s -> m:s
export const formatTime = (sec: number): string => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};