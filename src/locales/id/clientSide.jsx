import shared from './shared.jsx';

export default {
  ...shared,
  hero: {
    ourDevelopersWorkAsYour: 'Developer kami bekerja sebagai tim Anda',
    ourDevelopers: 'Developer kami',
    workAsYourTeam: (
      <>
        {'jadi '}
        <em className="hl">tim Anda</em>
      </>
    ),
    theyKeepBuildingReleaseNew: 'Mereka terus membangun, merilis versi baru, dan memperbaiki yang rusak.',
    planA20MinuteCall: 'Atur call 20 menit',
    exampleAClientReportsA:
      'Contoh: klien melaporkan masalah lewat chat, dijawab manusia, dan perbaikannya dirilis',
    mauaTeam: 'Tim Maua',
    yourExternalTeam: 'Tim eksternal Anda',
    theExportButtonDoesNothing: 'Tombol ekspor tidak berfungsi sejak tadi pagi.',
    thanksISeeItToo: 'Terima kasih, saya juga melihatnya. Saya kerjakan.',
    findingTheCause: 'Mencari penyebab…',
    causeFound: 'Penyebab ditemukan',
    testingInTheLab: 'Menguji di lab…',
    testedInTheLab: 'Lolos uji di lab',
    releasing: 'Merilis…',
    newVersionIsLive: 'Versi baru sudah rilis',
    fixedCanYouCheckIt: 'Sudah beres. Bisa dicek?',
    worksAgainThankYou: 'Sudah berfungsi, terima kasih!',
    message: 'Pesan',
    within4WorkingHours: 'Dalam 4 jam kerja',
    yourQuestion: 'Pertanyaan Anda',
    reading: 'Membaca…',
    aPersonAnswers: 'Dijawab manusia',
    usuallyWithin24Hours: 'Biasanya dalam 24 jam',
    smallJob: 'Tugas kecil',
    fixing: 'Memperbaiki…',
    smallJobDone: 'Tugas kecil selesai',
    allTheTime: 'Setiap saat',
    updatesAndSecurity: 'Pembaruan dan keamanan',
    updating: 'Memperbarui…',
    safeAndUpToDate: 'Aman dan terbaru',
  },
  whatYouGet: {
    aColleagueChecksSomethingOn: 'Seorang rekan memeriksa sesuatu di laptop di sofa',
    oneMonthlyPrice: (
      <>
        <em className="hl">Satu harga</em>
        {' per bulan'}
      </>
    ),
    hostingAndSecurityUpdates: 'Hosting dan pembaruan keamanan',
    supportUnderAnSlaThat: 'Dukungan dengan SLA yang cocok dengan cara kerja Anda',
    oneNewAgentEveryMonth: 'Satu agent baru setiap bulan',
    adviceOnLinksBetweenSystems: 'Saran tentang koneksi antarsistem, tugas, dan prompt',
    ifYouWantToBuild:
      'Kalau Anda ingin membangun lebih dari cakupan langganan, kami jadwalkan sprint tambahan. Langganan berjalan per bulan, minimal tiga bulan.',
  },
  price: {
    howWeStart: (
      <>
        {'Cara kami '}
        <em className="hl">mulai</em>
      </>
    ),
    theCall: 'Panggilan',
    in20MinutesWeMap:
      'Dalam 20 menit kami petakan di mana tim Anda tersendat. Anda mendapat proposal beserta harganya.',
    monthOne: 'Bulan pertama',
    wePutStorageAndContracts:
      'Kami membereskan penyimpanan dan kontrak lalu menyalakan agent pertama Anda. Jika setelah bulan pertama belum ada agent yang berjalan, bulan kedua gratis.',
    everyMonth: 'Setiap bulan',
    oneMoreAgentAndA: 'Satu agent lagi, dan orang yang bertanggung jawab atasnya.',
    ifYouStop: 'Kalau Anda berhenti',
    youKeepTheSoftwareThe: 'Software, data, dan konfigurasinya tetap milik Anda.',
  },
};
