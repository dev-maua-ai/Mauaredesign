import shared from './shared.jsx';
export default {
  ...shared,
  backToAllNews: 'Kembali ke semua berita',
  articles: {
    newsHackathon: {
      meta: {
        title: 'Hackathon bersama NOBI Learning dan De Heus | Maua',
        description:
          'Yang sedang dikerjakan tim kami di Belanda, Indonesia, dan Kongo, serta riset kami bersama universitas.',
      },
      title: (
        <>
          {'Hackathon bersama '}
          <em className="hl">{'NOBI Learning'}</em>
          {' dan De Heus'}
        </>
      ),
      date: 'Segera hadir',
      photo: 'Tangan, kertas, dan laptop di meja kerja',
      lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero sed cursus ante dapibus diam.',
      text: [
        'Sed nisi nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum praesent mauris, fusce nec tellus sed augue semper porta.',
        'Curabitur sodales ligula in libero. Sed dignissim lacinia nunc, curabitur tortor pellentesque nibh aenean quam.',
        'Sed nisi nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum praesent mauris, fusce nec tellus sed augue semper porta.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero sed cursus ante dapibus diam.',
      ],
    },
    newsStudentTest: {
      meta: {
        title: 'Mahasiswa memainkan game kami lebih dulu | Maua',
        description:
          'Di Universitas Muhammadiyah Malang, mahasiswa informatika menguji game sebelum klien memainkannya.',
      },
      title: (
        <>
          {'Mahasiswa memainkan '}
          <em className="hl">{'game kami'}</em>
          {' lebih dulu'}
        </>
      ),
      date: '23 November 2026, Malang',
      photo: 'Empat mahasiswa Universitas Muhammadiyah Malang mengerjakan puzzle di meja',
      lead: 'Di Universitas Muhammadiyah Malang, mahasiswa informatika menguji game sebelum klien memainkannya.',
      text: [
        'Kali ini empat dari mereka mengerjakan puzzle dengan kartu kertas dan ponsel.',
        'Sebuah game baru siap kalau bisa dimainkan orang yang tidak membuatnya. Karena itu mahasiswa mencobanya lebih dulu.',
        'Kami memperhatikan di mana pemain ragu, aturan mana yang dibaca dua kali, dan kapan mereka mulai berdiskusi.',
        'Masukan mereka langsung dipakai di versi berikutnya, sebelum klien melihatnya.',
      ],
    },
    newsSolo: {
      meta: {
        title: 'Berkunjung ke Universitas Sugeng Hartono | Maua',
        description: 'Tim kami berbincang dengan pihak universitas di Solo.',
      },
      title: (
        <>
          {'Berkunjung ke Universitas '}
          <em className="hl">{'Sugeng Hartono'}</em>
        </>
      ),
      date: '18 Juni 2026, Solo',
      photo: 'Tiga orang berbincang di sekitar laptop di Universitas Sugeng Hartono',
      lead: 'Tim kami berbincang dengan pihak universitas di Solo.',
      text: [
        'Solo adalah satu dari lima tempat Maua bekerja, selain Haarlem, Bali, Malang, dan Kinshasa.',
        'Riset yang baik dimulai dari duduk bersama dan mendengarkan.',
        'Kami membahas apa yang dipelajari mahasiswa, apa yang dibangun tim kami, dan di mana keduanya bertemu.',
        'Kunjungan seperti ini membantu mengubah obrolan pertama menjadi kerja bersama.',
      ],
    },
    newsFaculty: {
      meta: {
        title: 'Bersama Fakultas Teknik | Maua',
        description:
          'Kami bertemu pihak fakultas Universitas Muhammadiyah Malang dalam rangka uji coba game.',
      },
      title: (
        <>
          {'Bersama Fakultas '}
          <em className="hl">{'Teknik'}</em>
        </>
      ),
      date: '17 Juni 2026, Malang',
      photo: 'Foto bersama di depan Fakultas Teknik Universitas Muhammadiyah Malang',
      lead: 'Kami bertemu pihak fakultas Universitas Muhammadiyah Malang dalam rangka uji coba game.',
      text: [
        'Kami melakukan riset bersama universitas. Dari situ kami tahu apakah sebuah rencana bisa dibuat dan aman, sebelum kami membangunnya.',
        'Uji coba di satu meja menunjukkan lebih banyak daripada presentasi.',
        'Dosen membawa pertanyaan dari bidangnya, dan tim kami membawa sesuatu yang bisa dicoba.',
        'Bersama kami melihat apakah sebuah rencana bisa dijalankan dan aman sebelum dibangun.',
      ],
    },
  },
};
