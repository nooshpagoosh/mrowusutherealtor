import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

import Home from './pages/Home.jsx'
import Properties from './pages/Properties.jsx'
import PropertyDetail from './pages/PropertyDetail.jsx'
import Luxury from './pages/Luxury.jsx'
import HomeValuation from './pages/HomeValuation.jsx'
import Marketing from './pages/Marketing.jsx'
import NewConstruction from './pages/NewConstruction.jsx'
import About from './pages/About.jsx'
import ExploreVA from './pages/ExploreVA.jsx'
import ClientStories from './pages/ClientStories.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import Admin from './admin/Admin.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/admin')) return <Admin />

  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/buy" element={<Navigate to="/properties" replace />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetail />} />
          <Route path="/luxury" element={<Luxury />} />
          <Route path="/sell" element={<Navigate to="/contact" replace />} />
          <Route path="/home-valuation" element={<HomeValuation />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/neighborhoods" element={<Navigate to="/explore-va" replace />} />
          <Route path="/neighborhoods/:slug" element={<Navigate to="/explore-va" replace />} />
          <Route path="/new-construction" element={<NewConstruction />} />
          <Route path="/explore-va" element={<ExploreVA />} />
          <Route path="/about" element={<About />} />
          <Route path="/client-stories" element={<ClientStories />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-a-consultation" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
