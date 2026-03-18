"use client";
import { useEffect } from "react";
import { useTimerStore } from "@/store/timerStore";
import { formatTime } from "@/lib/utils";

export default function GTimer() {
    const { totalSeconds, isRunning, decrement, startTimer, stopTimer } = useTimerStore();
    useEffect(() => {
        let timerId: NodeJS.Timeout;

        if (isRunning) {
            decrement(); 

            timerId = setInterval(() => {
                decrement();
            }, 1000);
            }

        return () => {
            if (timerId) clearInterval(timerId);
        };
    }, [isRunning, decrement]);

    return (
        <div className="flex items-center gap-4">
            <div className="text-3xl font-mono font-bold text-blue-600 tabular-nums">
                {formatTime(totalSeconds)}
            </div>

            {/* 操作用ボタン（動作確認用） */}
            <button
                onClick={isRunning ? stopTimer : startTimer}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-sm ${
                isRunning
                    ? "bg-red-100 text-red-600 hover:bg-red-200"
                    : "bg-green-100 text-green-600 hover:bg-green-200"
                }`}
            >
                {isRunning ? (
                    <i className="bi bi-stop-fill text-3xl"></i> // 停止アイコン
                ) : (
                    <i className="bi bi-play-fill text-3xl"></i> // 再生アイコン（ml-1で中心調整）
                )}
            </button>
        </div>
    );
}