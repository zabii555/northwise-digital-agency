import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { links } from '../data'
import { Logo } from './ui'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const items = links.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>)
  return (
    <header className={solid || open ? 'nav solid' : 'nav'}>
      <div className="wrap bar">
        <Logo />
        <nav className="desktop">{items}</nav>
        <a className="btn small desktop" href="#contact">Get Started</a>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && <motion.nav className="mobile" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}>
          {items}<a className="btn" href="#contact" onClick={() => setOpen(false)}>Get Started</a>
        </motion.nav>}
      </AnimatePresence>
    </header>
  )
}
