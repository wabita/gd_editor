//状態管理用のZustandストア
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Section {
  id: string;
  title: string;
  goalMins: number;
  elapsed: number;
  content: string;
  isRunning: boolean;
}

interface GDStore {
  // 状態
  agendaTitle: string;
  agendaContent: string;
  sections: Section[];
  totalSeconds: number;
  isGlobalRunning: boolean;

  // 命令
  setAgenda: (title: string, content: string) => void;
  addSection: () => void;
  updateSection: (id: string, data: Partial<Section>) => void;
  removeSection: (id: string) => void;
  toggleGlobalTimer: () => void;
  setTotalSeconds: (seconds: number) => void;
  resetAll: () => void;
  tick: () => void;
}

export const useStore = create<GDStore>()(
  persist(
    (set) => ({
      // 初期値
      agendaTitle: "議題",
      agendaContent: "",
      sections: [],
      totalSeconds: 1800, 
      isGlobalRunning: false,

      setAgenda: (title, content) => set({ agendaTitle: title, agendaContent: content }),

      addSection: () => set((state) => ({
        sections: [...state.sections, { 
          id: crypto.randomUUID(), 
          title: `セクション ${state.sections.length + 1}`, 
          goalMins: 5, 
          elapsed: 0, 
          content: "", 
          isRunning: false 
        }]
      })),

      updateSection: (id, data) => set((state) => ({
        sections: state.sections.map(s => s.id === id ? { ...s, ...data } : s)
      })),

      removeSection: (id) => set((state) => ({
        sections: state.sections.filter(s => s.id !== id)
      })),

      toggleGlobalTimer: () => set((state) => ({ isGlobalRunning: !state.isGlobalRunning })),

      setTotalSeconds: (seconds) => set({ totalSeconds: Math.max(0, seconds) }),

      resetAll: () => {
          set({ 
            agendaTitle: "議題", 
            agendaContent: "", 
            sections: [], 
            totalSeconds: 1800, 
            isGlobalRunning: false 
          });
      },

      // 1秒ごとに実行される処理
      tick: () => set((state) => {
        const nextTotal = state.isGlobalRunning ? Math.max(0, state.totalSeconds - 1) : state.totalSeconds;
        const nextSections = state.sections.map(s => {
          if (s.isRunning) {
            return { ...s, elapsed: s.elapsed + 1 };
          }
          return s;
        });
        return { totalSeconds: nextTotal, sections: nextSections };
      })
    }),
    { name: 'gd-editor-v2-storage' } // 保存用のラベル
  )
);
