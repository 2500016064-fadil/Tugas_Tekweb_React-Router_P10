import { NavLink } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext.jsx'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/buku', label: 'Koleksi Buku' },
  { to: '/tentang', label: 'Tentang' },
]

export default function Navbar() {
  const { count } = useWishlist()

  return (
    <header className="navbar">
      <nav className="container navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">📚</span>
          BookShelf
        </NavLink>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <ul className="nav-links">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Tombol wishlist dengan badge counter */}
          <NavLink to="/wishlist" className={({ isActive }) => 'wish-btn' + (isActive ? ' active' : '')} title="Wishlist saya">
            🛒
            {count > 0 && <span key={count} className="wish-badge">{count}</span>}
          </NavLink>
        </div>
      </nav>
    </header>
  )
}