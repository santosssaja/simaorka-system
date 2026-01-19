"use client"

import dynamic from "next/dynamic"
import { useMemo } from "react"
import { Label } from "@/components/shared/ui/label"
import "react-quill-new/dist/quill.snow.css"

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => (
    <div className="h-[200px] border rounded-md bg-muted/50 animate-pulse flex items-center justify-center">
      <span className="text-muted-foreground text-sm">Memuat editor...</span>
    </div>
  ),
})

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  label?: string
  placeholder?: string
  required?: boolean
  minHeight?: number
}

export function RichTextEditor({
  value,
  onChange,
  label,
  placeholder = "Tulis konten di sini...",
  required,
  minHeight = 200,
}: RichTextEditorProps) {
  // Enhanced toolbar with more formatting options
  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          // Headers
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          // Font styling
          ["bold", "italic", "underline", "strike"],
          // Text color and background
          [{ color: [] }, { background: [] }],
          // Scripts (subscript/superscript)
          [{ script: "sub" }, { script: "super" }],
          // Lists and indentation
          [{ list: "ordered" }, { list: "bullet" }, { list: "check" }],
          [{ indent: "-1" }, { indent: "+1" }],
          // Text alignment
          [{ align: [] }],
          // Block elements
          ["blockquote", "code-block"],
          // Media and links
          ["link", "image", "video"],
          // Direction (LTR/RTL)
          [{ direction: "rtl" }],
          // Clear formatting
          ["clean"],
        ],
      },
      clipboard: {
        matchVisual: false,
      },
    }),
    []
  )

  // All supported formats
  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "script",
    "list",
    "indent",
    "align",
    "blockquote",
    "code-block",
    "link",
    "image",
    "video",
    "direction",
  ]

  return (
    <div className="space-y-2">
      {label && (
        <Label>
          {label} {required && <span className="text-destructive">*</span>}
        </Label>
      )}
      <div className="rich-text-editor-wrapper">
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
        />
        <style jsx global>{`
                    .rich-text-editor-wrapper .ql-container {
                        min-height: ${minHeight}px;
                        font-size: 1rem;
                        font-family: inherit;
                        border-bottom-left-radius: 0.5rem;
                        border-bottom-right-radius: 0.5rem;
                        background: hsl(var(--background));
                    }
                    .rich-text-editor-wrapper .ql-toolbar {
                        border-top-left-radius: 0.5rem;
                        border-top-right-radius: 0.5rem;
                        background: hsl(var(--muted) / 0.5);
                        border-color: hsl(var(--border));
                        flex-wrap: wrap;
                    }
                    .rich-text-editor-wrapper .ql-container {
                        border-color: hsl(var(--border));
                    }
                    .rich-text-editor-wrapper .ql-editor {
                        min-height: ${minHeight}px;
                        line-height: 1.6;
                    }
                    .rich-text-editor-wrapper .ql-editor.ql-blank::before {
                        color: hsl(var(--muted-foreground));
                        font-style: normal;
                    }
                    /* Dark mode support */
                    .dark .rich-text-editor-wrapper .ql-toolbar {
                        border-color: hsl(var(--border));
                    }
                    .dark .rich-text-editor-wrapper .ql-container {
                        border-color: hsl(var(--border));
                    }
                    .dark .rich-text-editor-wrapper .ql-toolbar button,
                    .dark .rich-text-editor-wrapper .ql-toolbar .ql-picker-label {
                        color: hsl(var(--foreground));
                    }
                    .dark .rich-text-editor-wrapper .ql-toolbar button:hover,
                    .dark .rich-text-editor-wrapper .ql-toolbar .ql-picker-label:hover {
                        color: hsl(var(--primary));
                    }
                    .dark .rich-text-editor-wrapper .ql-stroke {
                        stroke: hsl(var(--foreground));
                    }
                    .dark .rich-text-editor-wrapper .ql-fill {
                        fill: hsl(var(--foreground));
                    }
                    .dark .rich-text-editor-wrapper .ql-picker-options {
                        background: hsl(var(--background));
                        border-color: hsl(var(--border));
                    }
                    .dark .rich-text-editor-wrapper .ql-picker-item {
                        color: hsl(var(--foreground));
                    }
                    .dark .rich-text-editor-wrapper .ql-picker-item:hover {
                        color: hsl(var(--primary));
                    }
                    /* Code block styling */
                    .rich-text-editor-wrapper .ql-editor pre.ql-syntax {
                        background: hsl(var(--muted));
                        color: hsl(var(--foreground));
                        border-radius: 0.375rem;
                        padding: 1rem;
                        overflow-x: auto;
                    }
                    /* Blockquote styling */
                    .rich-text-editor-wrapper .ql-editor blockquote {
                        border-left: 4px solid hsl(var(--primary));
                        padding-left: 1rem;
                        margin-left: 0;
                        color: hsl(var(--muted-foreground));
                    }
                    /* List styling */
                    .rich-text-editor-wrapper .ql-editor ul[data-checked="true"] li::before,
                    .rich-text-editor-wrapper .ql-editor ul[data-checked="false"] li::before {
                        color: hsl(var(--primary));
                    }
                `}</style>
      </div>
    </div>
  )
}

// Export a simple content preview component
export function ContentPreview({
  content,
  className = ""
}: {
  content: string
  className?: string
}) {
  return (
    <div
      className={`prose prose-sm dark:prose-invert max-w-none ${className}`}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}
