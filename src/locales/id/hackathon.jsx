import shared from './shared.jsx';
export default {
  ...shared,
  meta: {
    title: 'Maua Hackathon | Maua',
    description:
      'Kerjakan kasus nyata dari De Heus dan NOBI Learning. Brainstorming bersama timmu dan tunjukkan hasil pemikiran kalian kepada mereka.',
  },
  hero: {
    forWho: 'Untuk mahasiswa dan siswa SMK',
    intro:
      'Kerjakan kasus nyata dari De Heus dan NOBI Learning. Brainstorming bersama timmu dan tunjukkan hasil pemikiran kalian kepada mereka.',
    register: 'Daftarkan timmu',
    photo: 'Sekelompok mahasiswa dengan laptop',
  },
  day: {
    facts: [
      { label: 'Pendaftaran sampai', value: 'Jumat, 29 Januari 2027' },
      { label: 'Hari hackathon', value: 'Kamis, 4 Februari 2027, 08.00 sampai 16.00' },
      { label: 'Lokasi', value: 'MCC Malang (Malang Creative Center)' },
      { label: 'Tim', value: '2 sampai 4 orang, universitas dan SMK' },
    ],
    whatYouGet: 'Yang kamu dapat',
    benefits: [
      {
        title: 'Kasus nyata dari De Heus',
        text: 'Masalah yang sedang dihadapi De Heus, tentang kerja sama lintas budaya. Dibuka mulai 1 Februari.',
      },
      {
        title: 'Bicara langsung dengan klien',
        text: 'Timmu berdiskusi dengan De Heus dan NOBI Learning di sesi tanya jawab pada 4 Februari.',
      },
      {
        title: 'Mentoring untuk tim terbaik',
        text: 'Kandidat terbaik mendapat pendampingan seminggu dari tim Maua sebelum presentasi akhir.',
      },
      {
        title: 'Magang dan sertifikat',
        text: 'Pemenang mendapat tawaran magang. Setiap peserta mendapat sertifikat.',
      },
    ],
    timeline: 'Jadwal',
    steps: [
      { month: 'Des – Jan', days: '30–10', text: 'Persiapan: susun tim terbaikmu' },
      { month: 'Jan', days: '11–29', text: 'Daftar sebagai tim, satu formulir per tim' },
      { month: 'Feb', days: '1', text: 'Kasus dibuka' },
      { month: 'Feb', days: '1–3', text: 'Brainstorming dan mendalami masalah' },
      { month: 'Feb', days: '4', text: 'Hari hackathon dan tanya jawab' },
      { month: 'Feb', days: '18', text: 'Presentasi akhir dan pengumuman pemenang' },
    ],
  },
  register: {
    title: (
      <>
        {'Daftar '}
        <em>{'sekarang'}</em>
      </>
    ),
    intro:
      'Satu formulir per tim. Ketua tim mengisi untuk semua anggota. Pendaftaran ditutup Jumat, 29 Januari 2027.',
    team: 'Tim',
    teamName: 'Nama tim',
    school: 'Universitas atau sekolah',
    comeFrom: 'Kalian dari',
    choose: 'Pilih…',
    leader: 'Ketua tim',
    leaderNote: 'Kami menghubungi tim lewat data ini.',
    fullName: 'Nama lengkap',
    email: 'Email',
    programme: 'Jurusan',
    year: 'Semester atau kelas',
    years: [
      'Semester 1',
      'Semester 2',
      'Semester 3',
      'Semester 4',
      'Semester 5',
      'Semester 6',
      'Semester 7',
      'Semester 8',
      'Semester 9+',
      'Kelas 10',
      'Kelas 11',
      'Kelas 12',
    ],
    whatsapp: 'Nomor WhatsApp',
    member: 'Anggota tim',
    addMember: '+ Tambah anggota',
    skills: 'Keahlian dan motivasi',
    skillsNote: 'Centang semua keahlian yang ada di timmu.',
    skillList: [
      'Psikologi atau riset pengguna',
      'Game design',
      'Pemrograman',
      'Desain UI/UX',
      'Video dan konten',
      'Bisnis dan strategi',
      'Lainnya',
    ],
    portfolio: 'Link portofolio, GitHub, atau LinkedIn (opsional)',
    motivation: 'Kenapa timmu mau ikut?',
    consent: 'Persetujuan',
    consentData:
      'Kami setuju Maua, NOBI Learning, dan De Heus memakai data di formulir ini untuk hackathon ini.',
    consentPhotos: 'Kami setuju foto dan video acara dipakai untuk laporan dan publikasi.',
    send: 'Kirim pendaftaran',
    notConnected: 'Formulir pratinjau ini belum tersambung, jadi tidak ada yang terkirim. Daftar di',
  },
  faq: [
    { question: 'Apakah bayar?', answer: 'Tidak. Ikut serta gratis.' },
    {
      question: 'Berapa orang dalam satu tim?',
      answer: '2 sampai 4 orang. Ketua tim mendaftarkan semua anggota dalam satu formulir.',
    },
    {
      question: 'Harus berupa aplikasi?',
      answer:
        'Tidak harus. Hasilnya boleh aplikasi, gamified learning, AI agent, board game, atau yang lain, asalkan menyelesaikan kasusnya.',
    },
    {
      question: 'Ada anggota di bawah 18 tahun. Boleh?',
      answer: 'Boleh, dengan izin orang tua atau wali. Siswa SMK juga datang bersama guru pendamping.',
    },
    {
      question: 'Apakah harus hadir di MCC Malang?',
      answer: 'Ya. Semua anggota tim hadir pada Kamis, 4 Februari 2027, pukul 08.00 sampai 16.00.',
    },
    {
      question: 'Bagaimana penilaiannya?',
      answer:
        'Kriteria penilaian dibagikan bersama kasus pada 1 Februari, jadi setiap tim tahu sejak awal apa yang dinilai.',
    },
  ],
};
