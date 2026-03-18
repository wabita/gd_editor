import { create } from "zustand";

interface TimerState {
  totalSeconds: number;
  isRunning: boolean;
  setTotalSeconds: (seconds: number) => void;
  startTimer: () => void;
  stopTimer: () => void;
  decrement: () => void;
}

export const useTimerStore = create<TimerState>((set) => ({
  totalSeconds: 1800, 
  isRunning: false,
  setTotalSeconds: (seconds) => set({ totalSeconds: seconds }),
  startTimer: () => set({ isRunning: true }),
  stopTimer: () => set({ isRunning: false }),
  decrement: () => set((state) => ({ 
    totalSeconds: state.totalSeconds > 0 ? state.totalSeconds - 1 : 0 
  })),
}));