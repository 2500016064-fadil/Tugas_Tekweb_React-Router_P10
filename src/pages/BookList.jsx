import { useEffect, useMemo, useState } from 'react'
import BookCard from '../components/BookCard.jsx'
import books from '../data/books.js'
import { categories, categoryOf } from '../data/categories.js'

export default function BookList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('Semua')

  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(books)
      setLoading(false)
    }, 900)
    return () => clearTimeout(timer)
  }, [])

  const genres = ['Semua', ...categories]
  const filtered = useMemo(() => items.filter(b => {
    const q = query.toLowerCase()
    const matchQ = b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    const matchG = genre === 'Semua' || categoryOf(b) === genre
    return matchQ && matchG
  }), [items, query, genre])

  return (
    <section className="section container">
      <span className="eyebrow">Katalog</span>
      <h1 className="h-display" style={{ fontSize: 'clamp(2rem,4.5vw,3rem)', margin: '12px 0 8px' }}>
        Koleksi Buku
      </h1>
      <p className="lead" style={{ marginBottom: 34 }}>Cari judul atau penulis, lalu saring sesuai genre favoritmu.</p>

      <div className="toolbar">
        <div className="search-box">
          <span className="icon">🔍</span>
          <input placeholder="Cari judul atau penulis…" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        {genres.map(g => (
          <button key={g} className={'chip' + (genre === g ? ' on' : '')} onClick={() => setGenre(g)}>
            {g}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid-cards">
          {Array.from({ length: books.length }).map((_, i) => <div key={i} className="skeleton" />)}
        </div>
      ) : filtered.length ? (
        <div className="grid-cards">
          {filtered.map(b => <BookCard key={b.id} book={b} />)}
        </div>
      ) : (
        <p style={{ textAlign: 'center', padding: 60, color: 'var(--muted)' }}>
          😶 Tidak ada buku yang cocok dengan “{query}”.
        </p>
      )}
    </section>
  )
}