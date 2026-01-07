"use client"

import { useState } from "react"
import { useRouter } from 'next/navigation'
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Textarea } from "@/components/shared/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shared/ui/select"
import { useToast } from "@/hooks/use-toast"

export function CreateOrganizationForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Pengajuan berhasil!",
        description: "Pengajuan organisasi Anda akan segera direview oleh admin.",
      })
      router.push('/organizations')
    }, 1500)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Nama Organisasi *</Label>
        <Input 
          id="name" 
          placeholder="Contoh: UKM Robotika"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Kategori *</Label>
        <Select required>
          <SelectTrigger>
            <SelectValue placeholder="Pilih kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="teknologi">Teknologi</SelectItem>
            <SelectItem value="kemahasiswaan">Kemahasiswaan</SelectItem>
            <SelectItem value="himpunan">Himpunan</SelectItem>
            <SelectItem value="seni">Seni & Budaya</SelectItem>
            <SelectItem value="olahraga">Olahraga</SelectItem>
            <SelectItem value="sosial">Sosial & Kemanusiaan</SelectItem>
            <SelectItem value="agama">Keagamaan</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Deskripsi Organisasi *</Label>
        <Textarea 
          id="description"
          placeholder="Jelaskan tujuan dan kegiatan organisasi..."
          rows={4}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="vision">Visi Organisasi *</Label>
        <Textarea 
          id="vision"
          placeholder="Visi organisasi..."
          rows={2}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="mission">Misi Organisasi *</Label>
        <Textarea 
          id="mission"
          placeholder="Misi organisasi..."
          rows={3}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact">Kontak Person *</Label>
        <Input 
          id="contact" 
          type="tel"
          placeholder="08xxxxxxxxxx"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Organisasi *</Label>
        <Input 
          id="email" 
          type="email"
          placeholder="organisasi@email.com"
          required
        />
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
          {isLoading ? "Mengirim..." : "Ajukan Organisasi"}
        </Button>
      </div>
    </form>
  )
}
