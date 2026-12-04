import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { useCart } from '../../context/useCart'
import viteLogo from '../../assets/vite.svg'
import './Navbar.css'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const { basketRef, ringRef, totalCount, openDrawer } = useCart()

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const navEl = navRef.current
    if (!navEl) return

    const handleWheel = (e: WheelEvent) => {
      if (navEl.scrollWidth <= navEl.clientWidth) return
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        navEl.scrollLeft += e.deltaY
      }
    }

    navEl.addEventListener('wheel', handleWheel, { passive: false })
    return () => navEl.removeEventListener('wheel', handleWheel)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header className="navbar-header">
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        <img src={viteLogo} alt="Logo" className="logo-img" />
        <span className="logo-text">GSAP Play</span>
      </Link>

      <nav
        ref={navRef}
        className={`navbar-links ${isMenuOpen ? 'mobile-open' : ''}`}
        aria-label="Primary navigation"
      >
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          About
        </NavLink>
        <NavLink to="/follow" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          Mouse Follow
        </NavLink>
        <NavLink to="/follow-dynamic" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          Dynamic Follow
        </NavLink>
        <NavLink to="/hero" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          Hero Showcase
        </NavLink>
        <NavLink to="/panels" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          Horizontal Scroll
        </NavLink>
        <NavLink to="/scroll-boxes" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          Scroll Boxes
        </NavLink>
        <NavLink to="/scroll-smoother-parallax" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          Smoother Parallax
        </NavLink>
        <NavLink to="/add-to-basket" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          Add to Basket
        </NavLink>
        <NavLink to="/manto" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
          MANTO Rail
        </NavLink>
        <div className="mobile-only-action">
          <a href="https://github.com/MD-Kayesur/animation_with_GSAP" target="_blank" rel="noreferrer" className="github-btn" onClick={closeMenu}>
            GitHub
          </a>
        </div>
      </nav>

      <div className="navbar-actions">
        <button
          ref={basketRef}
          type="button"
          onClick={openDrawer}
          aria-label={`Open shopping cart (${totalCount} items)`}
          className="navbar-cart-box"
        >
          <span ref={ringRef} aria-hidden="true" className="navbar-cart-ring" />
          <BasketIcon />
          <AnimatePresence mode="popLayout">
            {totalCount > 0 && (
              <motion.span
                key={totalCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                className="navbar-cart-badge"
              >
                {totalCount}
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <a href="https://github.com/MD-Kayesur/animation_with_GSAP" target="_blank" rel="noreferrer" className="github-btn">
          GitHub
        </a>

        <button
          type="button"
          className={`navbar-toggle-btn ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>
    </header>
  )
}

function BasketIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m15 11-1 9" />
      <path d="m19 11-4-7" />
      <path d="M2 11h20" />
      <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
      <path d="M4.5 15.5h15" />
      <path d="m5 11 4-7" />
      <path d="m9 11 1 9" />
    </svg>
  )
}
