//個別セクション一覧(SecItemを整列させる)
"use client";

import SecItem from "./SecItem";
import { useStore } from "@/store/useStore";

export default function SecList() {
  //storeからセクションのリストと、追加用の関数を取り出す
  const sections = useStore((state) => state.sections);
  const addSection = useStore((state) => state.addSection);

  return (
    <div className="flex flex-col gap-2">
      {/* 今あるセクションを順番にSecItemとして並べる */}
      <div className="space-y-2">
        {sections.map((section) => (
          <SecItem key={section.id} id={section.id} />
        ))}
      </div>

      {/* セクション追加ボタン*/}
      <button
        onClick={addSection}
        className="w-full py-6 mt-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 group"
      >
        <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
          ＋
        </div>
        <span className="font-bold text-lg">セクションを追加</span>
      </button>
    </div>
  );
}