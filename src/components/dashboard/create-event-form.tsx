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

export function CreateEventForm() {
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
        title: "Acara berhasil dibuat!",
        description: "Acara Anda telah dipublikasikan dan peserta dapat mendaftar.",
      })
      router.push('/events')
    }, 1500)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Nama Acara *</Label>
        <Input 
          id="title" 
          placeholder="Workshop Arduino Dasar"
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

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="date">Tanggal *</Label>
          <Input 
            id="date" 
            type="date"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="time">Waktu *</Label>
          <Input 
            id="time" 
            placeholder="13:00 - 17:00"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Lokasi *</Label>
        <Input 
          id="location" 
          placeholder="Lab Robotika Gedung C Lt. 3"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Tipe Acara *</Label>
        <Select required>
          <SelectTrigger>
            <SelectValue placeholder="Pilih tipe acara" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="workshop">Workshop</SelectItem>
            <SelectItem value="seminar">Seminar</SelectItem>
            <SelectItem value="kompetisi">Kompetisi</SelectItem>
            <SelectItem value="rapat">Rapat</SelectItem>
            <SelectItem value="sosial">Acara Sosial</SelectItem>
            <SelectItem value="olahraga">Olahraga</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="maxParticipants">Maksimal Peserta *</Label>
        <Input 
          id="maxParticipants" 
          type="number"
          placeholder="50"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Deskripsi Acara *</Label>
        <Textarea 
          id="description"
          placeholder="Jelaskan detail acara, agenda, dan informasi penting lainnya..."
          rows={4}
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
          {isLoading ? "Membuat..." : "Buat Acara"}
        </Button>
      </div>
    </form>
  )
}
