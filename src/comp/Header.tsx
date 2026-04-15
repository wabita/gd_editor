//上部ヘッダー部分
"use client";

import { useStore } from "@/store/useStore";
import { useCallback, useState, memo } from "react";

//なんでconfilmにしないの？->confilmは全体の動きがstopするためタイマーと相性が悪い->memoを用いることで解決！
const ResetButton = memo(() => {
  const resetAll = useStore((state) => state.resetAll);
  const [showConfirm, setShowConfirm] = useState(false);

  const openConfirm = useCallback(() => {
    setShowConfirm(true);
  }, []);

  const confirmReset = useCallback(() => {
    resetAll();
    setShowConfirm(false);
  }, [resetAll]);

  const cancelReset = useCallback(() => {
    setShowConfirm(false);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={openConfirm}
        className="relative z-[60] flex items-center justify-center w-9 h-9 bg-white/50 hover:bg-red-50 text-gray-500 hover:text-red-600 border border-gray-300 hover:border-red-200 rounded-lg transition-all shadow-sm active:scale-95"
        title="すべてリセット"
      >
        <i className="bi bi-trash3-fill"></i>
      </button>

      {showConfirm && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 px-4 py-6 min-h-screen">
          <div className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/10">
            <p className="text-sm text-gray-800">
              タイマーとすべてのメモをリセットして、最初の状態に戻しますか？
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={cancelReset}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-600 transition hover:bg-gray-50"
              >
                キャンセル
              </button>
              <button
                type="button"
                onClick={confirmReset}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                リセット
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
});

ResetButton.displayName = "ResetButton";

export default function Header() {
  const totalSeconds = useStore((state) => state.totalSeconds);//残り時間
  const isGlobalRunning = useStore((state) => state.isGlobalRunning);//全体タイマーが動いているか
  const toggleGlobalTimer = useStore((state) => state.toggleGlobalTimer);//全体タイマーの再生/停止 切り替え関数
  const setTotalSeconds = useStore((state) => state.setTotalSeconds);//全体タイマー秒数を設定

  const globalMinutes = Math.max(1, Math.ceil(totalSeconds / 60));

  const handleGlobalMinutesChange = useCallback((value: string) => {
    const minutes = Math.max(1, Number(value) || 1);
    if (!isGlobalRunning) {
      setTotalSeconds(minutes * 60);
    }
  }, [isGlobalRunning, setTotalSeconds]);

  // s->m関数
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // 残り5分を切ったら赤くする視覚効果
  const isUrgent = totalSeconds < 300;

  return (
    <header className="sticky top-0 z-50 w-full bg-gray-200/90 backdrop-blur-md border-b border-gray-300 px-8 py-3 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <h1 className="font-black text-xl tracking-tighter text-gray-700 leading-none">GD EDITOR</h1>
          <span className="text-[10px] font-bold text-gray-400 tracking-widest">BETA V2</span>
        </div>
        {/*全消去ボタン*/}
        <ResetButton />
      </div>


      <div className="flex items-center gap-2">
        <div className={`font-mono text-3xl font-black tracking-tight transition-colors ${
          isUrgent ? 'text-red-500 animate-pulse' : 'text-gray-800'
        }`}>
          {formatTime(totalSeconds)}
        </div>

        <div className="flex flex-col items-center gap-1 text-gray-500">
          <button
            type="button"
            onClick={() => handleGlobalMinutesChange(String(globalMinutes + 1))}
            disabled={isGlobalRunning}
            className="flex h-5 w-9 items-center justify-center rounded-md border border-gray-200 bg-white text-[9px] font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:bg-white disabled:text-gray-300"
          >
            ▲
          </button>

          <button
            type="button"
            onClick={() => handleGlobalMinutesChange(String(globalMinutes - 1))}
            disabled={isGlobalRunning || globalMinutes <= 1}
            className="flex h-5 w-9 items-center justify-center rounded-md border border-gray-200 bg-white text-[9px] font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:bg-white disabled:text-gray-300"
          >
            ▼
          </button>
        </div>

        {/* 全体タイマーの再生/停止ボタン */}
        <button
          onClick={toggleGlobalTimer}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-md ${
            isGlobalRunning
              ? "bg-gray-400 text-white hover:bg-gray-500 shadow-gray-200"
              : "bg-green-500 text-white hover:bg-green-600 shadow-green-200 hover:scale-110"
          }`}
        >
          {isGlobalRunning ? (
            <i className="bi bi-pause-fill text-2xl"></i>
          ) : (
            <i className="bi bi-play-fill text-2xl ml-0.5"></i>
          )}
        </button>
      </div>
    </header>
  );
}