
import { formatPKR } from '../utils/format'
import { useCallback, useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform
} from 'framer-motion'
import { ArrowLeft, ArrowRight, ShoppingBag, Star } from 'lucide-react'
import FoodArt from './FoodArt'
import { products, getProducts } from '../services/api'
import { useCart } from '../context/CartContext'
import useIsMobile from '../hooks/useIsMobile'

const ORDER = [1, 2, 3, 4, 5]
const INTERVAL = 6500

export default function Hero() {
  const [liveProducts, setLiveProducts] = useState([])
  const [[idx, dir], setState] = useState([0, 1])
  const [loading, setLoading] = useState(true)

  const mobile = useIsMobile()
  const { add } = useCart()
  const still = useReducedMotion()

  // Load products from MongoDB
  useEffect(() => {
    let active = true

    getProducts()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setLiveProducts(data)
        }
      })
      .catch((error) => {
        console.error('CRAVE Hero products error:', error)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  // Match database products with the original homepage slide order
  const SLIDES = ORDER
    .map((id) => {
      const localProduct = products.find(
        (product) => Number(product.id) === id
      )

      return liveProducts.find(
        (product) => product.slug === localProduct?.slug
      )
    })
    .filter(Boolean)

  const p = SLIDES[idx]

  const go = useCallback(
    (d) => {
      setState(([i]) => [
        (i + d + SLIDES.length) % SLIDES.length,
        d
      ])
    },
    [SLIDES.length]
  )

  const jump = (n) => {
    setState(([i]) => [n, n >= i ? 1 : -1])
  }

  useEffect(() => {
    if (still || SLIDES.length <= 1) return

    const t = setTimeout(() => go(1), INTERVAL)

    return () => clearTimeout(t)
  }, [idx, go, still, SLIDES.length])

  // Subtle mouse parallax
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)

  const mx = useSpring(rx, { stiffness: 50, damping: 20 })
  const my = useSpring(ry, { stiffness: 50, damping: 20 })

  const imgX = useTransform(mx, (v) => v * -18)
  const imgY = useTransform(my, (v) => v * -12)
  const wordX = useTransform(mx, (v) => v * 28)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()

    rx.set((e.clientX - r.left) / r.width - 0.5)
    ry.set((e.clientY - r.top) / r.height - 0.5)
  }

  if (loading) {
    return (
      <section className="h-[100svh] min-h-[640px] grid place-items-center">
        <p className="font-anton text-3xl">LOADING CRAVE...</p>
      </section>
    )
  }

  if (!p) {
    return (
      <section className="h-[100svh] min-h-[640px] grid place-items-center">
        <p className="font-anton text-3xl">
          PRODUCTS UNAVAILABLE
        </p>
      </section>
    )
  }

  const light = p.theme?.dark
  const frameH = mobile
    ? `min(42svh, ${(82 / p.aspect).toFixed(1)}vw)`
    : `min(60vh, 560px, ${(52 / p.aspect).toFixed(1)}vw)`

  return (
    <section
      id="top"
      onMouseMove={onMove}
      className="grain relative h-[100svh] min-h-[640px] md:min-h-[720px] overflow-hidden select-none"
      style={{ color: light ? '#2b0d08' : '#fbf1dc' }}
    >
      {SLIDES.map((s, i) => (
        <div
          key={s.productId}
          className="absolute inset-0 transition-opacity duration-[1400ms] ease-in-out"
          style={{
            opacity: i === idx ? 1 : 0,
            background: `radial-gradient(70% 60% at 50% 48%, ${s.theme.from} 0%, ${s.theme.to} 78%, #0d0b0a 150%)`
          }}
        />
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(0,0,0,.5),transparent_60%)]" />

      {/* Oversized word */}
      <motion.div
        style={{ x: wordX }}
        className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none pb-[40%] md:pb-0"
      >
        <AnimatePresence mode="popLayout" custom={dir}>
          <motion.h1
            key={p.productId}
            className="font-anton leading-none whitespace-nowrap tracking-tight"
            style={{
              fontSize: mobile
                ? `min(${(135 / (p.theme.word.length * 0.47)).toFixed(1)}vw, 64vw)`
                : `min(${(86 / (p.theme.word.length * 0.47)).toFixed(1)}vw, 74vh)`,
              color: p.theme.accent,
              opacity: 0.8
            }}
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 0.8 }}
            exit={{ y: -120, opacity: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {p.theme.word}
          </motion.h1>
        </AnimatePresence>
      </motion.div>

      {/* Hero photograph */}
      <div className="absolute inset-x-0 z-10 flex justify-center items-center top-[7%] h-[48%] md:top-[3%] md:h-[100%] md:pl-[22vw]">
        <AnimatePresence mode="popLayout" custom={dir}>
          <motion.div
            key={p.productId}
            className="relative rounded-[1.6rem] md:rounded-[2.2rem] overflow-hidden ring-1 ring-white/15 shadow-[0_50px_90px_-20px_rgba(0,0,0,.7)]"
            style={{
              height: frameH,
              aspectRatio: p.aspect,
              x: imgX,
              y: imgY
            }}
            initial={{
              scale: 0.3,
              x: dir * 380,
              rotate: dir * 8,
              opacity: 0
            }}
            animate={{
              scale: 1,
              x: 0,
              rotate: 0,
              opacity: 1
            }}
            exit={{
              scale: 0.3,
              x: dir * -420,
              rotate: dir * -8,
              opacity: 0
            }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.25 }}
              animate={{ scale: 1.06 }}
              transition={{
                duration: INTERVAL / 1000 + 1.2,
                ease: 'easeOut'
              }}
            >
              <FoodArt product={p} />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/5 pointer-events-none" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Info card */}
      <div className="absolute z-30 left-5 right-5 bottom-24 md:left-12 md:right-auto md:bottom-28 md:max-w-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.productId}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className={`rounded-2xl p-5 md:p-6 backdrop-blur-md border ${
              light
                ? 'bg-white/45 border-black/10'
                : 'bg-black/40 border-white/10'
            }`}
          >
            <div className="flex items-center gap-3 font-bebas tracking-[.25em] text-sm opacity-80">
              <span>
                {String(idx + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
              </span>
              <span className="h-px w-10 bg-current opacity-50" />
              <span>{p.tag}</span>
            </div>

            <h2 className="font-bebas text-4xl md:text-6xl leading-[.95] mt-2">
              {p.name}
            </h2>

            <p className="font-archivo text-sm md:text-[15px] mt-2 opacity-85 line-clamp-3 md:line-clamp-none">
              {p.desc || p.description}
            </p>

            <div className="mt-3 flex items-center gap-3 flex-wrap">
              <span className="font-anton text-3xl">
                {formatPKR(p.price)}
              </span>

              <span className="flex items-center gap-1 text-sm font-semibold">
                <Star size={15} fill="currentColor" />
                {p.rating}
              </span>

              <button
                onClick={() => add(p)}
                className={`ml-auto inline-flex items-center gap-2 rounded-full px-5 py-3 font-archivo font-extrabold text-sm transition hover:scale-105 active:scale-95 ${
                  light ? 'bg-ink text-cream' : 'bg-gold text-ink'
                }`}
              >
                <ShoppingBag size={16} />
                ADD TO CART
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Photo thumbnails */}
      <div className="hidden md:flex absolute z-30 right-10 top-1/2 -translate-y-1/2 flex-col gap-3">
        {SLIDES.map((s, i) => (
          <button
            key={s.productId}
            onClick={() => jump(i)}
            aria-label={s.name}
            className={`h-16 w-16 rounded-full overflow-hidden transition-all duration-500 border-2 ${
              i === idx
                ? 'scale-110 border-current'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <FoodArt product={s} />
          </button>
        ))}
      </div>

      {/* Bottom controls */}
      <div className="absolute z-30 left-5 right-5 md:left-12 md:right-10 bottom-7 flex items-center gap-4">
        <div
          className="relative flex-1 h-[3px] rounded-full overflow-hidden"
          style={{
            background: 'color-mix(in srgb, currentColor 22%, transparent)'
          }}
        >
          <motion.div
            key={idx}
            className="absolute inset-y-0 left-0 bg-current"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{
              duration: INTERVAL / 1000,
              ease: 'linear'
            }}
          />
        </div>

        <span className="font-bebas tracking-widest text-sm hidden sm:block">
          SCROLL TO EXPLORE ↓
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="h-11 w-11 grid place-items-center rounded-full border border-current/40 hover:bg-white/20 transition active:scale-90"
          >
            <ArrowLeft size={18} />
          </button>

          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="h-11 w-11 grid place-items-center rounded-full border border-current/40 hover:bg-white/20 transition active:scale-90"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
