//セクション一つのコンポ
"use client";

import Editor from "./Editor";
import { useStore } from "@/store/useStore";

export default function SecItem({ id }: { id: string }) {
  const section = useStore((state) => state.sections.find((s) => s.id === id));
  const updateSection = useStore((state) => state.updateSection);
  const removeSection = useStore((state) => state.removeSection);

  if (!section) return null;

  //背景の進捗率を計算 (5分=300秒。60秒経過なら 20%)
  const totalGoalSeconds = section.goalMins * 60;
  const progress = Math.min(100, (section.elapsed / totalGoalSeconds) * 100);

  return (
    <div className="relative border-2 border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm group transition-all">
      
      {/*横から増える背景 */}
      <div 
        className="absolute inset-0 bg-blue-50 transition-all duration-1000 ease-linear pointer-events-none"
        style={{ width: `${progress}%` }}
      />

      <div className="relative p-5 z-10">
        <div className="flex items-center gap-4 mb-4">
          <input 
            name="section-title"
            value={section.title}
            onChange={(e) => updateSection(id, { title: e.target.value })}
            placeholder="セクション名"
            className="flex-1 font-bold text-xl bg-transparent border-b-2 border-transparent hover:border-gray-200 focus:border-blue-400 outline-none transition-all"
          />
          
          {/* 個別タイマー設定 (↑↓ボタン) */}
          <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-xl border border-gray-200">
            <input 
              name="goal-minutes"
              type="number"
              min="1"
              value={section.goalMins}
              onChange={(e) => updateSection(id, { goalMins: Number(e.target.value) })}
              className="w-10 bg-transparent font-mono text-center font-bold outline-none"
            />
            <span className="text-xs font-bold text-gray-500">分</span>
          </div>

          {/* 個別タイマー再生停止ボタン */}
          <button 
            onClick={() => updateSection(id, { isRunning: !section.isRunning })}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              section.isRunning 
                ? 'bg-red-500 text-white shadow-lg shadow-red-200' 
                : 'bg-green-500 text-white shadow-lg shadow-green-200 hover:scale-110'
            }`}
          >
            {section.isRunning ? (
              <span className="text-sm font-bold">■</span> // 停止
            ) : (
              <span className="text-lg ml-0.5">▶</span> // 開始
            )}
          </button>

          {/* 削除ボタン*/}
          <button 
            onClick={() => removeSection(id)}
            className="text-gray-300 hover:text-red-500 transition-colors"
            title="セクションを削除"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/>
            </svg>
          </button>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded border border-white/50 shadow-inner">
          <Editor 
            content={section.content} 
            onChange={(html) => updateSection(id, { content: html })}
            placeholder="ここに議論の内容をメモしてください..."
          />
        </div>
      </div>
    </div>
  );
}