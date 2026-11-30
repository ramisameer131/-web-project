import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import About from './pages/About'

function NotFound() {
  return <main className="container not-found"><h1>Page not found</h1><p>The page you are looking for does not exist.</p></main>
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} CineScope</span>
          <span>React SPA Prototype</span>
        </div>
      </footer>
    </>
  )
}