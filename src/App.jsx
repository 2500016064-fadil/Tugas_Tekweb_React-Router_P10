import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import BookList from './pages/BookList.jsx'
import BookDetail from './pages/BookDetail.jsx'
import About from './pages/About.jsx'
import Wishlist from './pages/Wishlist.jsx'   // ⬅️ baru
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="buku" element={<BookList />} />
        <Route path="buku/:id" element={<BookDetail />} />
        <Route path="wishlist" element={<Wishlist />} />   {/* ⬅️ baru */}
        <Route path="tentang" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}