"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Textarea } from "@/components/shared/ui/textarea"
import { RichTextEditor } from "@/components/shared/rich-text-editor"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/ui/select"
import { useToast } from "@/hooks/use-toast"

export function CreateNewsForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [content, setContent] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Artikel berhasil dipublikasikan!",
        description: "Artikel Anda telah dipublikasikan dan dapat dilihat oleh semua pengguna.",
      })
      router.push("/news")
    }, 1500)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Judul Artikel *</Label>
        <Input id="title" placeholder="UKM Robotika Raih Juara 1 Kompetisi Nasional" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="organization">Organisasi *</Label>
        <Select required>
          <SelectTrigger>
            <SelectValue placeholder="Pilih organisasi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ukm-robotika">UKM Robotika</SelectItem>
            <SelectItem value="bem">BEM Fakultas</SelectItem>
            <SelectItem value="himatika">HIMATIKA</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Kategori *</Label>
        <Select required>
          <SelectTrigger>
            <SelectValue placeholder="Pilih kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="prestasi">Prestasi</SelectItem>
            <SelectItem value="acara">Acara</SelectItem>
            <SelectItem value="program">Program</SelectItem>
            <SelectItem value="sosial">Sosial</SelectItem>
            <SelectItem value="tutorial">Tutorial</SelectItem>
            <SelectItem value="opini">Opini</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">URL Gambar Cover</Label>
        <Input id="image" type="url" placeholder="https://example.com/image.jpg" />
        <p className="text-xs text-muted-foreground">Upload gambar atau masukkan URL gambar untuk cover artikel</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="excerpt">Ringkasan Artikel *</Label>
        <Textarea id="excerpt" placeholder="Tulis ringkasan singkat artikel (1-2 kalimat)..." rows={2} required />
      </div>

      <div className="space-y-2">
        <RichTextEditor
          value={content}
          onChange={setContent}
          label="Isi Artikel"
          placeholder="Tulis artikel lengkap dengan formatting..."
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Tags (opsional)</Label>
        <Input id="tags" placeholder="robotika, kompetisi, teknologi (pisahkan dengan koma)" />
      </div>

      <div className="flex gap-4 pt-4">
        <Button type="button" variant="outline" className="flex-1 bg-transparent" onClick={() => router.back()}>
          Batal
        </Button>
        <Button type="submit" className="flex-1" disabled={isLoading}>
          {isLoading ? "Mempublikasikan..." : "Publikasikan Artikel"}
        </Button>
      </div>
    </form>
  )
}
