import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <section className="notfound container">
      <h1 className="h-display">404</h1>
      <p className="lead" style={{ margin: '0 auto 30px' }}>
        Waduh, halaman ini tersesat di antara rak-rak buku. 📖💨
      </p>
      <button className="btn btn-primary" onClick={() => navigate('/')}>🏠 Bawa Saya Pulang</button>
    </section>
  )
}