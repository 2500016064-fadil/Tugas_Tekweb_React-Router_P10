import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <h4>📚 BookShelf</h4>
            <p style={{ maxWidth: '34ch', fontSize: '.92rem' }}>
              Sudut kecil untuk racun buku nusantara. Dibangun sebagai tugas praktikum Teknologi Web, Pertemuan 10: React Router.
            </p>
          </div>
          <div>
            <h4>Navigasi</h4>
            <Link to="/">Beranda</Link>
            <Link to="/buku">Koleksi Buku</Link>
            <Link to="/tentang">Tentang</Link>
          </div>
          <div>
            <h4>Proyek</h4>
            <a href="https://github.com/2500016064-fadil/Tugas_Tekweb_React-Router_P10.git" target="_blank" rel="noreferrer">Kode di GitHub</a>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} BookShelf, Teknologi Web P10.</div>
      </div>
    </footer>
  )
}