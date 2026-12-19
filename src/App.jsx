import { Suspense, lazy, startTransition, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import WhatsAppButton from './components/WhatsAppButton'
import LampSwitch from './components/LampSwitch'
import { Link, scrollToId, usePath } from './router'
import { useRouteSeo } from './seo'
import { useProjects } from './lib/content'

// Admin code is only downloaded when someone opens /admin
const Admin = lazy(() => import('./admin/Admin'))

// Blog and the sections below the hero are separate chunks: blog readers skip the portfolio code and
// home visitors skip the blog code. A blog URL starts its download right away instead of after React renders.
const loadBlog = () => import('./components/Blog')
if (window.location.pathname.startsWith('/blog')) loadBlog()
const Blog = lazy(loadBlog)
const HomeSections = lazy(() => import('./components/HomeSections'))

// The animated background and custom cursor were removed in the monochrome redesign
// (components/Background.jsx and CustomCursor.jsx are kept but no longer loaded).

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[70] bg-white/70"
    />
  )
}

export default function App() {
  const path = usePath()
  const isBlog = path.startsWith('/blog')
  const isAdmin = path.startsWith('/admin')
  // Intro loader only on the first desktop home-page visit of a session, so it never delays
  // mobile users (slow CPUs), blog pages or repeat views
  const [loading, setLoading] = useState(() => {
    if (isAdmin || isBlog) return false
    if (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768) return false
    try {
      return !sessionStorage.getItem('intro-seen')
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!loading) return
    const t = setTimeout(() => {
      setLoading(false)
      try {
        sessionStorage.setItem('intro-seen', '1')
      } catch {}
    }, 1200)
    return () => clearTimeout(t)
  }, [])

  // Hero renders first; the sections below it render as a low-priority transition, which React
  // splits into small chunks instead of one long main-thread task
  const [showRest, setShowRest] = useState(false)
  const [sectionsReady, setSectionsReady] = useState(false)
  useEffect(() => {
    startTransition(() => setShowRest(true))
  }, [])

  // Opening /#projects directly: scroll once the lower sections exist
  useEffect(() => {
    if (!sectionsReady || isBlog || !window.location.hash) return
    requestAnimationFrame(() => scrollToId(window.location.hash.slice(1), 'instant'))
  }, [sectionsReady])

  // Light mode (lamp pull chain) belongs to the portfolio home page only: the blog keeps its own
  // light palette and the admin/404 pages stay dark. The CSS also limits it to laptop/desktop widths.
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'light'
    } catch {
      return false
    }
  })
  const onHomePage = !isBlog && !isAdmin && (path === '/' || path === '/index.html')
  useEffect(() => {
    document.documentElement.classList.toggle('theme-light', light && onHomePage)
  }, [light, onHomePage])
  const toggleLight = () => {
    const root = document.documentElement
    root.classList.add('theme-anim')
    setTimeout(() => root.classList.remove('theme-anim'), 650)
    setLight((v) => {
      try {
        localStorage.setItem('theme', v ? 'dark' : 'light')
      } catch {}
      return !v
    })
  }

  // Any other path is a 404 (Vercel serves 404.html for it with a real 404 status)
  const isHome = path === '/' || path === '/index.html'
  const isNotFound = !isHome && !isBlog && !isAdmin

  // Projects feed the home page's structured data (same cached request the Projects section uses)
  const { data: projects, loading: projectsLoading } = useProjects()
  useRouteSeo({ path: '/', projects }, isHome && !projectsLoading)
  useRouteSeo({ path, notFound: true }, isNotFound)

  if (isNotFound) {
    return (
      <main className="min-h-screen bg-tech-dark flex flex-col items-center justify-center text-center px-6">
        <p className="font-exo text-7xl md:text-8xl font-bold text-neon-blue">404</p>
        <h1 className="font-exo text-2xl md:text-3xl font-bold text-white mt-4">Page not found</h1>
        <p className="text-light-gray mt-3 max-w-md">This page doesn't exist or was moved. Try the homepage or the blog.</p>
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <Link to="/" className="px-6 py-3 rounded-full bg-neon-blue text-tech-dark font-semibold">Go to homepage</Link>
          <Link to="/blog" className="px-6 py-3 rounded-full glass text-white font-semibold hover:text-neon-blue transition-colors">Read the blog</Link>
        </div>
      </main>
    )
  }

  if (isAdmin) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<div className="min-h-screen bg-tech-dark" />}>
          <Admin path={path} />
        </Suspense>
      </MotionConfig>
    )
  }

  // The blog is its own light editorial site: no portfolio navbar, neon background, cursor or footer
  if (isBlog) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<div className="min-h-screen bg-paper" />}>
          <Blog path={path} />
        </Suspense>
      </MotionConfig>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>
      <div className="overflow-hidden supports-[overflow:clip]:overflow-clip grain relative">
        <ScrollProgress />
        <LampSwitch on={light} onToggle={toggleLight} />
        <Navbar path={path} sectionsReady={sectionsReady} />
        <main className="relative z-10 min-h-screen">
          <Hero ready={!loading} />
          {showRest && (
            <Suspense fallback={null}>
              <HomeSections onReady={() => setSectionsReady(true)} />
            </Suspense>
          )}
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  )
}
