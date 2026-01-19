import type { NewsPost } from "../../types"

const now = new Date()
const subtractDays = (days: number) => new Date(now.getTime() - days * 86400000).toISOString()

export const mockNews: NewsPost[] = [
    {
        id: "news-1",
        organization_id: "org-bem",
        title: "BEM Gelar Diskusi Publik tentang Kebijakan Kampus",
        slug: "bem-gelar-diskusi-publik",
        summary: "BEM mengadakan diskusi terbuka untuk membahas kebijakan terbaru kampus dan dampaknya terhadap mahasiswa.",
        content: `<h2>Latar Belakang</h2>
<p>Dalam rangka meningkatkan partisipasi mahasiswa dalam penentuan kebijakan kampus, BEM menyelenggarakan diskusi publik yang terbuka untuk seluruh civitas akademika.</p>
<h2>Agenda Diskusi</h2>
<ul>
<li>Pembukaan dan sambutan Ketua BEM</li>
<li>Pemaparan kebijakan oleh pihak rektorat</li>
<li>Sesi tanya jawab</li>
<li>Penutup dan kesimpulan</li>
</ul>
<blockquote><p>Acara ini diharapkan dapat menjadi wadah aspirasi mahasiswa untuk menyuarakan pendapat mereka.</p></blockquote>
<p>Peserta yang hadir akan mendapatkan sertifikat kehadiran.</p>`,
        cover_image_url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800",
        status: "published",
        published_at: subtractDays(2),
        author_name: "Tim Media BEM",
        created_at: subtractDays(3),
    },
    {
        id: "news-2",
        organization_id: "org-hmif",
        title: "HMIF Raih Juara 1 Kompetisi Hackathon Nasional",
        slug: "hmif-juara-hackathon",
        summary: "Tim dari HMIF berhasil meraih juara pertama dalam kompetisi hackathon tingkat nasional dengan solusi inovatif.",
        content: `<h2>Prestasi Membanggakan</h2>
<p>Tim yang terdiri dari 5 mahasiswa informatika berhasil mengalahkan <strong>150 tim lainnya</strong> dari berbagai universitas di Indonesia.</p>
<h2>Proyek Pemenang</h2>
<p>Solusi yang dikembangkan adalah aplikasi berbasis AI untuk membantu petani mengidentifikasi penyakit tanaman melalui foto.</p>
<blockquote>
<p>"Ini adalah hasil kerja keras tim selama berbulan-bulan. Kami bangga bisa mewakili kampus di tingkat nasional." - Ketua Tim</p>
</blockquote>
<h3>Anggota Tim</h3>
<ol>
<li>Andi Pratama (Ketua)</li>
<li>Budi Santoso</li>
<li>Citra Dewi</li>
<li>Dimas Kurniawan</li>
<li>Eva Safitri</li>
</ol>`,
        cover_image_url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800",
        status: "published",
        published_at: subtractDays(5),
        author_name: "Humas HMIF",
        created_at: subtractDays(5),
    },
    {
        id: "news-3",
        organization_id: "org-bem",
        title: "Pendaftaran Volunteer Bakti Sosial Dibuka",
        slug: "pendaftaran-volunteer-baksos",
        summary: "BEM membuka pendaftaran volunteer untuk kegiatan bakti sosial yang akan dilaksanakan bulan depan.",
        content: `<h2>Bakti Sosial BEM 2026</h2>
<p>Dalam rangka Dies Natalis kampus, BEM akan mengadakan kegiatan bakti sosial berskala besar di daerah sekitar kampus.</p>
<h2>Persyaratan Volunteer</h2>
<ul>
<li>Mahasiswa aktif semester 1-7</li>
<li>Bersedia mengikuti seluruh rangkaian kegiatan</li>
<li>Memiliki semangat volunteerisme tinggi</li>
<li>Dapat bekerja dalam tim</li>
</ul>
<p><strong>Deadline pendaftaran:</strong> 25 Januari 2026</p>
<p><a href="#">Daftar melalui form ini</a></p>`,
        cover_image_url: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800",
        status: "published",
        published_at: subtractDays(1),
        author_name: "Divisi Sosial BEM",
        created_at: subtractDays(1),
    },
    {
        id: "news-4",
        organization_id: "org-robotik",
        title: "UKM Robotika Siap Berkompetisi di Robot Wars 2026",
        slug: "ukm-robotika-robot-wars",
        summary: "Tim UKM Robotika akan membawa 3 robot untuk berkompetisi di ajang Robot Wars 2026.",
        content: `<h2>Persiapan Robot Wars 2026</h2>
<p>Setelah berbulan-bulan mempersiapkan diri, tim UKM Robotika kampus siap berkompetisi di ajang <strong>Robot Wars 2026</strong> yang akan diselenggarakan di Jakarta.</p>
<h2>Robot yang Dikompetisikan</h2>
<ol>
<li><strong>Robo-1 &quot;Garuda&quot;</strong> - Kategori Mini Sumo</li>
<li><strong>Robo-2 &quot;Elang&quot;</strong> - Kategori Line Follower</li>
<li><strong>Robo-3 &quot;Rajawali&quot;</strong> - Kategori Battle Bot</li>
</ol>
<p>Semoga tim bisa membawa pulang piala juara!</p>`,
        cover_image_url: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800",
        status: "published",
        published_at: subtractDays(7),
        author_name: "Humas UKM Robotika",
        created_at: subtractDays(8),
    },
    {
        id: "news-5",
        organization_id: "org-hmif",
        title: "Workshop Git dan GitHub untuk Mahasiswa Baru",
        slug: "workshop-git-github",
        summary: "HMIF mengadakan workshop gratis tentang version control menggunakan Git dan GitHub.",
        content: `<h2>Workshop Git & GitHub 101</h2>
<p>HMIF mengajak seluruh mahasiswa, khususnya mahasiswa baru, untuk mengikuti workshop gratis tentang penggunaan Git dan GitHub.</p>
<h3>Materi Workshop</h3>
<ul>
<li>Pengenalan Version Control</li>
<li>Instalasi dan Konfigurasi Git</li>
<li>Basic Git Commands</li>
<li>Branching dan Merging</li>
<li>Kolaborasi dengan GitHub</li>
</ul>
<h3>Jadwal</h3>
<p><strong>Sabtu, 1 Februari 2026 | 09:00 - 12:00 WIB</strong></p>
<p>📍 Lab Komputer Lt. 3</p>
<p><em>Kuota terbatas 30 peserta!</em></p>`,
        cover_image_url: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800",
        status: "published",
        published_at: subtractDays(4),
        author_name: "Divisi Akademik HMIF",
        created_at: subtractDays(4),
    },
]

// Get all published news (for global /news page)
export function getPublicNews(): NewsPost[] {
    return mockNews.filter((n) => n.status === "published")
}

// Get news by org ID (for /org/[orgId]/news page)
export function getNewsByOrgId(orgId: string): NewsPost[] {
    return mockNews.filter((n) => n.organization_id === orgId)
}
