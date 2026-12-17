import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Nav } from './components/Layout.jsx'
import Home, { HomeBody } from './pages/Home.jsx'
import Story from './pages/Story.jsx'
import './styles.css'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function HomePage() {
  useEffect(() => { document.title = 'The Angel Feather by Tessa Dunn | Evangelos Press' }, [])
  return (
    <>
      <header className="stars"><Nav /><Home /></header>
      <HomeBody />
      <Footer />
    </>
  )
}

function StoryPage() {
  useEffect(() => { document.title = 'The True Story Behind The Angel Feather | Evangelos Press' }, [])
  return (
    <>
      <header className="stars"><Nav /></header>
      <Story />
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/story" element={<StoryPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
