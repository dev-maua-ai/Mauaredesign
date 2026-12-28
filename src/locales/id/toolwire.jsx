import shared from './shared.jsx';

export default {
  ...shared,
  hero: {
    oneWireFromYourAi: 'Satu kabel dari AI ke aplikasi Anda',
    oneWire: 'Satu kabel',
    fromYourAiToYour: 'dari AI ke aplikasi Anda',
    toolwirePlugsClaudeOrChatgpt:
      'Toolwire menghubungkan Claude atau ChatGPT ke aplikasi yang Anda pakai. Minta dengan kalimat biasa, dan pekerjaannya beres.',
    useToolwireNow: 'Pakai Toolwire',
    howItWorks: 'Cara kerjanya',
    exampleARequestInClaude:
      'Contoh: permintaan di Claude atau ChatGPT mengalir lewat kabel merah melalui Maua Toolwire ke HubSpot, Slack, Notion, Linear, atau Stripe, lalu jawabannya kembali.',
    yourAi: 'AI Anda',
  },
  ask: {
    thingsYouCanAskIt: (
      <>
        {'Yang bisa Anda '}
        <em className="hl">minta</em>
      </>
    ),
    writeItTheWayYou:
      'Tulis seperti bicara ke rekan kerja. Toolwire mencari aplikasi yang tepat dan AI Anda mengerjakan sisanya.',
    aPromptBarInWhich: 'Bar prompt tempat contoh permintaan diketik',
    turnYesterdaysSlackIntoA: 'Ubah isi Slack kemarin jadi daftar tugas.',
    appsUsed: 'Aplikasi dipakai',
    slackToToDoList: 'Slack jadi daftar tugas',
    prepareMeForMy14: 'Siapkan saya untuk rapat jam 14.00 tentang pelatihan AI.',
    prepareAMeeting: 'Siapkan rapat',
    whereIsTheLatestVersion: 'Di mana versi terbaru kebijakan AI kita?',
    findADocument: 'Cari dokumen',
    whichInvoicesAreStillOpen: 'Invoice mana yang belum dibayar?',
    openInvoices: 'Invoice terbuka',
  },
  apps: {
    plugInTheAppsYou: (
      <>
        {'Hubungkan aplikasi yang '}
        <em className="hl">sudah Anda pakai</em>
      </>
    ),
    youSignInOnceWith: 'Cukup masuk sekali dengan akun Anda. Tidak perlu memasang apa pun.',
    seeAll440Apps: 'Lihat 440+ aplikasi',
  },
  flow: {
    buildAProcessOnceAnd: (
      <>
        {'Buat proses sekali, lalu '}
        <em className="hl">biarkan berjalan</em>
      </>
    ),
    describeItInPlainText:
      'Jelaskan dengan teks biasa, isi kuesioner singkat, atau unggah gambar alur yang sudah Anda punya. Toolwire mengubahnya menjadi skill, supaya AI Anda mengerjakannya dengan cara yang sama setiap kali.',
    newMessageInNewClients: 'Pesan baru di #klien-baru',
    startsIt: 'Pemicu',
    listening: 'Menunggu…',
    theContractIsSigned: '“Kontrak sudah diteken!”',
    onlyWhenItSaysSigned: 'Hanya jika ada kata “diteken”',
    step1: 'Langkah 1',
    checkingTheMessage: 'Memeriksa pesan…',
    itSaysSigned: 'Ada kata “diteken”',
    createAClientPage: 'Buat halaman klien',
    step2: 'Langkah 2',
    writingThePage: 'Menulis halaman…',
    pageCreated: 'Halaman dibuat',
    createTheFirstTask: 'Buat tugas pertama',
    step3: 'Langkah 3',
    addingTheTask: 'Menambah tugas…',
    taskAdded: 'Tugas ditambahkan',
    updateTheContact: 'Perbarui kontak',
    step4: 'Langkah 4',
    updatingTheContact: 'Memperbarui kontak…',
    markedAsClient: 'Ditandai sebagai klien',
    postInTeam: 'Kirim ke #tim',
    step5: 'Langkah 5',
    tellingTheTeam: 'Memberi tahu tim…',
    postedInTeam: 'Terkirim ke #tim',
    runIt: 'Jalankan',
    exampleWhatHappensWhenA: 'Contoh: yang terjadi saat klien baru menandatangani kontrak.',
    byItselfItStartsWhen: (
      <>
        <strong>Otomatis.</strong>
        {' Mulai saat ada kejadian di salah satu aplikasi Anda, siang atau malam.'}
      </>
    ),
    whenYouSaySoAsk: (
      <>
        <strong>Saat Anda minta.</strong>
        {' Minta skill-nya di chat dengan AI Anda dan langsung berjalan.'}
      </>
    ),
  },
  chatRun: {
    yourAiRunsItFrom: (
      <>
        {'AI Anda menjalankannya dari '}
        <em className="hl">satu pesan</em>
      </>
    ),
    keepTheAssistantYouUse:
      'Tetap pakai asisten harian Anda. Bilang apa yang Anda butuhkan, dan semua aplikasi dikerjakan sekaligus.',
    exampleOnAPhoneOne:
      'Contoh: di ponsel, satu pesan memulai proses klien baru. Notion, Linear, HubSpot, dan Slack diperbarui satu per satu.',
    ready: 'Siap',
    creatingTheClientPage: 'Membuat halaman klien…',
    clientPageCreated: 'Halaman klien dibuat',
    addingTheFirstTask: 'Menambah tugas pertama…',
    firstTaskAdded: 'Tugas pertama dibuat',
    updatingTheContact: 'Memperbarui kontak…',
    markedAsClient: 'Ditandai sebagai klien',
    tellingTheTeam: 'Memberi tahu tim…',
    postedInTeam: 'Terkirim ke #tim',
    assistant: 'Asisten',
    ready2: (
      <>
        <i />
        Siap
      </>
    ),
    openingToolwire: (
      <>
        <i />
        Membuka Toolwire…
      </>
    ),
    usingToolwire: (
      <>
        <i />
        Memakai Toolwire
      </>
    ),
    whatAreWeWorkingOn: (
      <>
        Hari ini kita
        <br />
        kerjakan apa?
      </>
    ),
    aNewClientSignedRun: 'Klien baru sudah teken. Jalankan proses klien baru.',
    onIt: 'Siap, dikerjakan.',
    usingMauaToolwire: 'Memakai Maua Toolwire…',
    usingMauaToolwire2: 'Memakai Maua Toolwire',
    theNewClientIsSet: 'Klien baru sudah siap',
    fourAppsUpdatedYouCan: 'Empat aplikasi diperbarui. Setiap langkah bisa dicek di riwayat.',
    askAnything: 'Tanya apa saja',
  },
  getStarted: {
    plugInYourFirstApp: (
      <>
        {'Hubungkan aplikasi '}
        <em className="hl">pertama</em>
        {' Anda'}
      </>
    ),
    useToolwireNow: 'Pakai Toolwire',
    yourDataStaysOnServers: 'Data Anda tetap di server di Uni Eropa dan tidak pernah melatih AI.',
    ratherHaveUsSetIt: 'Lebih suka kami yang atur? Jadwalkan call 20 menit',
  },
  scenes: {
    postThisWeeksNewDeals: 'Kirim deal baru minggu ini ke #sales.',
    doneFourNewDealsFrom: 'Selesai. Empat deal baru dari HubSpot ada di #sales.',
    turnMyMeetingNotesInto: 'Ubah catatan rapat saya jadi tugas.',
    doneSixTasksFromNotion: 'Selesai. Enam tugas dari Notion ada di Linear.',
    whichInvoicesAreStillOpen: 'Invoice mana yang belum dibayar?',
    threeTheFirstIsDue: 'Tiga. Yang pertama jatuh tempo 5 Januari.',
    theContractIsSigned: '“Kontrak sudah diteken!”',
    lunchAtTwelve: '“Makan siang jam dua belas?”',
    itSaysSigned: 'Ada kata “diteken”',
    noMatchSoItStops: 'Tidak cocok, berhenti',
    aClientSignsFiveSteps: 'Klien menandatangani. Lima langkah berjalan tanpa disentuh siapa pun.',
    justAChatMessageThe: 'Hanya pesan biasa. Filter menghentikannya, dan tidak ada yang berjalan.',
    aNewClientSignedRun: 'Klien baru sudah teken. Jalankan proses klien baru.',
    askAnything: 'Tanya apa saja',
  },
};
