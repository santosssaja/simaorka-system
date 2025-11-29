// Dummy data for development/testing when USE_DUMMY_DATA=true

export const useDummyData = () => {
  return process.env.USE_DUMMY_DATA === "true"
}

export const dummyUser = {
  id: "dummy-user-id",
  email: "demo@simaorka.com",
  full_name: "Demo User",
  role: "member" as const,
  avatar_url: "/abstract-geometric-shapes.png",
}

export const dummyAdminUser = {
  id: "dummy-admin-id",
  email: "admin@simaorka.com",
  full_name: "Admin User",
  role: "superadmin" as const,
  avatar_url: "/admin-interface.png",
}

export const dummyOrganizations = [
  {
    id: "1",
    name: "Robotika UGM",
    slug: "robotika-ugm",
    description: "Komunitas robotika terbesar di kampus",
    logo_url: "/futuristic-helper-robot.png",
    category: "Teknologi",
    member_count: 45,
    status: "approved",
  },
  {
    id: "2",
    name: "BEM Fakultas Teknik",
    slug: "bem-ft",
    description: "Badan Eksekutif Mahasiswa Fakultas Teknik",
    logo_url: "/interconnected-network.png",
    category: "BEM",
    member_count: 120,
    status: "approved",
  },
]

export const dummyEvents = [
  {
    id: "1",
    title: "Workshop Arduino Dasar",
    description: "Belajar dasar-dasar Arduino untuk pemula",
    location: "Lab Robotika",
    start_date: new Date("2024-02-15T10:00:00"),
    end_date: new Date("2024-02-15T15:00:00"),
    organization: dummyOrganizations[0],
  },
  {
    id: "2",
    title: "Rapat Koordinasi BEM",
    description: "Rapat rutin koordinasi pengurus BEM",
    location: "Ruang Rapat FT",
    start_date: new Date("2024-02-20T14:00:00"),
    end_date: new Date("2024-02-20T16:00:00"),
    organization: dummyOrganizations[1],
  },
]

export const dummyAnnouncements = [
  {
    id: "1",
    title: "Rekrutmen Anggota Baru",
    content: "Pendaftaran anggota baru dibuka sampai akhir bulan!",
    is_pinned: true,
    created_at: new Date("2024-02-01"),
    organization: dummyOrganizations[0],
  },
  {
    id: "2",
    title: "Perubahan Jadwal Rapat",
    content: "Rapat yang seharusnya tanggal 18 dimajukan ke tanggal 15.",
    is_pinned: false,
    created_at: new Date("2024-02-05"),
    organization: dummyOrganizations[1],
  },
]

export const dummyNews = [
  {
    id: "1",
    slug: "robotika-juara-kompetisi",
    title: "Tim Robotika Juara Kompetisi Nasional",
    excerpt: "Prestasi gemilang tim robotika di kompetisi nasional",
    content: "Tim Robotika UGM berhasil meraih juara 1...",
    cover_image_url: "/robotics-competition-winner.png",
    category: "Prestasi",
    views: 1234,
    published_at: new Date("2024-02-01"),
    organization: dummyOrganizations[0],
  },
]

export const dummyNotifications = [
  {
    id: "1",
    title: "Pengajuan Jabatan Baru",
    message: "Siti mengajukan diri sebagai Sekretaris",
    type: "role_request",
    link: "/admin/role-requests",
    is_read: false,
    created_at: new Date("2024-02-10"),
  },
  {
    id: "2",
    title: "Reminder: Acara Besok",
    message: "Workshop Arduino Dasar",
    type: "event",
    link: "/events/1",
    is_read: false,
    created_at: new Date("2024-02-14"),
  },
  {
    id: "3",
    title: "Pengumuman Baru",
    message: "Rapat koordinasi BEM",
    type: "announcement",
    link: "/announcements",
    is_read: true,
    created_at: new Date("2024-02-08"),
  },
]
