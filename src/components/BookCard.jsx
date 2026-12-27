import { useNavigate } from 'react-router-dom'
import { formatIDR } from '../data/books.js'
import { categoryOf, typeOf } from '../data/categories.js'
import { useWishlist } from '../context/WishlistContext.jsx'

// Kartu miring mengikuti posisi mouse
function tilt(e) {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const box = el.getBoundingClientRect()
  const x = (e.clientX - box.left) / box.width
  const y = (e.clientY - box.top) / box.height
  el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`)
  el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`)
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
}

function reset(e) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

export default function BookCard({ book }) {
  const navigate = useNavigate()
  const { has, toggle } = useWishlist()
  const wished = has(book.id)
  const type = typeOf(book)
  const open = () => navigate(`/buku/${book.id}`)

  return (
    <article className="poke" style={{ '--type': type.color }} onPointerMove={tilt} onPointerLeave={reset} onClick={open}>
      <div className="poke-top">
        <span className="poke-type">{type.icon} {categoryOf(book)}</span>
        <span className="poke-hp">★ {book.rating}</span>
      </div>
      <div className="poke-art">
        <img src={book.cover} alt={`Sampul ${book.title}`} />
        <button
          className={'heart' + (wished ? ' on' : '')}
          onClick={e => { e.stopPropagation(); toggle(book.id) }}
          aria-label={wished ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}
        >
          {wished ? '❤️' : '🤍'}
        </button>
      </div>
      <h3 className="poke-title">{book.title}</h3>
      <p className="poke-author">{book.author}, {book.year}</p>
      <div className="poke-bottom">
        <b>{formatIDR(book.price)}</b>
        <button onClick={e => { e.stopPropagation(); open() }}>Lihat detail</button>
      </div>
    </article>
  )
}
