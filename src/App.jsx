import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { ShortlistProvider } from './context/ShortlistContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { BackToTop, PageTransition, ProtectedRoute, ScrollProgress, ScrollToTop } from './components/Utility'
import { PageLoader } from './components/Feedback'

import Home from './pages/Home'
import Properties from './pages/Properties'
import PropertyDetails from './pages/PropertyDetails'
import Agents from './pages/Agents'
import AgentDetails from './pages/AgentDetails'
import { About, Services, Sell, Contact, FAQ, MortgagePage, Privacy, Terms } from './pages/Info'
import { Blog, BlogPost } from './pages/Blog'
import { Favorites, Compare } from './pages/Shortlist'
import { Login, Register, Dashboard } from './pages/Account'
import NotFound from './pages/NotFound'

const MapSearch = lazy(() => import('./pages/MapSearch'))
const Locations = lazy(() => import('./pages/Locations'))
const Admin = lazy(() => import('./pages/Admin'))

const hideChrome = ['/login', '/register']

function Shell() {
  const location = useLocation()
  const bare = hideChrome.includes(location.pathname)
  const fullMap = location.pathname === '/map'
  return (
    <>
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/properties" element={<Properties />} />
              <Route path="/properties/:slug" element={<PropertyDetails />} />
              <Route path="/map" element={<MapSearch />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/agents/:id" element={<AgentDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/sell" element={<Sell />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/mortgage-calculator" element={<MortgagePage />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute admin><Admin /></ProtectedRoute>} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </Suspense>
      {!bare && !fullMap && <Footer />}
      <BackToTop />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ShortlistProvider>
          <Shell />
          <Toaster position="top-center" toastOptions={{ style: { borderRadius: '999px', background: '#0a0f1c', color: '#fff', fontSize: '14px' } }} />
        </ShortlistProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
