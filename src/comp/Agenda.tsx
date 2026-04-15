//議題セクションのコンポ
"use client";

import Editor from "./Editor";
import { useStore } from "@/store/useStore";

export default function Agenda() {
  // Storeから議題のタイトルと内容、更新用の関数を取り出す
  const agendaTitle = useStore((state) => state.agendaTitle);
  const agendaContent = useStore((state) => state.agendaContent);
  const setAgenda = useStore((state) => state.setAgenda);

  return (
    <div className="relative border-2 border-blue-100 rounded-2xl bg-white p-6 mb-2 shadow-sm overflow-hidden">

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
            <i className="bi bi-megaphone-fill"></i>
          </div>

          <input
            id="agenda-title"
            name="agenda-title"
            value={agendaTitle}
            onChange={(e) => setAgenda(e.target.value, agendaContent)}
            placeholder="議題のタイトル（例：新製品のネーミング案）"
            className="flex-1 font-black text-2xl bg-transparent border-b-2 border-transparent hover:border-gray-100 focus:border-blue-300 outline-none transition-all placeholder:text-gray-300"
          />
        </div>


        <div className="bg-gray-50/50 rounded border border-gray-100 min-h-[80px]">
          <Editor
            content={agendaContent}
            onChange={(html) => setAgenda(agendaTitle, html)}
            placeholder="議論入力..."
          />
        </div>
      </div>
    </div>
  );
}