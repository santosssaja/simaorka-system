"use client"

import { useState } from "react"
import { Button } from "@/components/shared/ui/button"
import { Label } from "@/components/shared/ui/label"
import { Switch } from "@/components/shared/ui/switch"
import { Separator } from "@/components/shared/ui/separator"
import { useToast } from "@/hooks/use-toast"

export function NotificationSettingsForm() {
  const { toast } = useToast()
  const [settings, setSettings] = useState({
    email: {
      roleRequests: true,
      eventReminders: true,
      announcements: true,
      memberJoins: false,
      approvals: true,
    },
    push: {
      roleRequests: true,
      eventReminders: true,
      announcements: true,
      memberJoins: false,
      approvals: true,
    },
  })

  const handleSave = () => {
    toast({
      title: "Pengaturan tersimpan!",
      description: "Preferensi notifikasi Anda telah diperbarui.",
    })
  }

  const updateSetting = (type: 'email' | 'push', key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [key]: value,
      }
    }))
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-4">Notifikasi Email</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Pengajuan Jabatan</Label>
              <p className="text-sm text-muted-foreground">
                Terima email saat ada pengajuan jabatan baru
              </p>
            </div>
            <Switch 
              checked={settings.email.roleRequests}
              onCheckedChange={(checked) => updateSetting('email', 'roleRequests', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Reminder Acara</Label>
              <p className="text-sm text-muted-foreground">
                Terima email reminder sebelum acara dimulai
              </p>
            </div>
            <Switch 
              checked={settings.email.eventReminders}
              onCheckedChange={(checked) => updateSetting('email', 'eventReminders', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Pengumuman</Label>
              <p className="text-sm text-muted-foreground">
                Terima email saat ada pengumuman baru
              </p>
            </div>
            <Switch 
              checked={settings.email.announcements}
              onCheckedChange={(checked) => updateSetting('email', 'announcements', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Anggota Baru</Label>
              <p className="text-sm text-muted-foreground">
                Terima email saat ada anggota baru bergabung
              </p>
            </div>
            <Switch 
              checked={settings.email.memberJoins}
              onCheckedChange={(checked) => updateSetting('email', 'memberJoins', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Persetujuan</Label>
              <p className="text-sm text-muted-foreground">
                Terima email saat dokumen atau pengajuan disetujui
              </p>
            </div>
            <Switch 
              checked={settings.email.approvals}
              onCheckedChange={(checked) => updateSetting('email', 'approvals', checked)}
            />
          </div>
        </div>
      </div>

      <Separator className="my-8" />

      <div>
        <h2 className="text-xl font-semibold mb-4">Notifikasi Push</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Pengajuan Jabatan</Label>
              <p className="text-sm text-muted-foreground">
                Terima notifikasi push saat ada pengajuan jabatan baru
              </p>
            </div>
            <Switch 
              checked={settings.push.roleRequests}
              onCheckedChange={(checked) => updateSetting('push', 'roleRequests', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Reminder Acara</Label>
              <p className="text-sm text-muted-foreground">
                Terima notifikasi push sebelum acara dimulai
              </p>
            </div>
            <Switch 
              checked={settings.push.eventReminders}
              onCheckedChange={(checked) => updateSetting('push', 'eventReminders', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Pengumuman</Label>
              <p className="text-sm text-muted-foreground">
                Terima notifikasi push saat ada pengumuman baru
              </p>
            </div>
            <Switch 
              checked={settings.push.announcements}
              onCheckedChange={(checked) => updateSetting('push', 'announcements', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Anggota Baru</Label>
              <p className="text-sm text-muted-foreground">
                Terima notifikasi push saat ada anggota baru bergabung
              </p>
            </div>
            <Switch 
              checked={settings.push.memberJoins}
              onCheckedChange={(checked) => updateSetting('push', 'memberJoins', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Persetujuan</Label>
              <p className="text-sm text-muted-foreground">
                Terima notifikasi push saat dokumen atau pengajuan disetujui
              </p>
            </div>
            <Switch 
              checked={settings.push.approvals}
              onCheckedChange={(checked) => updateSetting('push', 'approvals', checked)}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-6">
        <Button onClick={handleSave}>
          Simpan Pengaturan
        </Button>
      </div>
    </div>
  )
}
