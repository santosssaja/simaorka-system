import { Announcement } from "../interfaces/types"
import { AnnouncementRepository } from "../interfaces/repositories"

const announcementsData: Announcement[] = [
    {
        id: "1",
        title: "Rekrutmen Anggota Baru",
        content: "Pendaftaran anggota baru dibuka sampai akhir bulan!",
        is_pinned: true,
        created_at: new Date("2024-02-01").toISOString(),
        organization: "UKM Robotika",
    },
    {
        id: "2",
        title: "Perubahan Jadwal Rapat",
        content: "Rapat yang seharusnya tanggal 18 dimajukan ke tanggal 15.",
        is_pinned: false,
        created_at: new Date("2024-02-05").toISOString(),
        organization: "BEM Fakultas Teknik",
    },
]

export class DummyAnnouncementRepository implements AnnouncementRepository {
    async getById(id: string): Promise<Announcement | null> {
        return announcementsData.find((a) => a.id === id) || null
    }

    async list(): Promise<Announcement[]> {
        return announcementsData
    }

    async create(announcement: Omit<Announcement, "id">): Promise<Announcement> {
        const newId = (announcementsData.length + 1).toString()
        const newAnnouncement = { ...announcement, id: newId }
        announcementsData.push(newAnnouncement)
        return newAnnouncement
    }
}
