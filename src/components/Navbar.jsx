import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

const LINKS = [['Menu', '#menu'], ['Best Sellers', '#best'], ['Offers', '#offers'], ['Our Story', '#story'], ['Reviews', '#reviews']]

export default function Navbar() {
  const { count, setOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [])
  const goSearch = () => { document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); setTimeout(() => document.getElementById('menu-search')?.focus(), 700) }

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-ink/80 backdrop-blur-lg py-3' : 'py-5'}`}>
      <nav className="mx-auto max-w-[1500px] px-5 md:px-12 flex items-center justify-between text-cream">
        <a href="#top" className="font-anton text-3xl tracking-wider flex items-center gap-1">CRAVE<span className="h-2.5 w-2.5 rounded-full bg-tomato mt-3" /></a>
        <ul className="hidden lg:flex gap-9 font-archivo font-semibold text-sm tracking-wide">
          {LINKS.map(([l, h]) => <li key={l}><a href={h} className="relative group">{l}<span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gold transition-all group-hover:w-full" /></a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={goSearch} aria-label="Search" className="h-11 w-11 grid place-items-center rounded-full hover:bg-white/10 transition"><Search size={20} /></button>
          <button onClick={() => setOpen(true)} aria-label="Open cart" className="relative flex items-center gap-2 rounded-full bg-tomato px-4 h-11 font-archivo font-extrabold text-sm hover:bg-ember transition active:scale-95">
            <ShoppingBag size={18} /><span className="hidden sm:inline">CART</span>
            <AnimatePresence>{count > 0 && <motion.span key={count} initial={{ scale: 1.8 }} animate={{ scale: 1 }} className="grid place-items-center h-6 min-w-6 px-1 rounded-full bg-cream text-ink text-xs">{count}</motion.span>}</AnimatePresence>
          </button>
          <button onClick={() => setMobileOpen(true)} aria-label="Menu" className="lg:hidden h-11 w-11 grid place-items-center rounded-full hover:bg-white/10"><Menu size={22} /></button>
        </div>
      </nav>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ clipPath: 'circle(0% at 95% 5%)' }} animate={{ clipPath: 'circle(150% at 95% 5%)' }} exit={{ clipPath: 'circle(0% at 95% 5%)' }} transition={{ duration: .6, ease: [.7, 0, .2, 1] }}
            className="fixed inset-0 bg-tomato text-cream z-[60] flex flex-col justify-center px-8">
            <button onClick={() => setMobileOpen(false)} aria-label="Close" className="absolute top-5 right-5 h-11 w-11 grid place-items-center rounded-full bg-black/20"><X size={22} /></button>
            {LINKS.map(([l, h], i) => (
              <motion.a key={l} href={h} onClick={() => setMobileOpen(false)} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .25 + i * .07 }} className="font-anton text-5xl py-2">{l.toUpperCase()}</motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
