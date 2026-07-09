import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import ReservasPage from './pages/ReservasPage.jsx'
import RastreaPage from './pages/RastreaPage.jsx'

/* Al cambiar de página se vuelve arriba; si la URL trae #ancla (ej. /#agenda
   desde otra página), se navega hasta esa sección cuando ya está montada. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/reservas" element={<ReservasPage />} />
          <Route path="/rastrea" element={<RastreaPage />} />
          <Route path="/rastrea/:codigo" element={<RastreaPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
