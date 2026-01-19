// Dummy Data - Announcements
import type { Announcement } from "../../types"

const now = new Date()
const subtractDays = (days: number) => new Date(now.getTime() - days * 86400000).toISOString()

export const mockAnnouncements: Announcement[] = [
    {
        id: "ann-1",
        organization_id: "org-bem",
        title: "Rapat Anggota Bulanan",
        content: `<h2>Rapat Anggota Bulanan BEM</h2>
<p>Rapat anggota bulanan akan dilaksanakan pada:</p>
<ul>
<li><strong>Hari:</strong> Sabtu, 25 Januari 2026</li>
<li><strong>Waktu:</strong> 14:00 - 16:00 WIB</li>
<li><strong>Tempat:</strong> Ruang Seminar Lt. 3</li>
</ul>
<blockquote><p>Kehadiran <strong>wajib</strong> untuk seluruh anggota aktif.</p></blockquote>
<p>Harap membawa laptop dan materi presentasi divisi masing-masing.</p>`,
        is_pinned: true,
        author_name: "Ahmad Ketua BEM",
        created_at: subtractDays(3),
        is_read: false,
    },
    {
        id: "ann-2",
        organization_id: "org-hmif",
        title: "Pendaftaran Panitia Hackathon 2026",
        content: `<h2>Open Recruitment: Panitia Hackathon HMIF 2026</h2>
<p>Pendaftaran panitia untuk <strong>Hackathon HMIF 2026</strong> sudah dibuka!</p>
<h3>Divisi yang tersedia:</h3>
<ol>
<li><strong>Acara</strong> - Mengatur rundown dan teknis acara</li>
<li><strong>Humas</strong> - Komunikasi dengan sponsor dan peserta</li>
<li><strong>Dokumentasi</strong> - Foto, video, dan publikasi</li>
<li><strong>Konsumsi</strong> - Pengaturan makanan dan minuman</li>
<li><strong>Logistik</strong> - Perlengkapan dan kebutuhan teknis</li>
</ol>
<p><a href="#">Daftar sekarang melalui form ini</a></p>
<p><em>Deadline: 20 Januari 2026</em></p>`,
        is_pinned: true,
        author_name: "Siti Sekretaris HMIF",
        created_at: subtractDays(2),
        is_read: false,
    },
    {
        id: "ann-3",
        organization_id: "org-hmif",
        title: "Pengumpulan Iuran Semester Genap",
        content: `<p>Iuran anggota semester genap sebesar <strong>Rp 50.000</strong> dapat dibayarkan ke bendahara atau via transfer.</p>
<p><strong>Rekening:</strong> BCA 1234567890 a.n. HMIF</p>
<p><strong>Batas waktu:</strong> 31 Januari 2026</p>`,
        is_pinned: false,
        author_name: "Budi Bendahara",
        created_at: subtractDays(7),
        is_read: true,
    },
    {
        id: "ann-4",
        organization_id: "org-bem",
        title: "Hasil Musyawarah Besar BEM",
        content: `<h2>Hasil MUBES BEM 2026</h2>
<p>Musyawarah Besar BEM periode 2026/2027 telah selesai dilaksanakan.</p>
<h3>Poin-poin penting:</h3>
<ul>
<li>Pengesahan Ketua BEM periode 2026/2027</li>
<li>Pengesahan Program Kerja tahunan</li>
<li>Evaluasi kinerja periode sebelumnya</li>
</ul>
<p>Dokumen lengkap dapat diakses di halaman Dokumen organisasi.</p>`,
        is_pinned: false,
        author_name: "Ketua BEM",
        created_at: subtractDays(5),
        is_read: false,
    },
    {
        id: "ann-5",
        organization_id: "org-robotik",
        title: "Jadwal Latihan Mingguan UKM Robotika",
        content: `<h2>Jadwal Latihan Rutin</h2>
<p>Latihan rutin UKM Robotika:</p>
<ul>
<li><strong>Selasa:</strong> 16:00 - 18:00 WIB</li>
<li><strong>Kamis:</strong> 16:00 - 18:00 WIB</li>
<li><strong>Tempat:</strong> Laboratorium Robotika Lt. 2</li>
</ul>
<p>⚠️ <em>Harap membawa laptop masing-masing</em></p>`,
        is_pinned: true,
        author_name: "Ketua UKM Robotika",
        created_at: subtractDays(10),
        is_read: true,
    },
    {
        id: "ann-6",
        organization_id: "org-bem",
        title: "Pelantikan Pengurus Baru BEM",
        content: `<h2>Pelantikan Pengurus BEM 2026/2027</h2>
<p>Pelantikan pengurus baru akan dilaksanakan pada:</p>
<ul>
<li><strong>Tanggal:</strong> 1 Februari 2026</li>
<li><strong>Waktu:</strong> 09:00 WIB</li>
<li><strong>Tempat:</strong> Aula Utama Kampus</li>
</ul>
<p>Seluruh anggota diharapkan hadir dengan pakaian formal.</p>`,
        is_pinned: false,
        author_name: "Panitia Pelantikan",
        created_at: subtractDays(1),
        is_read: false,
    },
]

export function getAnnouncementsByOrgId(orgId: string): Announcement[] {
    return mockAnnouncements.filter((a) => a.organization_id === orgId)
}
