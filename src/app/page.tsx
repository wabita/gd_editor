"use client";
import { useEffect } from "react";
import { useStore } from "@/store/useStore";
import Header from "@/comp/Header";
import Agenda from "@/comp/Agenda";
import SecList from "@/comp/SecList";

export default function Home() {
  const tick = useStore((state) => state.tick);//storeを入力すると、そこからtick(秒)のみを取り出す
  useEffect(() => {
    const timer = setInterval(() => {
      tick();
    }, 1000);// 1000ミリ秒（1秒）ごとに tick を実行

    return () => clearInterval(timer);// ページを閉じるときにタイマーを止める
  }, [tick]);


  return (
    <div className="min-h-screen pb-20 font-sans text-gray-900">
      <Header />

      <main className="max-w-4xl mx-auto px-6 pt-10">
        <div className="flex flex-col gap-2">
          {/* 議題（固定） */}
          <Agenda />

          {/* セクション(動的に増える箱たち） */}
          <SecList />
        </div>

        {/* 画面下部に少し余白を持たせる */}
        <div className="h-20" />
      </main>
    </div>
  );
}