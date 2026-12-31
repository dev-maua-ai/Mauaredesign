import shared from './shared.jsx';

export default {
  ...shared,
  meta: {
    title: 'Pelatihan dan konsultasi AI | Maua',
    description:
      'Pelatihan AI untuk direksi, tim, dan seluruh organisasi. Kami juga jujur soal tugas yang sebaiknya tidak memakai AI.',
  },
  hero: {
    weTrainWhileWeBuild: 'Kami melatih sambil membangun',
    weTrain: (
      <>
        {'Kami '}
        <em className="hl">melatih</em>
      </>
    ),
    whileWeBuild: 'sambil membangun',
    weTrainCompaniesAndBoards:
      'Kami melatih perusahaan dan direksi soal AI, dan seluruh organisasi bersama mitra kami. Kami juga memberi saran di mana AI membantu, dan di mana tidak.',
    drawingOfAMeetingRoom:
      'Gambar ruang rapat. Empat rekan memakai AI untuk hal kecil: menyapa, menulis ulang satu email, membuat gambar kucing, dan menanyakan cuaca. Perempuan di tengah membiarkan AI-nya membaca permintaan, mengatur kunjungan, dan membagi tugas.',
    handleThisWeeksRequests: 'Urus permintaan minggu ini',
  },
  whoWeTrain: {
    whoWeTrain: (
      <>
        {'Siapa yang '}
        <em className="hl">kami latih</em>
      </>
    ),
    yourBoard: 'Direksi Anda',
    directorsPlayThroughTheDecisions:
      'Direksi memainkan keputusan yang dibawa AI ke meja mereka: apa yang diizinkan, apa yang dibayar, dan siapa yang menanggung risiko.',
    yourTeam: 'Tim Anda',
    aTeamOfTwoTo:
      'Tim beranggota dua sampai empat orang mulai dengan satu sesi, lalu punya dua belas minggu untuk menjalankan agent AI sendiri.',
    readThePaper: 'Baca paper-nya',
    yourWholeOrganisation: 'Seluruh organisasi Anda',
    everyoneLearnsToUseAi:
      'Semua orang belajar memakai AI dengan aman, lewat workshop dan pelatihan bersama mitra kami. Helden Inc. membuat permainan belajarnya.',
  },
  game: {
    drawingOfBoardMembersLeaning: 'Gambar para direksi mengelilingi permainan papan di meja rapat',
    itStartsWithAGame: (
      <>
        {'Mulainya dari '}
        <em className="hl">permainan</em>
      </>
    ),
    playOneSessionEveryoneSees: (
      <>
        <b>Main</b>Satu sesi. Semua melihat apa yang bisa dan tidak bisa dilakukan AI.
      </>
    ),
    buildThenYourOwnCases: (
      <>
        <b>Bangun</b>Lalu kasus Anda sendiri, ditemani developer.
      </>
    ),
    runAfterTwelveWeeksYour: (
      <>
        <b>Jalan</b>Setelah dua belas minggu, tim Anda menjalankan agent AI sendiri.
      </>
    ),
  },
  consultancy: {
    consultancy: 'Konsultasi',
    adviceOnPaperBeforeYou: 'Saran tertulis sebelum Anda membangun',
    notEveryTaskNeedsAi:
      'Tidak semua tugas butuh AI. Kami mempelajari cara kerja tim Anda dan menguji apa yang mungkin bersama tim kami di Haarlem, Bali, Malang, Solo, dan Kinshasa. Kami jujur bilang di mana AI sebaiknya tidak dipakai.',
    value: 'Manfaat',
    whichTasksCostYourTeam: 'Tugas mana yang paling menyita waktu tim Anda, dan mana yang siap untuk AI',
    risk: 'Risiko',
    whatTheAiActAnd: 'Apa yang diminta AI Act dan GDPR dari Anda, tugas demi tugas',
    control: 'Kendali',
    whoChecksWhoDecidesAnd: 'Siapa yang memeriksa, siapa yang memutuskan, dan apa yang dicatat',
    plan: 'Rencana',
    whereToStartWhatComes: 'Mulai dari mana, apa yang menyusul, dan apa yang sebaiknya dibiarkan',
    exampleOfAWrittenAdvice: 'Contoh saran tertulis',
    adviceNote: 'Nota saran',
    example: 'Contoh',
    question: 'Pertanyaan',
    whereCanAiHelpUs:
      'Di mana AI bisa membantu kami menangani permintaan perawatan, dan di mana sebaiknya tidak?',
    summariseIncomingRequests: 'Meringkas permintaan masuk',
    likelyNotHighRisk: 'Kemungkinan bukan risiko tinggi',
    startHereACaseWorker: 'Mulai dari sini. Petugas memeriksa setiap ringkasan.',
    draftRepliesToClients: 'Menyusun draf balasan ke klien',
    yesAPersonApprovesEach: 'Ya. Manusia menyetujui setiap balasan sebelum dikirim.',
    decideWhoGetsCare: 'Memutuskan siapa yang dapat perawatan',
    highRiskAnnexIii: 'Risiko tinggi, Lampiran III',
    noKeepThisDecisionWith:
      'Tidak. Biarkan manusia yang memutuskan. Aturan ketat berlaku mulai 2 Desember 2027.',
    arrangeFirst: 'Bereskan dulu',
    privacyAssessmentDpia: 'Penilaian privasi (DPIA)',
    processingAgreementDataInThe: 'Perjanjian pemrosesan, data di Uni Eropa',
    aiTrainingForEveryoneWho: 'Pelatihan AI untuk semua pemakainya',
    firstStep: 'Langkah pertama',
    tryTheSummariesWithOne: 'Coba ringkasannya dengan satu tim. Bandingkan dengan cara lama, lalu putuskan.',
    basedOnTheAiAct: 'Berdasarkan AI Act, Pasal 6 dan Lampiran III, serta GDPR, Pasal 35',
  },
  getStarted: {
    whereDoWeStart: (
      <>
        {'Mulai '}
        <em className="hl">dari mana?</em>
      </>
    ),
    tellUsInTwentyMinutes:
      'Ceritakan dalam dua puluh menit di mana tim Anda mentok. Anda dapat proposal untuk pelatihan, konsultasi, atau keduanya.',
    scheduleACall: 'Jadwalkan call',
    studentOrFromAUniversity: (
      <>
        {'Mahasiswa, atau dari universitas? '}
        <a href="hackathon-id.html">Lihat Maua Hackathon</a>
      </>
    ),
  },
  scenes: {
    hello: 'Halo?',
    helloHowCanIHelp: 'Halo! Ada yang bisa dibantu?',
    neverMind: 'Nggak jadi',
    okay: 'Oke!',
    writeAnEmail: 'Tulis email',
    shorter: 'Lebih pendek',
    willItRain: 'Bakal hujan?',
    probably: 'Mungkin.',
    andNow: 'Kalau sekarang?',
    stillProbably: 'Masih mungkin.',
    catInASuit: 'Kucing berjas',
    catInAHat: 'Kucing bertopi',
    catInShades: 'Kucing kacamata',
    reading14Requests: 'Membaca 14 permintaan…',
    writingTheCaseNotes: 'Menulis catatan kasus…',
    planningTheVisits: 'Mengatur kunjungan…',
    updatingTheContacts: 'Memperbarui kontak…',
    givingOutTheTasks: 'Membagi tugas…',
    all14HandledTwoNeed: '<strong>14 beres semua.</strong> Dua butuh keputusannya.',
    starting: 'Memulai…',
    hello2: 'Halo!',
    aiKnowledge: 'Pengetahuan AI',
    yourNotes: 'Catatan Anda',
    checkingYourNotes: 'Membaca catatan…',
    n3NotesUsed: '3 catatan dipakai',
    yourContacts: 'Kontak Anda',
    findingTheContact: 'Mencari kontak…',
    n2ContactsFound: '2 kontak ketemu',
    yourSchedule: 'Jadwal Anda',
    checkingTheTime: 'Mengecek waktu…',
    tomorrow1400: 'Besok, 14.00',
    yourPages: 'Halaman Anda',
    readingTheProjectPage: 'Membaca halaman proyek…',
    projectPageRead: 'Halaman proyek dibaca',
    meetingBriefing: 'Ringkasan rapat',
    writingTheBriefing: 'Menulis ringkasan…',
    briefingInYourFormat: 'Ringkasan format Anda',
    yourChannels: 'Channel Anda',
    tellingTheTeam: 'Memberi tahu tim…',
    postedInMeetings: 'Terkirim ke #rapat',
    usingMauaToolwireUsingMaua:
      '<div class="it"><div><div class="row"><img class="mk" src="img/maua-favicon.png" alt="" width="34" height="34"><span class="sw"><span></span><span>Memakai Maua Toolwire…</span><span>Memakai Maua Toolwire</span></span>',
    prepareMyMeetingWithThe: 'Siapkan rapat saya dengan pemerintah kota besok.',
    askAnything: 'Tanya apa saja',
    careIsStuckWhatNow: 'Perawatan buntu. Lalu?',
    postThisWeeksNewDeals: 'Kirim deal baru minggu ini ke #sales.',
    doneFourNewDealsFrom: 'Selesai. Empat deal baru dari HubSpot ada di #sales.',
    turnMyMeetingNotesInto: 'Ubah catatan rapat saya jadi tugas.',
    doneSixTasksFromNotion: 'Selesai. Enam tugas dari Notion ada di Linear.',
    whenIsMyNextMeeting: 'Kapan rapat saya berikutnya?',
    tomorrowAt1000Fifteen: 'Besok jam 10.00. Lima belas menit, online.',
  },
};
