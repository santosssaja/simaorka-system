"use client"

import { useEffect, useRef } from "react"
import { Label } from "@/components/shared/ui/label"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  label?: string
  placeholder?: string
  required?: boolean
}

export function RichTextEditor({ value, onChange, label, placeholder, required }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const quillRef = useRef<any>(null)

  useEffect(() => {
    if (!editorRef.current || quillRef.current) return

    // Dynamically import Quill
    import("quill").then(({ default: Quill }) => {
      if (!editorRef.current) return

      // Initialize Quill
      const quill = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: placeholder || "Tulis konten di sini...",
        modules: {
          toolbar: [
            [{ header: [1, 2, 3, false] }],
            ["bold", "italic", "underline", "strike"],
            [{ list: "ordered" }, { list: "bullet" }],
            [{ color: [] }, { background: [] }],
            ["link", "image"],
            ["clean"],
          ],
        },
      })

      // Set initial value
      if (value) {
        quill.root.innerHTML = value
      }

      // Listen to changes
      quill.on("text-change", () => {
        onChange(quill.root.innerHTML)
      })

      quillRef.current = quill
    })

    // Cleanup
    return () => {
      if (quillRef.current) {
        quillRef.current = null
      }
    }
  }, [])

  // Update content when value changes externally
  useEffect(() => {
    if (quillRef.current && value !== quillRef.current.root.innerHTML) {
      quillRef.current.root.innerHTML = value
    }
  }, [value])

  return (
    <div className="space-y-2">
      {label && (
        <Label>
          {label} {required && <span className="text-destructive">*</span>}
        </Label>
      )}
      <div ref={editorRef} className="bg-background border rounded-md min-h-[200px]" />
    </div>
  )
}
