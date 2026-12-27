import { useNavigate } from 'react-router-dom'
import books, { formatIDR } from '../data/books.js'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function Wishlist() {
  const { ids, remove, clear } = useWishlist()
  const navigate = useNavigate()
  const items = books.filter(b => ids.includes(b.id))
  const total = items.reduce((sum, b) => sum + b.price, 0)

  return (
    <section className="section container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Kembali</button>

      <div className="wish-head">
        <div>
          <span className="eyebrow">Daftar Incaran</span>
          <h1 className="h-display" style={{ fontSize: 'clamp(2rem,4.5vw,3rem)', margin: '10px 0 6px' }}>
            Wishlist Saya
          </h1>
          <p className="lead">{items.length} buku tersimpan di rak incaranmu.</p>
        </div>
        {items.length > 0 && (
          <button className="btn btn-ghost" onClick={clear}>🗑 Kosongkan Semua</button>
        )}
      </div>

      {items.length === 0 ? (
        /* Empty state yang ramah */
        <div className="wish-empty">
          <div className="wish-empty-icon">🛒💨</div>
          <h2 className="h-display" style={{ fontSize: '1.6rem', margin: '14px 0 8px' }}>Wishlist masih kosong</h2>
          <p className="lead" style={{ marginInline: 'auto', marginBottom: 26 }}>
            Yuk jelajahi katalog dan tekan tombol ❤ pada buku yang kamu incar.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/buku')}>
            Lihat Koleksi Buku <span className="arrow">→</span>
          </button>
        </div>
      ) : (
        <>
          <ul className="wish-list">
            {items.map(b => (
              <li key={b.id} className="wish-item">
                <button
                  className="wish-cover"
                  onClick={() => navigate(`/buku/${b.id}`)}
                  aria-label={`Lihat detail ${b.title}`}
                >
                  <img src={b.cover} alt="" />
                </button>
                <div className="wish-info">
                  <h3 className="card-title">{b.title}</h3>
                  <p className="card-author">{b.author} · {b.genre}</p>
                  <p style={{ fontWeight: 800, color: 'var(--accent)' }}>{formatIDR(b.price)}</p>
                </div>
                <div className="wish-actions">
                  <button className="btn btn-ghost" style={{ padding: '10px 18px' }} onClick={() => navigate(`/buku/${b.id}`)}>
                    Detail
                  </button>
                  <button className="wish-remove" onClick={() => remove(b.id)} title="Hapus dari wishlist">✕</button>
                </div>
              </li>
            ))}
          </ul>

          {/* Ringkasan harga ala keranjang belanja */}
          <div className="wish-summary">
            <div>
              <small>Total estimasi ({items.length} buku)</small>
              <b>{formatIDR(total)}</b>
            </div>
            <button className="btn btn-primary" onClick={() => alert(`🧾 Checkout simulasi!\nTotal: ${formatIDR(total)}`)}>
              Checkout (Simulasi) <span className="arrow">→</span>
            </button>
          </div>
        </>
      )}
    </section>
  )
}