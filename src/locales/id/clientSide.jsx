import shared from './shared.jsx';

export default {
  ...shared,
  meta: {
    title: 'Dukungan dan pengembangan software | Maua',
    description:
      'Developer kami merawat software Anda: hosting, pembaruan keamanan, dukungan, dan satu agent baru tiap bulan.',
  },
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
    scheduleACall: 'Jadwalkan call',
    exampleAClientAsksAbout:
      'Contoh: klien bertanya soal serangan PHP lewat chat dan manusia memastikan website sudah diperbarui',
    mauaTeam: 'Tim Maua',
    yourExternalTeam: 'Tim eksternal Anda',
    newsSaysPhp2shellIsAttacking: 'Di berita ada serangan PHP2Shell. Website saya kena juga?',
    noWeUpdatedYourPhp: 'Tidak. PHP Anda sudah kami update 2 minggu lalu.',
    checkingYourVersion: 'Mengecek versi…',
    phpIsUpToDate: 'PHP sudah terbaru',
    checkingTheFix: 'Mengecek perbaikan…',
    php2shellFixInstalled: 'Perbaikan PHP2Shell terpasang',
    checkingForAttacks: 'Mengecek serangan…',
    noSignOfAttack: 'Tidak ada tanda serangan',
    youreSafeFromPhp2shell: 'Anda aman dari PHP2Shell.',
    ohWhatAReliefThank: 'Wah, lega banget. Makasih banyak ya! 😄',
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
    aColleagueChecksSomethingOn:
      'Developer memeriksa error di kode di samping dashboard dengan developer tools',
    oneMonthlyPrice: (
      <>
        <em className="hl">Satu harga</em>
        {' per bulan'}
      </>
    ),
    hostingAndSecurityUpdates: 'Hosting dan pembaruan keamanan',
    supportWithClearResponseTimes: 'Dukungan dengan waktu respons yang jelas',
    oneNewAgentEveryMonth: 'Satu agent baru setiap bulan',
    adviceOnLinksBetweenSystems: 'Saran tentang koneksi antarsistem, tugas, dan prompt',
    ifYouWantToBuild:
      'Kalau Anda ingin membangun lebih dari cakupan langganan, kami jadwalkan sprint tambahan. Kebanyakan langganan dimulai dengan tiga bulan, lalu berjalan per bulan.',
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
    wePutStorageAndContracts: 'Kami membereskan penyimpanan dan kontrak lalu menyalakan agent pertama Anda.',
    everyMonth: 'Setiap bulan',
    oneMoreAgentAndA: 'Satu agent lagi, dan orang yang bertanggung jawab atasnya.',
    ifYouStop: 'Kalau Anda berhenti',
    whatWeBuiltSpecificallyFor: 'Yang kami buat khusus untuk Anda tetap milik Anda.',
  },
};
