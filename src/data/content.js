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
  nickname: 'Alifa Zahra Putri',

  // Konfigurasi WhatsApp (format internasional tanpa + atau spasi)
  whatsappNumber: '6287824058004',
  whatsappMessage: 'Hai Satya, aku sudah baca suratnya sampai habis... dan iya, aku mau kok.',

  // Konfigurasi musik latar opsional (taruh file di src/assets/music.mp3)
  music: {
    src: getMusicSrc(),
    pathLabel: 'src/assets/music.mp3',
    title: 'Lagu untuk Kamu',
  },

  // Layar pembuka (amplop interaktif)
  intro: {
    eyebrow: 'Ada surat kecil dari Satya',
    title: 'Untuk Alifa Zahra Putri',
    subtitle:
      'Halo, Alifa. Mungkin ini agak random dan beda dari biasanya, tapi luangin waktu sebentar buat buka surat ini ya.',
    buttonText: 'Buka Surat Ini',
  },

  // Bagian pembuka utama setelah amplop dibuka
  hero: {
    tag: 'Catatan kecil — Dari Satya',
    title: 'Belum Pernah Ketemu, Tapi Sudah Senyaman Ini',
    highlight: '',
    paragraphs: [
      'Jujur, awalnya aku sendiri nggak nyangka bakal bikin halaman kecil kayak gini. Kita memang belum pernah ketemu langsung, belum pernah duduk satu meja atau ngobrol tanpa layar di antara kita. Tapi anehnya, setiap kali kita teleponan, rasanya semua hal jadi lebih tenang. Cuma dari dengar suara kamu aja, hari yang tadinya capek bisa tiba-tiba kerasa lebih ringan. Jadi, anggap aja website ini cara sederhanaku buat bilang terima kasih sekaligus menyampaikan sesuatu yang selama ini cuma disimpan di kepala.',
    ],
    scrollHint: 'Scroll pelan-pelan ya',
  },

  // Hal-hal kecil yang disukai (5 kartu flip interaktif)
  reasons: {
    eyebrow: 'Tentang Kamu',
    title: 'Hal-hal kecil yang aku suka',
    subtitle: 'Coba ketuk masing-masing kartu di bawah ini ya.',
    items: [
      {
        id: 1,
        label: '01',
        frontTitle: 'Suara kamu',
        backText:
          'Nggak tahu kenapa, dengar suara kamu waktu teleponan itu selalu punya efek tenang sendiri. Rasanya kayak ada tempat istirahat sebentar di tengah hari yang ramai.',
      },
      {
        id: 2,
        label: '02',
        frontTitle: 'Cara kamu cerita',
        backText:
          'Hal-hal kecil dan random yang kamu ceritain selalu seru buat didengerin. Bahkan topik paling sederhana aja bisa jadi panjang kalau ngobrolnya sama kamu.',
      },
      {
        id: 3,
        label: '03',
        frontTitle: 'Tawa kamu',
        backText:
          'Ketawa kamu lewat telepon itu beneran nular. Kadang aku ikut senyum sendiri tanpa sadar, padahal cuma lewat layar HP.',
      },
      {
        id: 4,
        label: '04',
        frontTitle: 'Nyaman dari jauh',
        backText:
          'Nggak semua orang bisa bikin suasana seenak itu tanpa ketemu langsung. Sama kamu, bahkan diam sebentar di telepon pun nggak pernah kerasa canggung.',
      },
      {
        id: 5,
        label: '05',
        frontTitle: 'Bikin aku pengen ketemu beneran',
        backText:
          'Dari yang awalnya cuma suara, sekarang kamu jadi alasan kenapa aku mulai sering ngebayangin serunya nanti kalau akhirnya kita bisa ngobrol langsung.',
      },
    ],
  },

  // Galeri kenangan polaroid (taruh file foto di src/assets/photos/)
  gallery: {
    eyebrow: 'Galeri Kecil',
    title: 'Ruang kecil buat kenangan kita',
    subtitle: 'Ketuk polaroid-nya buat lihat lebih dekat.',
    items: [
      {
        id: 1,
        src: getPhotoSrc('foto-1.jpg'),
        filename: 'src/assets/photos/foto-1.jpg',
        caption: 'Bukti kalau obrolan kita selalu betah lama.',
        note: 'Nggak pernah terasa cepat kalau lagi ngobrol sama kamu.',
        date: '01',
        tilt: '-rotate-2',
        gradient: 'from-[#F6E2E5] via-[#F9ECEA] to-[#F3D2D7]',
      },
      {
        id: 2,
        src: getPhotoSrc('foto-2.jpg'),
        filename: 'src/assets/photos/foto-2.jpg',
        caption: 'Momen sederhana yang diam-diam paling sering ditunggu.',
        note: 'Cuma dengar suara kamu aja sudah cukup bikin tenang.',
        date: '02',
        tilt: 'rotate-2',
        gradient: 'from-[#F7ECE4] via-[#F6E2E5] to-[#EEDAD3]',
      },
      {
        id: 3,
        src: getPhotoSrc('foto-3.jpg'),
        filename: 'src/assets/photos/foto-3.jpg',
        caption: 'Masih kosong sekarang, tapi nanti bakal diisi foto pertama kita.',
        note: 'Tempat ini sengaja disimpan buat hari pertama kita ketemu.',
        date: '03',
        tilt: '-rotate-1',
        gradient: 'from-[#F4DFE2] via-[#FFF1EC] to-[#EBCBD0]',
      },
      {
        id: 4,
        src: getPhotoSrc('foto-4.jpg'),
        filename: 'src/assets/photos/foto-4.jpg',
        caption: 'Yang sekarang masih lewat suara, semoga habis ini bisa ketemu langsung.',
        note: 'Nggak sabar dengar suara kamu tanpa perantara layar HP.',
        date: '04',
        tilt: 'rotate-1',
        gradient: 'from-[#F8EFE8] via-[#F5DCE0] to-[#F1DDD5]',
      },
    ],
  },

  // Mini quiz santai (3 pertanyaan dengan respons manis)
  quiz: {
    eyebrow: 'Tebak-tebakan Santai',
    title: 'Sebelum lanjut, jawab kuis kecil dulu ya',
    subtitle: 'Nggak ada jawaban salah kok, pilih aja yang paling kamu rasa cocok.',
    questions: [
      {
        id: 1,
        question: 'Menurutmu, hal apa yang paling sering aku tunggu sebelum tidur?',
        options: [
          {
            label: 'Scroll medsos',
            response:
              'Jawabannya jelas dengerin suara kamu. Soalnya kalau sudah teleponan sama kamu, capek seharian rasanya langsung berkurang.',
          },
          {
            label: 'Teleponan sama kamu',
            response:
              'Jawabannya jelas dengerin suara kamu. Soalnya kalau sudah teleponan sama kamu, capek seharian rasanya langsung berkurang.',
          },
          {
            label: 'Nonton film',
            response:
              'Jawabannya jelas dengerin suara kamu. Soalnya kalau sudah teleponan sama kamu, capek seharian rasanya langsung berkurang.',
          },
        ],
      },
      {
        id: 2,
        question: 'Kira-kira gimana reaksiku pas telepon dari kamu masuk?',
        options: [
          {
            label: 'Biasa aja',
            response:
              'Nggak usah pura-pura, pasti langsung semangat lah. Nungguin kamu cerita aja sudah cukup bikin suasana hati naik.',
          },
          {
            label: 'Langsung semangat dan senyum sendiri',
            response:
              'Nggak usah pura-pura, pasti langsung semangat lah. Nungguin kamu cerita aja sudah cukup bikin suasana hati naik.',
          },
          {
            label: 'Pura-pura sibuk dulu',
            response:
              'Nggak usah pura-pura, pasti langsung semangat lah. Nungguin kamu cerita aja sudah cukup bikin suasana hati naik.',
          },
        ],
      },
      {
        id: 3,
        question: 'Satu hal yang paling aku pengen wujudin setelah ini?',
        options: [
          {
            label: 'Telepon lebih lama lagi',
            response:
              'Jelas pengen ketemu langsung. Biar nanti suara yang bikin aku nyaman ini nggak cuma kedengeran lewat speaker HP lagi.',
          },
          {
            label: 'Akhirnya bisa ketemu langsung sama kamu',
            response:
              'Jelas pengen ketemu langsung. Biar nanti suara yang bikin aku nyaman ini nggak cuma kedengeran lewat speaker HP lagi.',
          },
          {
            label: 'Main tebak-tebakan lagi',
            response:
              'Jelas pengen ketemu langsung. Biar nanti suara yang bikin aku nyaman ini nggak cuma kedengeran lewat speaker HP lagi.',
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
      'Aku nggak mau buru-buru atau maksa keadaan, tapi aku juga nggak mau terus pura-pura biasa aja padahal perasaanku sudah sampai di titik ini. Meski kita belum pernah ketemu langsung, semua obrolan dan waktu teleponan bareng kamu sudah cukup buat bikin aku yakin kalau kamu itu orang yang spesial. Suara kamu, cara kamu merespons, dan rasa nyaman yang kamu kasih dari jauh bikin aku pengen kenal kamu lebih dalam lagi, bukan cuma sebatas teman teleponan, tapi beneran jadi seseorang yang bisa nemenin hari-hari kamu.',
      'Kalau kamu ngerasa hal yang sama dan nggak keberatan mulai dari sini, mau nggak kita jalanin ini bareng sebagai pacar? Nggak apa-apa banget kalau kamu butuh waktu buat mikir atau pengen ketemu langsung dulu sebelum mutusin, aku beneran menghargai apa pun jawabanmu. Yang jelas, aku senang sekali bisa kenal kamu dan selalu nungguin suara kamu.',
    ],
    signature: 'Dengan tulus,',
    yesButton: 'Mau, yuk!',
    noButtonSteps: [
      'Mikir dulu ya',
      'Yakin nih?',
      'Nggak apa-apa, pelan-pelan aja',
      'Aku tunggu jawaban aslinya ya.',
    ],
    accepted: {
      title: 'Makasih banyak ya!',
      message:
        'Makasih banyak sudah mau kasih kesempatan buat kita. Rasanya lega banget akhirnya bisa bilang ini. Habis ini, ayo kita rencanain hari buat ketemu langsung ya, biar akhirnya aku bisa dengar suara kamu tanpa perantara HP. Kabari aku lewat WhatsApp ya.',
      whatsappButton: 'Balas lewat WhatsApp',
    },
  },
};
