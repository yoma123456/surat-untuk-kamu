// ============================================================================
// DATA PERSONAL WEBSITE — EDIT SEMUA TEKS, FOTO, AUDIO & WHATSAPP DI SINI
// ============================================================================

// Loader aman untuk foto lokal di src/assets/photos/ (tidak akan error jika file belum ada)
const photoModules = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});

// Loader aman untuk audio lokal di src/assets/music.mp3 (tidak akan error jika file belum ada)
const audioModules = import.meta.glob('../assets/music.mp3', {
  eager: true,
  import: 'default',
});

const getPhotoSrc = (filename) => photoModules[`../assets/photos/${filename}`] || null;
const getMusicSrc = () => audioModules['../assets/music.mp3'] || null;

export const content = {
  // Identitas pengirim & penerima
  senderName: 'Satya',
  nickname: 'Kamu', // Ganti dengan nama panggilan kesayanganmu

  // Konfigurasi WhatsApp (format internasional tanpa + atau spasi)
  whatsappNumber: '6287824058004',
  whatsappMessage:
    'Hai Satya, aku sudah baca suratnya. Aku mau banget kok, kita jalanin bareng ya!',

  // Konfigurasi musik latar opsional (taruh file di src/assets/music.mp3)
  music: {
    src: getMusicSrc(),
    pathLabel: 'src/assets/music.mp3',
    title: 'Lagu untuk Kamu',
  },

  // Layar pembuka (amplop interaktif)
  intro: {
    eyebrow: 'Ada satu surat kecil',
    title: 'Untuk Kamu, dari Satya',
    subtitle: 'Dibaca pelan-pelan ya, nggak perlu buru-buru.',
    buttonText: 'Buka Surat Ini',
  },

  // Bagian pembuka utama setelah amplop dibuka
  hero: {
    tag: 'Catatan kecil — Edisi Spesial',
    title: 'Dari sekian banyak kebetulan, aku paling bersyukur bisa kenal',
    highlight: 'kamu.',
    paragraphs: [
      'Jujur, aku bukan tipe orang yang jago ngerangkai kata panjang-panjang secara langsung. Kadang malah bingung mau mulai dari mana kalau sudah ngobrol sama kamu.',
      'Jadi aku bikin halaman kecil ini, sederhana aja, supaya semua hal yang selama ini aku simpan bisa tersampaikan dengan hangat dan tanpa canggung.',
    ],
    scrollHint: 'Scroll pelan-pelan ya',
  },

  // Hal-hal kecil yang disukai (4–6 kartu flip interaktif)
  reasons: {
    eyebrow: 'Tentang Kamu',
    title: 'Hal-hal kecil yang selalu bikin aku senyum',
    subtitle: 'Coba ketuk masing-masing kartu di bawah ini ya.',
    items: [
      {
        id: 1,
        label: '01',
        frontTitle: 'Cara kamu bercerita',
        backText:
          'Entah itu cerita receh soal hari yang random atau hal serius, cara kamu ngejelasin lewat chat selalu seru banget buat dibaca.',
      },
      {
        id: 2,
        label: '02',
        frontTitle: 'Energi positifmu',
        backText:
          'Hari yang tadinya biasa aja bisa langsung terasa lebih ringan cuma gara-gara ngobrol sebentar sama kamu.',
      },
      {
        id: 3,
        label: '03',
        frontTitle: 'Perhatian yang nggak berisik',
        backText:
          'Hal-hal sederhana kayak nanya udah makan belum atau inget detail kecil yang aku ceritain, itu manis banget buat aku.',
      },
      {
        id: 4,
        label: '04',
        frontTitle: 'Nyaman apa adanya',
        backText:
          'Sama kamu, aku nggak perlu pura-pura jadi orang lain. Ngobrol santai tiap hari aja rasanya udah tenang.',
      },
      {
        id: 5,
        label: '05',
        frontTitle: 'Caramu melihat hal kecil',
        backText:
          'Kamu punya cara yang hangat buat menghargai hal-hal sederhana, dan itu tanpa sadar ikut nularin energi baik ke aku.',
      },
      {
        id: 6,
        label: '06',
        frontTitle: 'Kehadiranmu sendiri',
        backText:
          'Meski belum sempat ketemu langsung, hari-hariku belakangan ini jadi jauh lebih berwarna semenjak ada kamu di dalamnya.',
      },
    ],
  },

  // Mini quiz santai & romantis (sebelum pernyataan perasaan)
  quiz: {
    eyebrow: 'Tebak-tebakan Santai',
    title: 'Sebelum lanjut, jawab kuis kecil dulu ya',
    subtitle: 'Nggak ada jawaban salah kok, semuanya bonus senyum.',
    questions: [
      {
        id: 1,
        question: 'Nanti kalau akhirnya kita punya waktu buat ketemu pertama kali, kamu lebih pengin momen yang gimana?',
        options: [
          {
            label: 'Jalan santai sore sambil cerita apa aja yang belum sempat diceritain',
            response: 'Manis banget. Pasti rasanya hangat, kayak akhirnya halaman favorit yang cuma dibaca jadi nyata.',
          },
          {
            label: 'Makan malam tenang di tempat yang nyaman dan nggak terlalu ramai',
            response: 'Pilihan yang pas banget. Aku cuma pengin kita punya waktu buat saling kenal lebih dekat tanpa buru-buru.',
          },
          {
            label: 'Apa aja deh, yang penting akhirnya bisa ketemu langsung',
            response: 'Jujur, itu jawaban yang paling bikin aku senyum. Sama kok, aku juga nunggu hari itu.',
          },
        ],
      },
      {
        id: 2,
        question: 'Menurutmu, siapa yang paling sering senyum-senyum sendiri pas baca chat?',
        options: [
          {
            label: 'Pasti Satya dong',
            response: 'Ketahuan ya… iya deh aku ngaku, abisnya chat dari kamu selalu berhasil bikin senyum.',
          },
          {
            label: 'Kayaknya dua-duanya deh',
            response: 'Wah, kalau gitu berarti sinyalnya memang sudah nyambung nih hehe.',
          },
        ],
      },
      {
        id: 3,
        question: 'Pertanyaan terakhir: siap baca bagian yang paling jujur di bawah?',
        options: [
          {
            label: 'Siap banget',
            response: 'Tarik napas sebentar ya, terima kasih sudah sejauh ini membaca.',
          },
          {
            label: 'Agak deg-degan nih',
            response: 'Nggak usah deg-degan kok, ini nggak ada ujiannya. Baca santai aja ya.',
          },
        ],
      },
    ],
  },

  // Bagian inti pernyataan perasaan
  confession: {
    eyebrow: 'Dari Hati',
    title: 'Jadi, boleh aku jujur sedikit?',
    paragraphs: [
      'Setelah semua obrolan, tawa, dan momen kecil yang kita lewati belakangan ini, aku sadar satu hal: aku suka banget punya kamu di hari-hariku.',
      'Bukan cuma karena kamu menyenangkan, tapi karena aku merasa tenang dan nyaman jadi diri sendiri saat bareng kamu.',
      'Aku nggak mau buru-buru atau memaksa apa pun. Tapi kalau kamu juga merasa nyaman, mau nggak kita coba jalanin ini lebih dekat lagi—sebagai pacar?',
    ],
    signature: 'Dengan tulus,',
    yesButton: 'Mau, yuk!',
    noButtonSteps: [
      'Mikir dulu ya',
      'Yakin nih?',
      'Coba dipikir lagi ya hehe',
      'Pelan-pelan mikirnya nggak apa-apa',
      'Oke deh, aku tunggu jawaban aslinya',
    ],
    accepted: {
      title: 'Terima kasih banyak ya!',
      message:
        'Rasanya lega sekaligus senang banget. Terima kasih sudah mau kasih kesempatan buat kita jalanin ini bareng. Yuk, kita bikin banyak cerita manis setelah ini.',
      whatsappButton: 'Balas lewat WhatsApp',
    },
  },
};
