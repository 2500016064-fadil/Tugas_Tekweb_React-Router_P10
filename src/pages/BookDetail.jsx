import { useParams, useNavigate, Link } from 'react-router-dom'
import books, { formatIDR } from '../data/books.js'
import { categoryOf, typeOf } from '../data/categories.js'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function BookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const book = books.find(b => b.id === Number(id))
  const { has, toggle } = useWishlist()

  if (!book) {
    return (
      <section className="notfound container">
        <h1>?</h1>
        <p className="lead" style={{ margin: '0 auto 24px' }}>Buku tidak ditemukan di rak kami.</p>
        <button className="btn btn-primary" onClick={() => navigate('/buku')}>← Kembali ke Katalog</button>
      </section>
    )
  }

  const wished = has(book.id)
  const related = books
    .filter(b => b.id !== book.id)
    .sort((a, b) =>
      (b.author === book.author) - (a.author === book.author) ||
      (categoryOf(b) === categoryOf(book)) - (categoryOf(a) === categoryOf(book)))
    .slice(0, 3)

  return (
    <section className="section container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Kembali</button>

      <div className="detail-grid">
        <div className="detail-cover" style={{ '--type': typeOf(book).color }}>
          <img className="detail-cover-image" src={book.cover} alt={`Sampul ${book.title}`} />
        </div>

        <div>
          <span className="eyebrow">{book.genre}</span>
          <h1 className="h-display" style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)', margin: '10px 0' }}>
            {book.title}
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--muted)' }}>oleh <b style={{ color: 'var(--ink)' }}>{book.author}</b></p>

          <div className="info-table">
            <div className="info-cell"><small>Tahun Terbit</small><b>{book.year}</b></div>
            <div className="info-cell"><small>Penerbit</small><b>{book.publisher}</b></div>
            <div className="info-cell"><small>Jumlah Halaman</small><b>{book.pages} hlm</b></div>
            <div className="info-cell"><small>Rating</small><b>★ {book.rating} / 5.0</b></div>
          </div>

          <p className="lead">{book.description}</p>

          {book.quotes[0] && <div className="quote-box">“{book.quotes[0]}”</div>}

          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--serif)', fontWeight: 900, fontSize: '2rem', color: 'var(--accent)' }}>
              {formatIDR(book.price)}
            </span>
            <button className={'btn ' + (wished ? 'btn-in-wish' : 'btn-primary')} onClick={() => toggle(book.id)}>
              {wished ? '✅ Tersimpan, klik untuk hapus' : '🛒 Masukkan Wishlist'}
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 70 }}>
        <h2 className="h-display" style={{ fontSize: '1.6rem', marginBottom: 24 }}>Mungkin kamu suka</h2>
        <div className="grid-cards">
          {related.map(b => (
            <Link key={b.id} to={`/buku/${b.id}`} className="book-card" style={{ padding: 18, flexDirection: 'row', alignItems: 'center', gap: 16 }}>
              <span className="related-cover-thumb">
                <img src={b.cover} alt="" />
              </span>
              <span>
                <b style={{ fontFamily: 'var(--serif)', display: 'block' }}>{b.title}</b>
                <small style={{ color: 'var(--muted)' }}>{b.author}</small>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}