//notion風のテキスト設定
"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageResize from "tiptap-extension-resize-image";
import Placeholder from "@tiptap/extension-placeholder";
import { Extension } from "@tiptap/core";
import { useEffect } from "react";

interface ImageCommands {
  setImage: (options: { src: string }) => { run: () => boolean };
}

interface EditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

// Tabで階層操作
const TabKey = Extension.create({
  name: "tabKey",
  addKeyboardShortcuts() {
    return {
      Tab: () => this.editor.commands.sinkListItem("listItem"),
      "Shift-Tab": () => this.editor.commands.liftListItem("listItem"),
    };
  },
});

export default function Editor({ content, onChange, placeholder }: EditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { keepMarks: true, keepAttributes: false },
      }),
      ImageResize.configure({}),
      Placeholder.configure({
        placeholder: placeholder || "入力を開始...",
      }),
      TabKey,
    ],
    immediatelyRender: false,
    editorProps: {
        attributes: {
            class: "prose prose-sm focus:outline-none max-w-none min-h-[50px] p-2 prose-p:my-0 prose-ul:my-1 prose-li:my-0",
        },
        handlePaste: (view, event) => {
            const items = Array.from(event.clipboardData?.items || []);
            for (const item of items) {
                if (item.type.indexOf("image") === 0) {
                    const file = item.getAsFile();
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                            const src = e.target?.result as string;
                            if (editor) {
                                const chain = editor.chain().focus() as unknown as ImageCommands;
                                chain.setImage({ src }).run();
                            }
                        };
                        reader.readAsDataURL(file);
                        return true; // 貼り付け処理を完了したことを伝える
                    }
                }
            }
            return false;
        },
        handleDrop: (view, event, slice, moved) => {
            if (!moved && event.dataTransfer?.files?.length) {
                const file = event.dataTransfer.files[0];
                if (file.type.startsWith("image/")) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        const src = e.target?.result as string;
                        if (editor) {
                            const chain = editor.chain().focus() as unknown as ImageCommands;
                            chain.setImage({ src }).run();
                        }
                    };
                    reader.readAsDataURL(file);
                    return true;
                }
            }
            return false;
        },
        handleKeyDown: (view, event) => {
            if (event.key === " ") {
            const { selection } = view.state;
            const { $from } = selection;
            const textBefore = $from.nodeBefore?.textContent || "";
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
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && !editor.isDestroyed && content !== editor.getHTML()) {
      editor.commands.setContent(content, { emitUpdate: false });
    }
  }, [content, editor]);

  if (!editor) return null;

  return (
    <div 
      className="cursor-text w-full h-full"
      onClick={() => editor.chain().focus().run()}
    >
      <EditorContent editor={editor} />
    </div>
  );
}