// src/data/books.js

import bumiManusiaCover from '../assets/bumi-manusia.png'
import laskarPelangiCover from '../assets/laskar-pelangi.png'
import cantikItuLukaCover from '../assets/cantik-itu-luka.png'
import rapijaliCover from '../assets/rapijali.png'
import aromaKarsaCover from '../assets/aroma-karsa.png'
import samanCover from '../assets/saman.png'
import perahuKertasCover from '../assets/perahu-kertas.png'
import tenggelamnyaKapalCover from '../assets/tenggelamnya-kapal.png'
import seporsiMieAyamCover from '../assets/seporsi-mie-ayam.png'
import musimYangTakSempatCover from '../assets/musim-yang-tak-sempat.png'
import bukanKamuRumahnyaCover from '../assets/bukan-kamu-rumahnya.png'
import mdplCover from '../assets/mdpl.png'
import akuYangHilangCover from '../assets/aku-yang-hilang.png'
import ayahIniArahnyaCover from '../assets/ayah-ini-arahnya.png'
import lautBerceritaCover from '../assets/laut-bercerita.png'
import sisiTergelapSurgaCover from '../assets/sisi-tergelap-surga.png'
import rumahUntukAlieCover from '../assets/rumah-untuk-alie.png'
import lautTengahCover from '../assets/laut-tengah.png'
import takApaApaCover from '../assets/tak-apa-apa.png'
import negeriLimaMenaraCover from '../assets/negeri-lima-menara.png'

const books = [
  // ========== 8 BUKU DARI KODE LAMA ==========
  {
    id: 1,
    title: 'Bumi Manusia',
    author: 'Pramoedya Ananta Toer',
    year: 1980,
    publisher: 'Hasta Mitra',
    pages: 535,
    rating: 4.8,
    price: 98000,
    genre: 'Fiksi Historis',
    color: ['#7c2d12', '#ea580c'],
    emoji: '🌾',
    cover: bumiManusiaCover,
    description:
      'Kisah Minke, pemuda pribumi cerdas di masa kolonial Belanda, yang berjuang melawan ketidakadilan melalui pena dan cinta.',
    quotes: [
      'Seorang manusia adalah pemberani sejauh dia berjuang untuk kebahagiaan manusia lain.',
    ],
  },
  {
    id: 2,
    title: 'Laskar Pelangi',
    author: 'Andrea Hirata',
    year: 2005,
    publisher: 'Bentang Pustaka',
    pages: 534,
    rating: 4.6,
    price: 89000,
    genre: 'Fiksi Inspiratif',
    color: ['#0c4a6e', '#0ea5e9'],
    emoji: '⛅',
    cover: laskarPelangiCover,
    description:
      'Perjuangan sepuluh anak Belitung di sekolah Muhammadiyah yang miskin fasilitas namun kaya semangat dan mimpi.',
    quotes: [
      'Hiduplah penuh keberanian, niscaya kegagalan pun menjadi guru terbaik.',
    ],
  },
  {
    id: 3,
    title: 'Cantik Itu Luka',
    author: 'Eka Kurniawan',
    year: 2002,
    publisher: 'Gramedia Pustaka Utama',
    pages: 535,
    rating: 4.5,
    price: 105000,
    genre: 'Realisme Magis',
    color: ['#500724', '#be185d'],
    emoji: '🥀',
    cover: cantikItuLukaCover,
    description:
      'Epik gelap kota Halimunda dan dua bersaudara Dewi Ayu dan Klara, perpaduan surealisme, tragedi, dan satire sejarah Indonesia.',
    quotes: [],
  },
  {
    id: 4,
    title: 'Rapijali',
    author: 'Dee Lestari',
    year: 2021,
    publisher: 'Bentang Pustaka',
    pages: 412,
    rating: 4.7,
    price: 92000,
    genre: 'Musik & Keluarga',
    color: ['#1e1b4b', '#6366f1'],
    emoji: '🎻',
    cover: rapijaliCover,
    description:
      'Nadira bermimpi menjadi dalang cilik, namun ibunya menentang keras. Kisah tentang mimpi, tradisi, dan keberanian.',
    quotes: [
      'Selama kita masih hidup, jangan pernah berhenti bermimpi.',
    ],
  },
  {
    id: 5,
    title: 'Aroma Karsa',
    author: 'Dee Lestari',
    year: 2018,
    publisher: 'Bentang Pustaka',
    pages: 484,
    rating: 4.6,
    price: 110000,
    genre: 'Thriller Misteri',
    color: ['#14532d', '#65a30d'],
    emoji: '🌿',
    cover: aromaKarsaCover,
    description:
      'Jati, seorang peracik parfum, mencari aroma legendaris Kanthila Boleta yang membawanya pada petualangan penuh misteri.',
    quotes: [
      'Aroma adalah mesin waktu paling ampuh yang dimiliki manusia.',
    ],
  },
  {
    id: 6,
    title: 'Saman',
    author: 'Ayu Utami',
    year: 1998,
    publisher: 'Kepustakaan Populer Gramedia',
    pages: 176,
    rating: 4.3,
    price: 79000,
    genre: 'Fiksi Kontemporer',
    color: ['#450a0a', '#dc2626'],
    emoji: '🔥',
    cover: samanCover,
    description:
      'Kumpulan kisah pendek yang blak-blakan tentang tubuh, trauma, dan kebebasan perempuan.',
    quotes: [
      'Aku ingin mencintaimu dengan sederhana.',
    ],
  },
  {
    id: 7,
    title: 'Perahu Kertas',
    author: 'Dee Lestari',
    year: 2009,
    publisher: 'Bentang Pustaka',
    pages: 340,
    rating: 4.5,
    price: 85000,
    genre: 'Romansa',
    color: ['#701a75', '#a855f7'],
    emoji: '⛵',
    cover: perahuKertasCover,
    description:
      'Keenan dan Ekky, dua jiwa kreatif yang saling mencari lewat perahu kertas dan surat-surat penuh makna.',
    quotes: [
      'Cinta itu seperti hujan, kadang datang tanpa direncanakan.',
    ],
  },
  {
    id: 8,
    title: 'Tenggelamnya Kapal Van der Wijck',
    author: 'Hamka',
    year: 1938,
    publisher: 'Balai Pustaka',
    pages: 334,
    rating: 4.4,
    price: 75000,
    genre: 'Tragedi Klasik',
    color: ['#083344', '#06b6d4'],
    emoji: '🚢',
    cover: tenggelamnyaKapalCover,
    description:
      'Klasik sastra Melayu baru: cinta Zainuddin dan Hayati yang kandas oleh adat Minangkabau.',
    quotes: [
      'Adat bukan hanya dipakai, tetapi juga harus ditegakkan dengan keadilan.',
    ],
  },

  // ========== 12 BUKU BARU (POPULER 2024–2025) ==========
  {
    id: 9,
    title: 'Seporsi Mie Ayam Sebelum Mati',
    author: 'Brian Khrisna',
    year: 2025,
    publisher: 'Grasindo',
    pages: 280,
    rating: 4.9,
    price: 99000,
    genre: 'Fiksi Kontemporer',
    color: ['#7c2d12', '#f59e0b'],
    emoji: '🍜',
    cover: seporsiMieAyamCover,
    description:
      'Potret jujur perjuangan seseorang menghadapi depresi, dikemas dengan humor dan kehangatan. Seporsi mie ayam menjadi simbol harapan untuk terus melangkah.',
    quotes: [
      'Jangan mati dulu, mie ayam masih enak.',
    ],
  },
  {
    id: 10,
    title: 'Musim yang Tak Sempat Kita Miliki',
    author: 'Rintik Sedu',
    year: 2025,
    publisher: 'Gramedia Pustaka Utama',
    pages: 272,
    rating: 4.7,
    price: 105000,
    genre: 'Romansa Remaja',
    color: ['#4c1d95', '#a78bfa'],
    emoji: '🍂',
    cover: musimYangTakSempatCover,
    description:
      'Kegelisahan generasi Z: meromantisasi masa lalu, terjebak perasaan sendiri, dan dilema antara orang lama atau orang baru.',
    quotes: [
      'Kadang yang tak sempat kita miliki justru yang paling lama tinggal.',
    ],
  },
  {
    id: 11,
    title: 'Ternyata Bukan Kamu Rumahnya',
    author: 'selesaiindong',
    year: 2025,
    publisher: 'GagasMedia',
    pages: 200,
    rating: 4.6,
    price: 88000,
    genre: 'Self-Healing',
    color: ['#831843', '#fb7185'],
    emoji: '🏚️',
    cover: bukanKamuRumahnyaCover,
    description:
      'Dekonstruksi konsep "rumah" dalam hubungan. Buku ini memvalidasi perasaan tersesat setelah patah hati dan mengajak pulang ke diri sendiri.',
    quotes: [
      'Kesalahan terbesar kita adalah menitipkan kunci kebahagiaan di saku orang lain.',
    ],
  },
  {
    id: 12,
    title: '3726 mdpl',
    author: 'Nurwina Sari',
    year: 2024,
    publisher: 'Romancious',
    pages: 360,
    rating: 4.8,
    price: 95000,
    genre: 'Romansa Petualangan',
    color: ['#064e3b', '#34d399'],
    emoji: '🏔️',
    cover: mdplCover,
    description:
      'Kisah cinta Rangga dan Andini berlatar pendakian Gunung Rinjani. Mencetak rekor best seller dengan puluhan ribu eksemplar terjual dalam hitungan hari.',
    quotes: [
      'Cinta dan pendakian sama-sama mengajarkan kesabaran.',
    ],
  },
  {
    id: 13,
    title: 'Aku yang Sudah Lama Hilang',
    author: 'Nago Tejena',
    year: 2024,
    publisher: 'Gramedia Pustaka Utama',
    pages: 208,
    rating: 4.6,
    price: 89000,
    genre: 'Pengembangan Diri',
    color: ['#1e3a8a', '#60a5fa'],
    emoji: '🧭',
    cover: akuYangHilangCover,
    description:
      'Panduan menemukan kembali diri yang perlahan menghilang di tengah tuntutan kehidupan dewasa. Ditulis oleh psikolog klinis.',
    quotes: [
      'Kembali mendengarkan pikiran dan perasaan dari dalam diri.',
    ],
  },
  {
    id: 14,
    title: 'Ayah, Ini Arahnya ke Mana, Ya?',
    author: 'Khoirul Trian',
    year: 2024,
    publisher: 'Gramedia Pustaka Utama',
    pages: 240,
    rating: 4.7,
    price: 92000,
    genre: 'Fiksi Keluarga',
    color: ['#0c4a6e', '#38bdf8'],
    emoji: '🧭',
    cover: ayahIniArahnyaCover,
    description:
      'Novel tentang tema fatherless yang menyentuh banyak pembaca. Best seller dalam dua bulan dan segera diadaptasi ke layar lebar.',
    quotes: [
      'Arah pulang tak selalu tentang tempat, tapi tentang siapa yang menunggu.',
    ],
  },
  {
    id: 15,
    title: 'Laut Bercerita',
    author: 'Leila S. Chudori',
    year: 2017,
    publisher: 'Kepustakaan Populer Gramedia',
    pages: 379,
    rating: 4.9,
    price: 108000,
    genre: 'Fiksi Historis',
    color: ['#0f172a', '#3b82f6'],
    emoji: '🌊',
    cover: lautBerceritaCover,
    description:
      'Mega best seller nasional yang tetap di posisi teratas penjualan Gramedia hingga 2025. Kisah aktivis yang hilang di masa Orde Baru.',
    quotes: [
      'Laut tidak pernah lupa pada mereka yang pernah tenggelam di dalamnya.',
    ],
  },
  {
    id: 16,
    title: 'Sisi Tergelap Surga',
    author: 'Brian Khrisna',
    year: 2023,
    publisher: 'Gramedia Pustaka Utama',
    pages: 320,
    rating: 4.7,
    price: 98000,
    genre: 'Drama Sosial',
    color: ['#3b0764', '#c084fc'],
    emoji: '🌑',
    cover: sisiTergelapSurgaCover,
    description:
      'Mega best seller yang mencapai cetakan kesembilan pada Januari 2025. Mengangkat pelanggaran norma masyarakat dari sudut pandang yang jarang dibahas.',
    quotes: [
      'Surga tidak selalu terang, kadang sisi tergelapnya justru yang paling jujur.',
    ],
  },
  {
    id: 17,
    title: 'Rumah untuk Alie',
    author: 'Lenn Liu (Lota)',
    year: 2024,
    publisher: 'Gramedia Pustaka Utama',
    pages: 296,
    rating: 4.6,
    price: 96000,
    genre: 'Drama Keluarga',
    color: ['#713f12', '#facc15'],
    emoji: '🏠',
    cover: rumahUntukAlieCover,
    description:
      'Novel best seller yang diadaptasi ke layar lebar pada April 2025. Drama emosional tentang kehangatan keluarga dan pencarian tempat pulang.',
    quotes: [
      'Rumah adalah tempat di mana kamu tidak perlu menjelaskan dirimu.',
    ],
  },
  {
    id: 18,
    title: 'Laut Tengah',
    author: 'Berliana Kimberly',
    year: 2024,
    publisher: 'Romancious',
    pages: 352,
    rating: 4.5,
    price: 94000,
    genre: 'Romansa Religi',
    color: ['#134e4a', '#2dd4bf'],
    emoji: '🕌',
    cover: lautTengahCover,
    description:
      'Novel Wattpad populer yang diadaptasi menjadi film religi dengan pendekatan drama Korea, melibatkan produksi Indonesia dan Korea Selatan.',
    quotes: [
      'Di antara dua laut, ada doa yang tak pernah benar-benar tenggelam.',
    ],
  },
  {
    id: 19,
    title: 'Tak Apa-Apa Tak Sempurna',
    author: 'Brené Brown',
    year: 2024,
    publisher: 'Gramedia Pustaka Utama',
    pages: 240,
    rating: 4.5,
    price: 88000,
    genre: 'Psikologi Populer',
    color: ['#581c87', '#e879f9'],
    emoji: '💜',
    cover: takApaApaCover,
    description:
      'Edisi Indonesia dari The Gifts of Imperfection. Mengajak pembaca berhenti mencemaskan penilaian orang lain dan mulai mencintai diri apa adanya.',
    quotes: [
      'Tak apa-apa tak sempurna, yang penting jujur pada diri sendiri.',
    ],
  },
  {
    id: 20,
    title: 'Negeri 5 Menara (Edisi 2025)',
    author: 'Ahmad Fuadi',
    year: 2025,
    publisher: 'Gramedia Pustaka Utama',
    pages: 424,
    rating: 4.8,
    price: 149000,
    genre: 'Fiksi Inspiratif',
    color: ['#14532d', '#86efac'],
    emoji: '🕌',
    cover: negeriLimaMenaraCover,
    description:
      'Edisi baru 2025 dari novel legendaris tentang Alif dan lima sahabatnya di Pondok Madani. Kisah mimpi, doa, dan kerja keras yang tetap relevan.',
    quotes: [
      'Man jadda wajada, siapa yang bersungguh-sungguh, akan berhasil.',
    ],
  },
];

export const formatIDR = (n) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(n);

export default books;