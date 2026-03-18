"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Extension } from "@tiptap/core";
import { useEffect } from "react";

const STORAGE_KEY = "gd-editor-content";

const TabKey = Extension.create({
  name: "tabKey",
  addKeyboardShortcuts() {
    return {
      Tab: () => this.editor.commands.sinkListItem("listItem"),
      "Shift-Tab": () => this.editor.commands.liftListItem("listItem"),
    };
  },
});



export default function Editor() {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: {
          keepMarks: true,
          keepAttributes: false,
        },
      }),
      TabKey,
    ],
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          "prose prose-sm focus:outline-none max-w-none min-h-[500px] p-2 prose-p:my-0 prose-ul:my-1 prose-li:my-0",
      },
      handleKeyDown: (view, event) => {
        if (event.key === " ") {
          const { selection } = view.state;
          const { $from } = selection;
          const textBefore = $from.nodeBefore?.textContent || "";
          // 「・」の後にスペースが押されたらリストに変換
          if (textBefore.endsWith("・")) {
            editor
              ?.chain()
              .focus()
              .deleteRange({ from: $from.pos - 1, to: $from.pos })
              .toggleBulletList()
              .run();
            return true;
          }
        }
        return false;
      },
    },
    content: "",
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      localStorage.setItem(STORAGE_KEY, html);
    },
  });

  useEffect(() => {
    if (editor && !editor.isDestroyed) {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        editor.commands.setContent(saved);
      }
    }
  }, [editor]);

  if (!editor) return null; 

  const handleReset = () => {
    const ok = window.confirm("これまでのメモをすべて消去しますか？");
    if (ok) {
      editor.commands.clearContent(); // エディターの中身を消す
      localStorage.removeItem(STORAGE_KEY); // 保存されたデータも消す
    }
  };


  return (
    <div className="relative w-full border rounded-xl bg-white shadow-inner group">

      <button
        onClick={handleReset}
        className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-100 hover:bg-red-100 text-gray-400 hover:text-red-600 p-2 rounded-lg text-xs flex items-center gap-1"
        title="すべてリセット"
      >
        <i className="bi bi-trash3"></i>
        <span>RESET</span>
      </button>

      <div 
        className="cursor-text"
        onClick={() => editor.chain().focus().run()}
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}