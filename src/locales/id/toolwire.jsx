import shared from './shared.jsx';

export default {
  ...shared,
  meta: {
    title: 'Toolwire | Hubungkan AI ke aplikasi Anda',
    description:
      'Toolwire menghubungkan Claude, ChatGPT, atau AI yang sudah Anda pakai ke Slack, Notion, HubSpot, dan aplikasi lain.',
  },
  hero: {
    oneWireFromYourAi: 'Satu kabel dari AI ke aplikasi Anda',
    oneWire: 'Satu kabel',
    fromYourAiToYour: 'dari AI ke aplikasi Anda',
    toolwirePlugsClaudeChatgpt:
      'Toolwire menghubungkan Claude, ChatGPT, atau AI yang biasa Anda pakai ke aplikasi Anda. Minta dengan kalimat biasa, dan pekerjaannya beres.',
    useToolwireNow: 'Pakai Toolwire',
    howItWorks: 'Cara kerjanya',
    exampleARequestInClaude:
      'Contoh: permintaan di Claude atau ChatGPT mengalir lewat kabel merah melalui Maua Toolwire ke HubSpot, Slack, Notion, Linear, atau Stripe, lalu jawabannya kembali.',
    yourAi: 'AI Anda',
  },
  why: {
    whyUseIt: (
      <>
        <em className="hl">Kenapa</em>
        {' memakainya?'}
      </>
    ),
    knowledge: 'Pengetahuan',
    rules: 'Aturan',
    skills: 'Skill',
    herAi: 'AI-nya',
    hisAi: 'AI-nya',
    youWorkAsOneTeam: 'Anda bekerja sebagai satu tim',
    everyonesAiUsesTheSame: 'AI semua orang memakai pengetahuan, aturan, dan skill perusahaan yang sama.',
    anotherAi: 'AI lain',
    apps: 'Aplikasi',
    youCanUseAnyAi: 'Anda bisa memakai AI apa saja',
    ifYouSwitchOrIf:
      'Kalau Anda berganti AI, atau AI-nya berubah, aplikasi, aturan, dan skill Anda tetap ada.',
    miaCanChangeRules: (
      <>
        Mia<small>Boleh ubah aturan</small>
        <i className="sg y" />
      </>
    ),
    samCanChangeRules: (
      <>
        Sam<small>Boleh ubah aturan</small>
        <i className="sg m" />
      </>
    ),
    anaCanChangeRules: (
      <>
        Ana<small>Boleh ubah aturan</small>
        <i className="sg" />
      </>
    ),
    miaGaveSamAccess: 'Mia memberi Sam akses',
    samChangedARule: 'Sam mengubah satu aturan',
    itHelpsYouStayCompliant: 'Membantu Anda tetap patuh aturan',
    youDecideWhoCanDo: 'Anda menentukan siapa boleh apa, dan bisa melihat siapa mengubah apa.',
    whatIsASkill: 'Apa itu skill?',
    itShowsYourAiHow:
      'Skill menunjukkan ke AI cara Anda mengerjakan sebuah tugas, misalnya menulis penawaran. Kami membuat skill pertama Anda dari jawaban kuesioner.',
  },
  safe: {
    howSafeIsIt: (
      <>
        {'Seberapa '}
        <em className="hl">aman</em>?
      </>
    ),
    youGetYourOwnPrivate: 'Anda mendapat server pribadi sendiri',
    toolwireRunsOnAVps: 'Toolwire berjalan di VPS, komputer online khusus untuk organisasi Anda.',
    weCantSeeYourChats: 'Kami tidak bisa melihat chat Anda',
    theyStayInClaudeOr: 'Chat tetap berada di Claude atau ChatGPT.',
    recordsAreDeletedAfter30: 'Catatan dihapus setelah 30 hari',
    toolwireOnlyRecordsTheActions: 'Toolwire hanya mencatat tindakan yang dilakukannya di aplikasi Anda.',
    youChooseWhichAppsTo: 'Anda memilih aplikasi yang dihubungkan',
    yourAssistantNeverSeesYour: 'Asisten Anda tidak pernah melihat kata sandi Anda.',
    toolwireActsWhenYouAsk: 'Toolwire bertindak saat Anda minta',
    anAutomationOnlyRunsAfter: 'Otomatisasi baru berjalan setelah seseorang di tim Anda mengaktifkannya.',
    yourChat: 'Chat Anda',
    weCantReadThis: 'Kami tidak bisa membacanya',
    yourServer: 'Server Anda',
    mailSent1002: (
      <>
        Email terkirim<small>10:02</small>
      </>
    ),
    eventAdded1015: (
      <>
        Acara ditambah<small>10:15</small>
      </>
    ),
    messagePosted1031: (
      <>
        Pesan terkirim<small>10:31</small>
      </>
    ),
    automation: 'Otomatisasi',
    onlyForYourOrganisation: 'Hanya untuk organisasi Anda',
    goneAfter30Days: 'Hilang setelah 30 hari',
    turnedOnByMia: 'Diaktifkan oleh Mia',
    password: 'Kata sandi ••••••',
    weDontSellYourData: 'Kami tidak menjual data Anda atau memakainya untuk melatih AI.',
    claudeOrChatgptDoesSee:
      'Claude atau ChatGPT tetap melihat hasil dari yang Anda minta, sesuai ketentuan Anda dengan mereka.',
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
    toolwireWorksWithSkills:
      'Di Toolwire ada skill. Skill bisa Anda tulis dengan teks biasa, lewat kuesioner singkat, atau dengan mengunggah gambar alur yang sudah Anda punya. Toolwire menyiapkannya, jadi AI Anda mengerjakannya dengan cara yang sama setiap kali.',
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
    toolwireRunsOnServersIn:
      'Toolwire berjalan di server di Uni Eropa. Untuk data yang Anda kirim ke penyedia AI Anda, berlaku ketentuan mereka.',
    ratherHaveUsSetIt: 'Lebih suka kami yang atur? Jadwalkan call',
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
