// Menggabungkan 17 genre menjadi 5 kategori
const groups = {
  'Sejarah': ['Fiksi Historis', 'Tragedi Klasik'],
  'Fiksi': ['Fiksi Inspiratif', 'Realisme Magis', 'Thriller Misteri', 'Fiksi Kontemporer', 'Drama Sosial'],
  'Romansa': ['Romansa', 'Romansa Remaja', 'Romansa Petualangan', 'Romansa Religi'],
  'Keluarga': ['Musik & Keluarga', 'Fiksi Keluarga', 'Drama Keluarga'],
  'Pengembangan Diri': ['Self-Healing', 'Pengembangan Diri', 'Psikologi Populer'],
}

export const categories = Object.keys(groups)
export const categoryOf = book => categories.find(c => groups[c].includes(book.genre))

// Warna dan ikon tiap kategori, seperti tipe Pokemon
const types = {
  'Sejarah': { color: '#f59e42', icon: '🔥' },
  'Fiksi': { color: '#4cc9f0', icon: '💧' },
  'Romansa': { color: '#ff6fae', icon: '💖' },
  'Keluarga': { color: '#6ee787', icon: '🌿' },
  'Pengembangan Diri': { color: '#ffd23f', icon: '⚡' },
}
export const typeOf = book => types[categoryOf(book)]
