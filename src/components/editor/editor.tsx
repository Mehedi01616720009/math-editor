/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useId } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Typography from "@tiptap/extension-typography";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";
import { Table } from "@tiptap/extension-table";
import Image from "@tiptap/extension-image";

import "katex/dist/katex.min.css";
import { Mathematics, migrateMathStrings } from "@tiptap/extension-mathematics";
import Highlight from "@tiptap/extension-highlight";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toolbar } from "./toolbar";

export default function Editor({
    content,
    setContent,
    editorAreaClassName,
}: {
    content: string;
    setContent: React.Dispatch<React.SetStateAction<string>>;
    editorAreaClassName?: string;
}) {
    const editorId = useId();

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                // Link and Underline are already bundled in StarterKit v3;
                // configure them here instead of adding them separately.
                link: { openOnClick: false },
                underline: {},
            }),
            Mathematics.configure({
                inlineOptions: {
                    onClick: (node: any, pos: number) => {
                        const current = node?.attrs?.latex ?? "";
                        const registry = (window as any).__mathPopovers;
                        if (registry && registry[editorId]) {
                            registry[editorId](current, pos);
                        }
                    },
                },
                katexOptions: {
                    throwOnError: false,
                },
            }),

            Highlight.configure({ multicolor: true }),
            Image.configure({
                inline: true,
                allowBase64: true,
            }),
            TextAlign.configure({
                types: ["heading", "paragraph"],
            }),
            Typography,
            Subscript,
            Superscript,
            Table.configure({
                resizable: true,
            }),
            TableRow,
            TableHeader,
            TableCell,
        ],
        content: content,
        editorProps: {
            attributes: {
                class: "prose dark:prose-invert max-w-none focus:outline-none p-6 text-foreground [&_h1]:text-3xl [&_h2]:text-2xl [&_h3]:text-xl [&_p]:text-base [&_p]:leading-relaxed [&_table]:border-collapse [&_table]:w-full [&_table_th]:border [&_table_th]:p-2 [&_table_th]:bg-muted [&_table_td]:border [&_table_td]:p-2",
            },
        },
        onUpdate: ({ editor }) => {
            // setContent(editor.getHTML());
            const html = editor.getHTML();
            setContent((prev) => (prev === html ? prev : html));
        },
        onCreate: ({ editor }) => {
            migrateMathStrings(editor);
        },
        immediatelyRender: false,
    });

    // Sync content updates from parent if they differ significantly (e.g. loading saved state)
    useEffect(() => {
        if (editor && content && editor.getHTML() !== content) {
            if (editor.getText() === "" || content !== editor.getHTML()) {
                editor.commands.setContent(content);
                migrateMathStrings(editor);
            }
        }
    }, [content, editor]);

    if (!editor) {
        return (
            <div className="flex items-center justify-center p-8">
                Loading content...
            </div>
        );
    }

    return (
        <TooltipProvider>
            <div className="flex flex-col h-full bg-background shadow rounded-lg overflow-hidden border">
                <Toolbar editor={editor} editorId={editorId} />

                {/* Editor Area */}
                <div
                    className={cn(
                        "flex-1 overflow-y-auto min-h-37.5",
                        editorAreaClassName,
                    )}
                >
                    <EditorContent editor={editor} className="h-full" />
                </div>
            </div>
        </TooltipProvider>
    );
}
