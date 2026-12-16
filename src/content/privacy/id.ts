import type { PrivacyContent } from "./types";

// Indonesian. Formal "Anda" throughout, which is both the dominant register
// of the game's Indonesian translation and the norm for Indonesian legal
// text. Legal vocabulary follows the terms used in Indonesian GDPR notices,
// which the UU PDP shares: "pengendali data", "petugas perlindungan data",
// "dasar hukum", "kepentingan yang sah", "pelaksanaan perjanjian",
// "persetujuan", "kewajiban hukum", "otoritas pengawas", "klausul kontrak
// standar", and the rights of "akses", "perbaikan", "penghapusan",
// "pembatasan pemrosesan", "portabilitas data", "keberatan". Game terms
// follow the game: "pertempuran", "negara" for nation, "obrolan" for chat,
// "koin", "papan peringkat", "toko", "musim", "tayangan ulang" for replay;
// "Battle Pass" stays untranslated, as in the game. Mutes are "pembisuan",
// bans "pemblokiran".
export const id: PrivacyContent = {
  lang: "id",
  label: "Bahasa Indonesia",
  pageTitle: "Kebijakan Privasi | Geofast: Battle of Nations",
  metaDescription:
    "Data apa yang dikumpulkan Geofast: Battle of Nations, bagaimana data itu digunakan, dengan siapa dibagikan, dan cara meminta penghapusan.",
  gameName: "Geofast: Battle of Nations",
  policyName: "Kebijakan Privasi",
  lastUpdated: "Terakhir diperbarui: 16 Desember 2026",
  sectionsLabel: "Bagian",
  languageLabel: "Bahasa",
  legalBasisLabel: "Dasar hukum:",
  contact: {
    line: "Ada pertanyaan? Tanyakan di Discord. Permintaan terkait data Anda: kirimkan email kepada kami.",
    discord: "Tanya di Discord",
    back: "Kembali ke Geofast Games",
  },
  sections: [
    {
      id: "who-we-are",
      title: "Siapa kami",
      blocks: [
        {
          type: "p",
          text: "Geofast Games adalah studio gim independen yang berbasis di Belgia. Kami membuat *Geofast: Battle of Nations* dan mengelola situs web ini. Kami adalah pengendali data untuk data pribadi yang diuraikan dalam kebijakan ini: kami yang menentukan apa yang dikumpulkan dan untuk apa.",
        },
        {
          type: "p",
          text: "Anda dapat menghubungi kami di [contact@geofastgames.com](mailto:contact@geofastgames.com). Kami adalah studio beranggotakan dua orang dan belum menunjuk petugas perlindungan data; alamat yang sama menjangkau orang-orang yang bertanggung jawab atas data Anda.",
        },
        {
          type: "p",
          text: "Kebijakan ini mencakup gim di iOS dan Android, situs web geofastgames.com, serta apa yang kami lakukan dengan data Anda saat Anda membeli di toko web Geofast. Kebijakan ini tidak mencakup Discord, App Store, Google Play, Xsolla (yang menjalankan toko web dan halaman pembayarannya), atau layanan lain yang Anda gunakan bersama gim; masing-masing memiliki kebijakan sendiri, yang tautannya diberikan di tempat layanan itu disebut.",
        },
      ],
    },
    {
      id: "at-a-glance",
      title: "Sekilas",
      blocks: [
        {
          type: "table",
          head: ["Apa", "Mengapa", "Berapa lama"],
          rows: [
            [
              "Akun: pengenal perangkat, nama pengguna Anda, dan, jika Anda memilihnya, alamat email dengan kata sandi atau masuk dengan Google atau Apple",
              "Untuk menjalankan akun Anda dan memungkinkan Anda bermain daring",
              "Sampai Anda menghapus akun; kami tidak menghapus akun yang tidak aktif",
            ],
            [
              "Permainan: pertandingan, peringkat, item, konfirmasi pembelian",
              "Untuk menjalankan gim, papan peringkat, dan inventaris Anda",
              "Sampai Anda menghapus akun; tayangan ulang pertempuran 7 hari, lalu diarsipkan",
            ],
            [
              "Pesan obrolan",
              "Untuk menyampaikannya dan memoderasi penyalahgunaan",
              "Obrolan pertempuran 30 hari, lalu dihapus; obrolan lainnya 90 hari, lalu diarsipkan",
            ],
            [
              "Alamat IP, pengenal perangkat, model ponsel",
              "Untuk mendeteksi kecurangan, persekongkolan, dan berbagi akun, menerapkan aturan satu perangkat pada edisi Perang Dunia, serta menegakkan pemblokiran",
              "Catatan pertandingan 30 hari dan catatan peluncuran pertama 90 hari, lalu diarsipkan; catatan login 90 hari, lalu dihapus; catatan pembuatan akun satu tahun, lalu dihapus; pengenal perangkat tetap melekat pada akun Anda; catatan pemblokiran tetap ada sampai kami mencabut pemblokiran",
            ],
            [
              "Pesanan toko web: Kode Pemain, apa yang dibeli, harga, mata uang, negara, status pengembalian dana",
              "Untuk mengirimkan pembelian yang dilakukan di toko web dan membantu dalam dukungan",
              "Sampai Anda menghapus akun",
            ],
            [
              "Program kreator konten, jika Anda bergabung: akun media sosial yang Anda tautkan, video publik dan jumlah tayangannya, permintaan hadiah Anda, dan pesan Anda kepada staf kami",
              "Untuk memeriksa bahwa akun tersebut milik Anda, menghitung tayangan video Anda, menangani permintaan hadiah Anda, dan menjawab Anda",
              "Sampai Anda menghapus akun",
            ],
            [
              "Token notifikasi push",
              "Untuk mengirim notifikasi yang dapat Anda matikan",
              "Sampai token berhenti berfungsi (misalnya setelah Anda mencopot pemasangan) atau Anda menghapus akun",
            ],
            [
              "Peristiwa analitik tentang cara Anda bermain",
              "Untuk memahami pola permainan dan memperbaiki masalah",
              "400 hari, lalu diarsipkan",
            ],
            [
              "Pengenal iklan, dibaca oleh perangkat lunak Google AdMob",
              "Untuk memuat dan menampilkan iklan berhadiah yang dapat Anda pilih untuk ditonton",
              "Dikirim ke Google saat gim dimulai dan saat iklan dimuat; tidak kami simpan; kebijakan AdMob yang berlaku",
            ],
          ],
        },
        { type: "lead", text: "Empat hal yang perlu diketahui sebelum Anda membaca lebih lanjut" },
        {
          type: "ul",
          items: [
            "Obrolan tidak bersifat privat. Pesan disimpan hingga 30 hari (obrolan pertempuran) atau 90 hari (obrolan lainnya) agar moderator dapat meninjau laporan; setiap pesan melewati filter otomatis, dan ketika kami mengaktifkannya, pesan juga diklasifikasikan oleh layanan Gemini dari Google.",
            "Kami mencatat alamat IP Anda dan pengenal perangkat saat Anda login dan saat Anda bermain, untuk menangkap kecurangan dan berbagi akun serta membuat pemblokiran tetap berlaku.",
            "Server kami berada di Frankfurt, Jerman. Beberapa penyedia yang kami gunakan (Google, Apple, Xsolla, Discord, ScrapeCreators) memproses data di luar Uni Eropa.",
            "Catatan yang kedaluwarsa dari basis data aktif kami (obrolan selain obrolan pertempuran, catatan pertandingan, analitik, dan lainnya) diarsipkan di Frankfurt, bukan dihancurkan. Lihat “Berapa lama kami menyimpan data”.",
          ],
        },
      ],
    },
    {
      id: "account",
      title: "Akun Anda",
      blocks: [
        {
          type: "p",
          text: "Saat Anda pertama kali bermain daring, kami membuat akun untuk Anda dan menautkannya ke pengenal yang dibuat di perangkat Anda. Tidak ada hal lain yang diperlukan untuk bermain, dan Anda tidak pernah harus memberikan nama Anda kepada kami.",
        },
        {
          type: "p",
          text: "Anda memilih nama pengguna, yang dapat dilihat pemain lain. Selain itu, kami menyimpan apa yang dibutuhkan gim agar berfungsi untuk Anda: kemajuan Anda, pengaturan dan teman Anda, serta versi gim yang Anda gunakan.",
        },
        {
          type: "p",
          text: "Jika Anda ingin mempertahankan kemajuan di beberapa perangkat, Anda dapat menambahkan alamat email dengan kata sandi atau masuk dengan Google atau Apple. Kata sandi disimpan dalam bentuk hash, yang berarti kami tidak dapat membacanya. Dari Google atau Apple, kami hanya menerima apa yang diperlukan untuk menautkan akun, dan kami menggunakan alamat email Anda untuk mengamankan akun, mengatur ulang kata sandi, dan sesekali mengirimkan kabar tentang gim (lihat Kabar lewat email).",
        },
        {
          type: "p",
          text: "Pengenal perangkat diperlukan untuk bermain daring. Semua yang lain bersifat opsional.",
        },
        { type: "basis", text: "pelaksanaan perjanjian kami dengan Anda (penyediaan gim)." },
      ],
    },
    {
      id: "gameplay",
      title: "Permainan, kemajuan, dan pembelian",
      blocks: [
        {
          type: "p",
          text: "Untuk menjalankan pertempuran daring, papan peringkat, dan inventaris Anda, kami menyimpan kemajuan permainan Anda: hasil pertandingan, peringkat, item dan mata uang yang Anda miliki, serta kemajuan Anda dalam acara dan musim. Pertempuran terbaru Anda disimpan sebagai riwayat; tayangan ulang pertempuran keluar dari basis data aktif setelah 7 hari dan diarsipkan.",
        },
        {
          type: "p",
          text: "Pembayaran ditangani sepenuhnya oleh Google Play, App Store, atau, di toko web, Xsolla (lihat Pembelian di toko web). Kami tidak pernah melihat data kartu atau rekening bank Anda. Toko memberi tahu kami apa yang Anda beli, dan kami menyimpan konfirmasi itu serta, untuk Battle Pass, status langganan, agar kami dapat mengirimkan item, memulihkan pembelian, dan membantu dalam dukungan.",
        },
        {
          type: "basis",
          text: "pelaksanaan perjanjian kami dengan Anda. Catatan pembelian yang harus kami simpan untuk pembukuan disimpan berdasarkan kewajiban hukum kami.",
        },
      ],
    },
    {
      id: "webshop",
      title: "Pembelian di toko web",
      blocks: [
        {
          type: "p",
          text: "Di toko web Geofast, yang dijalankan oleh Xsolla, Anda memasukkan Kode Pemain alih-alih masuk ke akun. Xsolla mengirimkan kode tersebut kepada kami, dan kami menjawab apakah kode itu milik suatu akun dan, jika ya, dengan nama pengguna akun tersebut, yang ditampilkan toko web agar pembeli dapat memeriksanya. Hal ini juga terjadi saat seseorang membeli untuk Anda: siapa pun yang memiliki Kode Pemain Anda dapat melihat nama pengguna Anda, sebagaimana pemain lain sudah dapat melihatnya di dalam gim.",
        },
        {
          type: "p",
          text: "Xsolla menjual pembelian ini dan menangani pembayaran sebagai pengendali data independen, berdasarkan [kebijakan privasi](https://xsolla.com/privacypolicy) miliknya sendiri. Kami tidak pernah melihat data kartu atau rekening bank Anda. Setelah pembayaran, Xsolla memberi tahu kami Kode Pemain, apa yang dibeli, harga, mata uang dan negara, nomor pesanan dan transaksi, dan kemudian apakah pembayaran tersebut dikembalikan. Pesan-pesannya juga berisi alamat IP dan kode pos pembeli; kami tidak menyimpan data tersebut. Kami menyimpan catatan pesanan bersama akun tempat pesanan itu dikirimkan, agar kami dapat mengirimkan pembelian, membantu dalam dukungan, dan menangani pengembalian dana.",
        },
        {
          type: "basis",
          text: "pelaksanaan perjanjian kami dengan Anda (mengirimkan apa yang Anda beli); untuk pembelian yang dilakukan orang lain untuk Anda, kepentingan yang sah kami dalam mengirimkannya ke akun Anda.",
        },
      ],
    },
    {
      id: "chat",
      title: "Obrolan dan moderasi",
      blocks: [
        {
          type: "p",
          text: "Gim ini memiliki obrolan antarpemain. Pesan disampaikan kepada pemain lain di obrolan tersebut dan disimpan di server kami: obrolan di dalam pertempuran selama 30 hari, setelah itu dihapus; semua obrolan lainnya selama 90 hari, setelah itu diarsipkan (lihat “Berapa lama kami menyimpan data”). Kami menyimpannya agar moderator dapat menyelidiki laporan penyalahgunaan atau kecurangan. Setiap pencarian oleh moderator dicatat.",
        },
        {
          type: "p",
          text: "Moderasi bekerja dalam tiga langkah. Pertama, setiap pesan melewati filter otomatis di server kami (batas frekuensi, daftar kata, dan pola ujaran kebencian) sebelum disampaikan; pesan yang diblokir tidak pernah dikirim. Kedua, ketika kami mengaktifkannya, pesan yang telah disampaikan juga diklasifikasikan oleh layanan Gemini dari Google, yang menerima pesan tersebut dan pesan-pesan terbaru Anda di obrolan itu sebagai konteks. Nama pengguna diperiksa oleh Gemini saat Anda menetapkan atau mengubahnya. Pesan yang diklasifikasikan Gemini sebagai kasar dihapus dan pelanggaran dicatat. Ketiga, moderator manusia menindaklanjuti laporan.",
        },
        {
          type: "p",
          text: "Pelanggaran berujung pada peringatan dan pembisuan obrolan sementara, sebagaimana diatur dalam [Ketentuan Layanan](/termsofservice) kami. Catatan pelanggaran dan pembisuan Anda tetap ada di akun Anda agar perilaku yang berulang dapat dikenali. Langkah-langkah otomatis ini hanya memengaruhi kemampuan Anda untuk mengobrol. Jika Anda merasa suatu keputusan keliru, kirimkan email kepada kami atau tanyakan di Discord dan seseorang akan memeriksanya.",
        },
        {
          type: "p",
          text: "Jangan membagikan data pribadi di obrolan. Pemain lain dapat melihat apa yang Anda tulis.",
        },
        {
          type: "basis",
          text: "kepentingan kami yang sah untuk menjaga gim tetap aman dan adil bagi semua yang memainkannya.",
        },
      ],
    },
    {
      id: "fair-play",
      title: "Permainan adil dan keamanan",
      blocks: [
        {
          type: "p",
          text: "Kecurangan dalam gim kompetitif merusaknya bagi semua orang, jadi kami menyimpan sedikit data teknis untuk mendeteksinya dan membuat pemblokiran tetap berlaku:",
        },
        {
          type: "ul",
          items: [
            "Saat Anda pertama kali meluncurkan gim, kami mencatat pengenal perangkat, model ponsel, platform, dan alamat IP Anda, bersama langkah-langkah tutorial yang Anda selesaikan. Catatan ini keluar dari basis data aktif setelah 90 hari dan diarsipkan.",
            "Untuk setiap pertandingan daring, kami mencatat akun mana yang ikut serta, beserta pengenal perangkat dan alamat IP-nya. Pemeriksaan otomatis secara berkala menelusuri catatan terbaru untuk mencari pasangan pemain yang berada dalam pertandingan yang sama jauh lebih sering daripada yang dimungkinkan kebetulan. Staf kami juga menggunakan catatan ini untuk melihat apakah suatu akun dimainkan dari beberapa perangkat atau oleh beberapa orang, yang tidak diperbolehkan oleh Ketentuan kami. Catatan pertandingan keluar dari basis data aktif setelah 30 hari dan diarsipkan.",
            "Setiap kali akun Anda login, kami mencatat waktu, pengenal perangkat, model ponsel, platform, dan alamat IP Anda. Kami menggunakan catatan ini untuk menerapkan aturan satu perangkat pada edisi Perang Dunia yang diatur dalam Ketentuan kami, untuk melihat apakah suatu akun digunakan oleh lebih dari satu orang, dan untuk memeriksa permintaan pemindahan akun ke perangkat baru. Catatan ini dihapus setelah 90 hari.",
            "Saat sebuah akun dibuat, kami mencatat waktu dan pengenal perangkat tempat akun itu dibuat. Kami menggunakan catatan ini untuk membatasi jumlah akun baru yang dapat dibuat di satu perangkat. Catatan ini dihapus setelah satu tahun.",
            "Kecurangan yang terdeteksi berujung pada sanksi, hingga pemblokiran, sebagaimana diatur dalam [Ketentuan Layanan](/termsofservice) kami. Riwayat sanksi tetap ada di akun Anda, dan Anda dapat meminta seseorang meninjau sanksi apa pun.",
            "Pemblokiran perangkat juga memblokir akun baru dari perangkat tersebut. Catatan pemblokiran tidak memiliki tanggal berakhir; kami menghapusnya ketika peninjauan menunjukkan pemblokiran itu keliru.",
          ],
        },
        {
          type: "p",
          text: "Tindakan pertempuran itu sendiri divalidasi di server kami saat terjadi, yang tidak membutuhkan data apa pun di luar pertandingan itu sendiri. Kami tidak menggunakan alamat IP Anda untuk menentukan lokasi Anda. Saat Anda pertama kali bergabung, gim menyarankan sebuah negara berdasarkan pengaturan bahasa dan wilayah perangkat Anda; pembacaan itu terjadi di perangkat, dan Anda dapat memilih negara mana pun sebagai gantinya.",
        },
        {
          type: "basis",
          text: "kepentingan kami yang sah untuk mencegah kecurangan, penipuan, dan penyalahgunaan, serta menjaga keamanan layanan.",
        },
      ],
    },
    {
      id: "notifications",
      title: "Notifikasi push",
      blocks: [
        {
          type: "p",
          text: "Jika Anda mengizinkan notifikasi, perangkat Anda memberi kami token push, yang kami simpan dan gunakan untuk memberi tahu Anda tentang peristiwa dalam gim: hal-hal yang terjadi pada akun, teman, dan negara Anda, acara dan musim baru, serta pengingat jika Anda sudah lama tidak bermain.",
        },
        {
          type: "p",
          text: "Notifikasi disampaikan melalui Firebase Cloud Messaging (Google) di Android dan Apple Push Notification service di iOS. Anda dapat mematikannya kapan saja di pengaturan perangkat Anda, yang menghentikan penampilannya; token itu sendiri tetap ada sampai menjadi tidak valid (misalnya saat Anda mencopot pemasangan gim) atau Anda menghapus akun. Notifikasi yang telah disampaikan disimpan di sisi kami selama 30 hari, lalu diarsipkan.",
        },
        {
          type: "basis",
          text: "kepentingan kami yang sah untuk memberi Anda informasi tentang akun Anda dan gim yang Anda mainkan, dengan pilihan berhenti yang hanya butuh satu ketukan.",
        },
      ],
    },
    {
      id: "email-news",
      title: "Kabar lewat email",
      blocks: [
        {
          type: "p",
          text: "Jika akun Anda memiliki alamat email, kami dapat sesekali mengirimkan email tentang gim: apa yang baru, event dan musim, hadiah dan penawaran, serta pesan jika Anda sudah lama tidak bermain. Setiap email seperti ini memiliki tautan berhenti berlangganan yang berfungsi dengan satu klik, dan setelah Anda menggunakannya kami tidak mengirimkan kabar lagi. Email akun seperti pengaturan ulang kata sandi tidak terpengaruh.",
        },
        {
          type: "basis",
          text: "kepentingan kami yang sah untuk memberi Anda informasi tentang gim yang Anda mainkan, dengan pilihan berhenti berlangganan di setiap email.",
        },
      ],
    },
    {
      id: "ads",
      title: "Iklan berhadiah opsional",
      blocks: [
        {
          type: "p",
          text: "Gim ini tidak memiliki iklan paksa: tidak ada yang menyela pertempuran atau menu. Toko menawarkan iklan berhadiah yang hanya diputar saat Anda mengetuknya, dengan imbalan mata uang dalam gim.",
        },
        {
          type: "p",
          text: "Iklan disajikan oleh Google AdMob. Perangkat lunaknya merupakan bagian dari gim, dimulai bersamanya, dan memuat iklan di latar belakang agar ada yang siap jika Anda mengetuk. Pada saat itu, terlepas dari apakah Anda pernah menonton iklan atau tidak, AdMob menerima pengenal iklan Anda dan lokasi kasar yang diturunkan dari alamat IP Anda; jika Anda menonton iklan, juga cara Anda berinteraksi dengannya. Di iOS, sistem meminta izin Anda pada peluncuran pertama sebelum pengenal iklan digunakan untuk pelacakan; di Android, Anda dapat mengatur ulang atau menghapus pengenal iklan di pengaturan perangkat Anda. Google menjelaskan apa yang dilakukannya dengan data ini dalam [kebijakan privasinya](https://policies.google.com/privacy).",
        },
        {
          type: "basis",
          text: "persetujuan Anda, yang diberikan melalui izin dan pengaturan iklan perangkat Anda, yang dapat Anda tarik di sana kapan saja.",
        },
      ],
    },
    {
      id: "analytics",
      title: "Analitik",
      blocks: [
        {
          type: "p",
          text: "Untuk memahami bagaimana gim dimainkan dan menemukan masalah, gim mengirimkan peristiwa ke server kami sendiri: awal dan akhir sesi, pertempuran yang dimainkan dan diselesaikan, kemajuan tutorial, pembelian di toko, notifikasi yang dibuka, kesalahan, dan di Android, perujuk toko yang membawa Anda ke gim. Setiap peristiwa membawa pengenal akun, pengenal perangkat, platform, model ponsel, dan versi gim Anda. Kami tidak menggunakan Google Analytics, Firebase Analytics, atau layanan analitik pihak ketiga lainnya. Laporan kerusakan sampai kepada kami melalui Google Play dan App Store berdasarkan kebijakan mereka sendiri.",
        },
        {
          type: "p",
          text: "Peristiwa analitik disimpan selama 400 hari. Statistik yang diturunkan darinya tidak mengandung data pribadi dan disimpan tanpa batas waktu.",
        },
        {
          type: "basis",
          text: "kepentingan kami yang sah untuk meningkatkan gim dan menjaganya berjalan dengan baik.",
        },
      ],
    },
    {
      id: "creator-program",
      title: "Program kreator konten",
      blocks: [
        {
          type: "p",
          text: "Program kreator konten bersifat opsional. Jika Anda bergabung di Creator Hub dalam gim, kami menyimpan bahwa Anda bergabung dan akun media sosial yang Anda tautkan: platformnya (TikTok, YouTube, Instagram, Facebook, atau lainnya), nama akun, dan tautannya. Untuk memeriksa bahwa sebuah akun adalah milik Anda, kami membaca bio publiknya dan mencari Kode Pemain Anda di dalamnya. Teks bio yang kami baca hanya kami simpan jika kode itu tidak ada di dalamnya, agar Anda dan staf kami dapat melihat apa yang terbaca. Akun yang telah diverifikasi tetap dicadangkan untuk akun gim Anda, juga setelah Anda menghapusnya, sehingga tidak dapat digunakan pemain lain.",
        },
        {
          type: "p",
          text: "Untuk akun Anda yang telah diverifikasi, kami membaca daftar video publiknya dan menyimpan, untuk setiap video yang diunggah sejak 24 Januari 2026, pengenalnya, tautannya, tanggalnya, jumlah tayangan publiknya, serta apakah deskripsinya menyebut gim atau memuat #geofast. Kami hanya membaca apa yang bersifat publik dan tidak pernah meminta data masuk akun media sosial Anda. Pembacaan dilakukan melalui halaman publik platform, layanan API YouTube (berlaku [kebijakan privasi](https://policies.google.com/privacy) Google), dan sebuah layanan pembaca, ScrapeCreators, yang menerima nama atau tautan akun yang akan dibaca.",
        },
        {
          type: "p",
          text: "Saat Anda meminta hadiah, staf kami melihat nama pengguna Anda, akun Anda yang telah diverifikasi, tayangan yang terhitung, dan hadiah yang sudah Anda terima, lalu memutuskan. Anda juga dapat menulis kepada staf kami dari Creator Hub. Pesan Anda melewati filter otomatis yang sama seperti obrolan, dan pesan Anda serta jawaban staf kami diterjemahkan oleh layanan otomatis (Gemini dari Google), yang menerima teksnya. Permintaan dan pesan sampai kepada staf kami di saluran privat server Discord kami, berdasarkan [kebijakan privasi Discord](https://discord.com/privacy).",
        },
        {
          type: "p",
          text: "Pemain lain dapat melihat lencana kreator di profil Anda dan, bersamanya, akun Anda yang telah diverifikasi serta tayangan yang terhitung; sebuah tombol di Creator Hub menyembunyikan akun dan tayangan tersebut. Kami menyimpan data program kreator konten sampai Anda menghapus akun.",
        },
        {
          type: "basis",
          text: "pelaksanaan perjanjian kami dengan Anda (menjalankan program yang Anda pilih untuk ikuti) dan kepentingan kami yang sah untuk mencegah penyalahgunaan hadiahnya.",
        },
      ],
    },
    {
      id: "support",
      title: "Dukungan dan komunitas",
      blocks: [
        {
          type: "p",
          text: "Jika Anda mengirimkan email kepada kami, kami menyimpan percakapan itu selama waktu yang diperlukan untuk menanganinya.",
        },
        {
          type: "p",
          text: "Server Discord kami dijalankan di Discord berdasarkan [kebijakan privasi Discord](https://discord.com/privacy). Moderator di sana dapat melihat riwayat obrolan dalam gim untuk menangani laporan, sebagaimana diuraikan dalam bagian obrolan dan moderasi.",
        },
        {
          type: "basis",
          text: "pelaksanaan perjanjian kami dengan Anda (dukungan) dan kepentingan kami yang sah untuk menjalankan komunitas di sekitar gim.",
        },
      ],
    },
    {
      id: "sharing",
      title: "Dengan siapa kami membagikan data",
      blocks: [
        {
          type: "p",
          text: "Kami tidak menjual data pribadi dan tidak membagikannya kepada pialang data. Perusahaan di bawah ini memproses data atas nama kami atau menerimanya karena cara kerja gim:",
        },
        {
          type: "table",
          head: ["Penyedia", "Untuk apa", "Di mana"],
          rows: [
            ["DigitalOcean", "Hosting server gim dan basis data kami", "Frankfurt, Jerman"],
            [
              "Gcore",
              "Jaringan pengiriman konten yang membawa sebagian lalu lintas gim ke server kami; melihat alamat IP Anda saat transit",
              "Server tepi di seluruh dunia; perusahaan berbasis di Luksemburg",
            ],
            [
              "Google Cloud Storage",
              "Arsip catatan yang kedaluwarsa (lihat “Berapa lama kami menyimpan data”)",
              "Frankfurt, Jerman",
            ],
            [
              "Google (Gemini API)",
              "Klasifikasi nama pengguna dan, saat diaktifkan, pesan obrolan; penerjemahan pesan antara Anda dan staf kami dalam program kreator konten",
              "Seluruh dunia: Google tidak menjamin wilayah tertentu untuk API ini",
            ],
            ["Google AdMob", "Iklan berhadiah yang Anda pilih untuk ditonton", "Amerika Serikat"],
            ["Google Firebase Cloud Messaging", "Penyampaian notifikasi push di Android", "Amerika Serikat"],
            ["Apple Push Notification service", "Penyampaian notifikasi push di iOS", "Amerika Serikat"],
            ["Zoho Mail", "Email kami, termasuk email pengaturan ulang kata sandi", "Uni Eropa"],
            ["Zoho Campaigns", "Pengiriman email kabar tentang gim", "Uni Eropa"],
            [
              "Google Play dan App Store",
              "Masuk, pembayaran, langganan, dan laporan kerusakan",
              "Berdasarkan kebijakan mereka sendiri",
            ],
            [
              "Xsolla",
              "Penjual dan pemroses pembayaran toko web Geofast, sebagai pengendali data independen; menerima nama pengguna untuk Kode Pemain yang dimasukkan di sana",
              "Amerika Serikat dan negara lain, berdasarkan kebijakannya sendiri",
            ],
            [
              "Discord",
              "Saluran staf privat tempat permintaan dan pesan program kreator konten ditangani",
              "Amerika Serikat dan negara lain, berdasarkan kebijakannya sendiri",
            ],
            [
              "ScrapeCreators",
              "Membaca bio publik dan daftar video akun media sosial yang ditautkan dalam program kreator konten; menerima nama atau tautan akun",
              "Amerika Serikat",
            ],
          ],
        },
        {
          type: "p",
          text: "Masing-masing penyedia ini terikat kontrak untuk melindungi data Anda setidaknya sebaik yang diuraikan kebijakan ini dan untuk menggunakannya hanya untuk tujuan yang disebutkan. Pemain lain melihat nama pengguna Anda, profil dalam gim Anda, dan apa yang Anda tulis di obrolan. Kami mengungkapkan data kepada pihak berwenang hanya jika diwajibkan oleh hukum.",
        },
      ],
    },
    {
      id: "storage",
      title: "Di mana data Anda disimpan",
      blocks: [
        {
          type: "p",
          text: "Server, basis data, dan cadangan kami dihosting di Frankfurt, Jerman, dan arsip catatan kedaluwarsa kami berada di bucket Google Cloud Storage di kota yang sama. Data Anda tetap berada di Uni Eropa kecuali jika penyedia yang tercantum di atas memprosesnya di Amerika Serikat atau, untuk Gemini API, di mana pun Google menjalankannya. Untuk transfer tersebut, kami mengandalkan klausul kontrak standar Komisi Eropa dan, jika penyedia bersertifikasi, Kerangka Privasi Data UE-AS (Data Privacy Framework).",
        },
      ],
    },
    {
      id: "retention",
      title: "Berapa lama kami menyimpan data",
      blocks: [
        {
          type: "table",
          head: ["Data", "Disimpan selama"],
          rows: [
            ["Akun, kemajuan, inventaris, teman, konfirmasi pembelian, pesanan toko web", "Sampai Anda menghapus akun"],
            [
              "Program kreator konten: akun media sosial yang ditautkan, video dan jumlah tayangan, permintaan hadiah, pesan",
              "Sampai Anda menghapus akun",
            ],
            [
              "Riwayat pelanggaran dan pembisuan obrolan, riwayat sanksi persekongkolan",
              "Sepanjang masa akun (pembisuan itu sendiri bersifat sementara)",
            ],
            ["Pemblokiran perangkat", "Sampai kami mencabutnya"],
            ["Peristiwa analitik", "400 hari, lalu diarsipkan"],
            ["Obrolan selain obrolan pertempuran, termasuk pesan langsung", "90 hari, lalu diarsipkan"],
            [
              "Riwayat transaksi koin dan XP",
              "90 hari (riwayat XP: 90 hari setelah aktivitas terakhir Anda), lalu diarsipkan",
            ],
            ["Catatan peluncuran pertama dengan alamat IP dan model ponsel", "90 hari, lalu diarsipkan"],
            ["Catatan login dengan alamat IP, pengenal perangkat, dan model ponsel", "90 hari, lalu dihapus"],
            ["Catatan pembuatan akun dengan pengenal perangkat", "Satu tahun, lalu dihapus"],
            [
              "Permintaan untuk menghapus akun Anda, beserta tanggalnya",
              "Sampai akun dihapus 14 hari kemudian, atau sampai Anda memilih untuk mempertahankan akun",
            ],
            [
              "Catatan peserta per pertandingan dengan alamat IP dan pengenal perangkat",
              "30 hari, lalu diarsipkan",
            ],
            ["Notifikasi yang telah disampaikan, kemajuan harian", "30 hari, lalu diarsipkan"],
            ["Obrolan pertempuran", "30 hari, lalu dihapus"],
            ["Tayangan ulang pertempuran", "7 hari, lalu diarsipkan"],
            ["Peristiwa penelusuran toko", "3 hari, lalu dihapus"],
          ],
        },
        {
          type: "p",
          text: "Baris yang ditandai “lalu diarsipkan” disalin ke arsip di Frankfurt sebelum keluar dari basis data aktif. Kami menggunakan arsip untuk statistik dan untuk menyelidiki penyalahgunaan di masa lalu; aksesnya terbatas pada dua pengembang, dan tidak ada isinya yang dapat dijangkau dari gim. Kami menyimpan catatan yang diarsipkan selama diperlukan untuk tujuan tersebut dan menghapusnya ketika tidak lagi diperlukan.",
        },
        {
          type: "p",
          text: "Saat Anda menghapus akun di dalam gim, akun dihapus 14 hari setelah permintaan Anda, kecuali Anda masuk selama waktu itu dan memilih untuk mempertahankannya. Setelah akun Anda dihapus, kami menghapus data pribadi Anda dari sistem aktif dalam 30 hari. Kami menyimpan catatan yang secara hukum wajib kami simpan, seperti catatan pembelian untuk pembukuan, dan statistik yang tidak lagi mengidentifikasi Anda.",
        },
      ],
    },
    {
      id: "legal-bases",
      title: "Dasar hukum kami di satu tempat",
      blocks: [
        {
          type: "p",
          text: "Berdasarkan GDPR, kami memerlukan dasar hukum untuk setiap hal yang kami lakukan dengan data Anda. Dasar hukum kami adalah:",
        },
        {
          type: "ul",
          items: [
            "**Perjanjian**: menjalankan akun Anda, gim, pembelian Anda, dan dukungan. Tanpa data ini tidak ada gim yang dapat dimainkan.",
            "**Kepentingan yang sah**: mencegah kecurangan dan penyalahgunaan, memoderasi obrolan, menjaga keamanan layanan, memahami bagaimana gim dimainkan, dan memberi tahu Anda tentang akun Anda. Kepentingan kami adalah gim yang adil, aman, dan berfungsi; kami menjaga data seminimal dan sesingkat mungkin, dan Anda dapat mengajukan keberatan kapan saja.",
            "**Persetujuan**: iklan yang dipersonalisasi dalam iklan berhadiah, diberikan melalui pengaturan perangkat Anda dan dapat ditarik di sana.",
            "**Kewajiban hukum**: menyimpan catatan pembukuan dan menjawab permintaan yang sah dari pihak berwenang.",
          ],
        },
      ],
    },
    {
      id: "rights",
      title: "Hak Anda",
      blocks: [
        { type: "p", text: "Anda berhak untuk:" },
        {
          type: "ul",
          items: [
            "**Mengakses** data pribadi yang kami simpan tentang Anda dan mendapatkan salinannya.",
            "**Memperbaiki** data yang keliru.",
            "**Menghapus** akun dan data Anda.",
            "**Menerima** data Anda dalam format yang portabel dan dapat dibaca mesin.",
            "**Mengajukan keberatan** atas pemrosesan yang didasarkan pada kepentingan kami yang sah, dan **membatasi** pemrosesan sementara kami menelitinya.",
            "**Menarik persetujuan** untuk iklan kapan saja di pengaturan perangkat Anda, dan mematikan notifikasi dengan cara yang sama.",
          ],
        },
        {
          type: "p",
          text: "Untuk menggunakan hak Anda, kirimkan email ke [contact@geofastgames.com](mailto:contact@geofastgames.com) dari alamat yang tertaut ke akun Anda, atau jika akun Anda tidak memiliki email, beri tahu kami nama pengguna Anda dan kami akan memverifikasinya dari dalam gim. Permintaan penghapusan juga dapat dimulai dari [halaman penghapusan data](/datadeletion) kami. Kami menjawab dalam waktu satu bulan.",
        },
        {
          type: "p",
          text: "Jika Anda yakin kami menangani data Anda secara tidak sah, Anda dapat mengajukan pengaduan kepada Otoritas Perlindungan Data Belgia (Gegevensbeschermingsautoriteit / Autorité de protection des données), Rue de la Presse 35, 1000 Brussel, [dataprotectionauthority.be](https://www.dataprotectionauthority.be), atau kepada otoritas di negara tempat Anda tinggal.",
        },
      ],
    },
    {
      id: "children",
      title: "Anak-anak",
      blocks: [
        {
          type: "p",
          text: "*Geofast: Battle of Nations* tidak ditujukan untuk anak-anak di bawah 13 tahun, dan kami tidak dengan sengaja mengumpulkan data pribadi dari mereka. Di Belgia, 13 tahun adalah usia ketika Anda dapat memberikan persetujuan sendiri untuk layanan daring. Gim ini memiliki peringkat usia di setiap toko yang mencerminkan obrolan daring dan pembelian opsionalnya; orang tua dapat menggunakan kontrol orang tua di Google Play dan App Store untuk membatasi pembelian dan aplikasi yang dapat dipasang anak. Kontrol tersebut tidak mencakup toko web Geofast, tempat siapa pun yang mengetahui suatu Kode Pemain dapat membeli untuk akun tersebut.",
        },
        {
          type: "p",
          text: "Jika Anda yakin seorang anak di bawah 13 tahun memiliki akun, kirimkan email kepada kami dan kami akan menghapusnya.",
        },
      ],
    },
    {
      id: "security",
      title: "Keamanan",
      blocks: [
        {
          type: "p",
          text: "Semua lalu lintas antara gim, situs web ini, dan server kami dienkripsi (TLS). Kata sandi disimpan dalam bentuk hash. Basis data tidak dapat dijangkau dari internet. Akses ke server dan data terbatas pada dua pengembang; moderator melihat riwayat obrolan hanya melalui alat yang mencatat setiap pencarian. Tidak ada sistem yang sepenuhnya aman; jika kami mengetahui adanya pelanggaran yang memengaruhi data Anda, kami akan memberi tahu Anda dan otoritas sebagaimana diwajibkan oleh hukum.",
        },
      ],
    },
    {
      id: "website",
      title: "Situs web ini",
      blocks: [
        {
          type: "p",
          text: "geofastgames.com tidak memasang cookie dan tidak menggunakan skrip pelacakan atau analitik. Tiga hal keluar dari peramban Anda saat berkunjung: fon halaman dimuat dari Google Fonts, sehingga Google melihat alamat IP Anda; jumlah anggota Discord diambil dari API publik Discord; dan statistik langsung berasal dari server kami sendiri. Tautan ke toko aplikasi membawa tag kampanye agar kami dapat melihat bahwa suatu unduhan berasal dari situs ini, yang mengidentifikasi situs, bukan Anda. Toko web di shop.geofastgames.com dijalankan oleh Xsolla dan tidak tercakup dalam paragraf ini: kebijakan privasi dan kebijakan cookie Xsolla berlaku di sana.",
        },
        {
          type: "p",
          text: "Saat Anda mengirimkan saran, laporan bug, laporan terjemahan, atau laporan pemain kepada kami melalui formulir di situs ini, kami menyimpan apa yang Anda masukkan, tangkapan layar yang Anda lampirkan, waktunya, bahasa peramban Anda, dan alamat IP Anda dalam bentuk hash di server kami sendiri di UE. Kami menggunakannya untuk membaca dan menindaklanjuti pesan Anda serta untuk membatasi penyalahgunaan formulir. Nama pengguna dan alamat email Anda bersifat opsional; berikan hanya jika Anda ingin kami dapat membalas. Kiriman formulir dihapus setelah dua belas bulan.",
        },
      ],
    },
    {
      id: "changes",
      title: "Perubahan pada kebijakan ini",
      blocks: [
        {
          type: "p",
          text: "Ketika kami mengubah cara kami menangani data, kami memperbarui halaman ini dan tanggalnya, dan untuk perubahan yang signifikan kami memberi tahu Anda di dalam gim.",
        },
      ],
    },
  ],
};
