import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import books from '../data/books.js'
import BookCard from '../components/BookCard.jsx'

export default function Home() {
  const featured = books[0]
  const authors = new Set(books.map(b => b.author)).size
  const average = (books.reduce((sum, b) => sum + b.rating, 0) / books.length).toFixed(1)
  return (
    <>
      <section className="hero">
        <div className="blob blob-a" /><div className="blob blob-b" />
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Racun Buku Nusantara</span>
            <h1 className="h-display" style={{ margin: '18px 0' }}>
              Baca lebih banyak,<br />hidup lebih <em>kaya</em>.
            </h1>
            <p className="lead">
              Koleksi {books.length} buku sastra Indonesia, dari Pramoedya hingga Dee Lestari.
              Dijelaskan singkat, jujur, dan siap bikin kamu menambah isi keranjang bacaan.
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 32, flexWrap: 'wrap' }}>
              <Link to="/buku" className="btn btn-primary">Jelajahi Koleksi <span className="arrow">→</span></Link>
              <Link to="/tentang" className="btn btn-ghost">Tentang Kami</Link>
            </div>
            <div className="stats-row">
              <div className="stat"><b>{books.length}</b><span>Buku Kurasi</span></div>
              <div className="stat"><b>{authors}</b><span>Penulis</span></div>
              <div className="stat"><b>{average}★</b><span>Rating Rata-rata</span></div>
            </div>
          </div>
          <Reveal>
            <div className="feature-card">
              <span className="tag">✨ Sorotan Minggu Ini</span>
              <img className="feature-cover" src={featured.cover} alt={`Sampul ${featured.title}`} />
              <h3 className="h-display" style={{ fontSize: '2rem', margin: '18px 0 10px' }}>{featured.title}</h3>
              <p style={{ opacity: .85 }}>{featured.description}</p>
              <p style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', marginTop: 20, opacity: .9 }}>
                “{featured.quotes[0]}”
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">Wajib Baca</span>
            <h2 className="h-display" style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', margin: '12px 0 30px' }}>
              Favorit para pembaca
            </h2>
          </Reveal>
          <div className="grid-cards">
            {books.slice(0, 4).map((b, i) => (
              <Reveal key={b.id} delay={i * 90}>
                <BookCard book={b} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
