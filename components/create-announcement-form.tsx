"use client"

import { useState } from "react"
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

export function CreateAnnouncementForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [isPinned, setIsPinned] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Pengumuman berhasil dibuat!",
        description: "Pengumuman Anda telah dipublikasikan.",
      })
      router.push('/announcements')
    }, 1500)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Judul Pengumuman *</Label>
        <Input 
          id="title" 
          placeholder="Penerimaan Anggota Baru"
          required
        />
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
            <SelectItem value="pendaftaran">Pendaftaran</SelectItem>
            <SelectItem value="rapat">Rapat</SelectItem>
            <SelectItem value="kompetisi">Kompetisi</SelectItem>
            <SelectItem value="keuangan">Keuangan</SelectItem>
            <SelectItem value="umum">Umum</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Isi Pengumuman *</Label>
        <Textarea 
          id="content"
          placeholder="Tulis pengumuman lengkap di sini..."
          rows={6}
          required
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox 
          id="pinned" 
          checked={isPinned}
          onCheckedChange={(checked) => setIsPinned(checked as boolean)}
        />
        <label
          htmlFor="pinned"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Pin pengumuman ini di bagian atas
        </label>
      </div>

      <div className="flex gap-4 pt-4">
        <Button 
          type="button" 
          variant="outline" 
          className="flex-1"
          onClick={() => router.back()}
        >
          Batal
        </Button>
        <Button 
          type="submit" 
          className="flex-1"
          disabled={isLoading}
        >
          {isLoading ? "Memposting..." : "Posting Pengumuman"}
        </Button>
      </div>
    </form>
  )
}
