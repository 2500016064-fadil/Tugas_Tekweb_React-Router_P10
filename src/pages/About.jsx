import Reveal from '../components/Reveal.jsx'

export default function About() {
  return (
    <section className="section container about-hero">
      <Reveal>
        <div className="avatar">👩‍💻</div>
        <span className="eyebrow" style={{ justifyContent: 'center' }}>Tentang Website</span>
        <h1 className="h-display" style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', margin: '14px 0' }}>
          Dibuat dengan ☕ & React Router
        </h1>
        <p className="lead" style={{ marginInline: 'auto' }}>
          BookShelf adalah proyek Tugas Praktikum Teknologi Web Pertemuan 10 bertema website multi-halaman
          dengan routing client-side. Nama saya <b>Fadhilah M Firdaus</b>, mahasiswa <b>Sistem Informasi</b>.
          Selamat membaca, semoga ketemu buku favorit berikutnya!
        </p>
      </Reveal>

      <Reveal delay={150}>
        <div className="tech-pills">
          {['React 19', 'React Router DOM', 'Vite', 'CSS Custom Properties', 'HashRouter'].map(t => <span key={t}>{t}</span>)}
        </div>
      </Reveal>

      <Reveal delay={250}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 20, marginTop: 56, textAlign: 'left' }}>
          {[
            ['🧭', 'Nested Routing', 'Layout Navbar + Footer dipakai semua halaman lewat <Outlet />.'],
            ['🔗', 'URL Params', 'Halaman detail dinamis: /buku/:id dengan useParams().'],
            ['⚡', 'SPA Experience', 'Tanpa reload, navigasi instan dengan useNavigate().'],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 18, padding: 24, boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '1.8rem' }}>{icon}</div>
              <h3 style={{ fontFamily: 'var(--serif)', margin: '10px 0 6px' }}>{title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '.9rem' }}>{desc}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}