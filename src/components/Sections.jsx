
import { formatPKR } from '../utils/format'
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  Facebook,
  Flame,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Search,
  Star,
  Youtube
} from 'lucide-react'

import Reveal from './Reveal'
import FoodArt from './FoodArt'
import ProductCard from './ProductCard'
import {
  categories,
  offers,
  reviews,
  getProducts
} from '../services/api'
import { useCart } from '../context/CartContext'

// Load actual products from MongoDB.
// Do not allow static demo products to enter the cart.
function useLiveProducts() {
  const [liveProducts, setLiveProducts] = useState([])

  useEffect(() => {
    let active = true

    getProducts()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setLiveProducts(data)
        }
      })
      .catch((error) => {
        console.error('CRAVE products loading error:', error)
      })

    return () => {
      active = false
    }
  }, [])

  return liveProducts
}

const Heading = ({ kicker, title, sub, light }) => (
  <Reveal className="mb-12 md:mb-16">
    <p className="font-bebas tracking-[.35em] text-tomato text-lg">
      {kicker}
    </p>
    <h2 className={`font-anton text-5xl md:text-8xl leading-[.95] mt-2 ${light ? 'text-ink' : ''}`}>
      {title}
    </h2>
    {sub && (
      <p className="font-archivo max-w-xl mt-4 opacity-70 text-lg">
        {sub}
      </p>
    )}
  </Reveal>
)

/* Marquee */
export function Marquee() {
  const words = [
    'BIG FLAVOUR',
    'ZERO BORING',
    'PIZZA',
    'BURGERS',
    'FRIES',
    'CHICKEN',
    'PARATHA ROLLS',
    'SANDWICHES'
  ]

  return (
    <div className="bg-gold text-ink overflow-hidden py-4 border-y-4 border-ink">
      <motion.div
        className="flex whitespace-nowrap font-anton text-3xl md:text-4xl gap-10"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w}
            <Flame size={28} className="text-tomato" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* A. Signature */
export function Signature() {
  const liveProducts = useLiveProducts()
  const items = liveProducts.filter((p) =>
    [1, 2, 3, 4].includes(Number(p.id))
  )

  return (
    <section id="signature" className="px-5 md:px-12 py-24 md:py-36 max-w-[1500px] mx-auto">
      <Heading
        kicker="THE LINE-UP"
        title="SIGNATURE MENU"
        sub="Four icons. One from each corner of the menu. Start here."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((p, i) => (
          <Reveal key={p.id} delay={i * .1}>
            <ProductCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* B. Best sellers */
export function BestSellers() {
  const { add } = useCart()
  const liveProducts = useLiveProducts()
  const list = liveProducts.filter((p) => p.bestseller)

  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const x = useTransform(scrollYProgress, [0, 1], ['10%', '-30%'])

  return (
    <section
      id="best"
      ref={ref}
      className="relative bg-tomato text-cream py-24 md:py-36 overflow-hidden grain"
    >
      <motion.div
        style={{ x }}
        className="absolute top-8 left-0 font-anton text-[26vw] leading-none whitespace-nowrap opacity-[.12] pointer-events-none"
      >
        BEST SELLERS BEST SELLERS
      </motion.div>

      <div className="relative px-5 md:px-12 max-w-[1500px] mx-auto">
        <Reveal className="mb-12">
          <p className="font-bebas tracking-[.35em] text-gold text-lg">
            MOST ORDERED
          </p>
          <h2 className="font-anton text-5xl md:text-8xl leading-[.95] mt-2">
            BEST SELLERS
          </h2>
        </Reveal>
      </div>

      <div className="relative flex gap-6 overflow-x-auto no-scrollbar px-5 md:px-12 snap-x snap-mandatory pb-6">
        {list.map((p, i) => (
          <Reveal
            key={p.id}
            delay={i * .06}
            className="snap-start shrink-0 w-[78vw] sm:w-[360px]"
          >
            <div className="relative rounded-[2rem] bg-ink/90 p-6 pt-40 h-[470px] flex flex-col justify-end overflow-hidden group">
              <span className="absolute top-2 right-4 z-10 font-anton text-[6rem] leading-none text-white/60">
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="absolute inset-x-0 top-0 h-[58%] overflow-hidden">
                <FoodArt product={p} zoom />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              </div>

              <p className="font-bebas tracking-[.25em] text-gold text-sm flex items-center gap-1">
                {p.rating && (
                  <>
                    <Star size={14} fill="currentColor" />
                    {p.rating} ·
                  </>
                )}
                {p.category}
              </p>

              <h3 className="font-bebas text-4xl mt-1">{p.name}</h3>

              <p className="font-archivo text-sm opacity-70 mt-1 line-clamp-2">
                {p.desc || p.description}
              </p>

              <div className="flex items-center justify-between mt-4">
                <span className="font-anton text-3xl">
                  {formatPKR(p.price)}
                </span>

                <button
                  onClick={() => add(p)}
                  className="rounded-full bg-gold text-ink font-archivo font-extrabold text-xs px-5 py-3 hover:scale-105 active:scale-95 transition"
                >
                  ORDER NOW
                </button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* C. Explore menu */
export function Menu() {
  const liveProducts = useLiveProducts()

  const [cat, setCat] = useState('All Items')
  const [q, setQ] = useState('')

  useEffect(() => {
    const f = (e) => {
      setCat(e.detail)
      setQ('')
    }

    window.addEventListener('crave:cat', f)

    return () => window.removeEventListener('crave:cat', f)
  }, [])

  const list = useMemo(
    () =>
      liveProducts.filter(
        (p) =>
          (cat === 'All Items' || p.category === cat) &&
          `${p.name} ${p.desc || p.description || ''} ${p.category}`
            .toLowerCase()
            .includes(q.toLowerCase())
      ),
    [liveProducts, cat, q]
  )

  return (
    <section id="menu" className="px-5 md:px-12 py-24 md:py-36 max-w-[1500px] mx-auto">
      <Heading kicker="EVERYTHING" title="EXPLORE OUR MENU" />

      <div className="flex flex-col lg:flex-row gap-5 lg:items-center justify-between mb-10">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`relative shrink-0 rounded-full px-5 py-3 font-archivo font-bold text-sm transition ${
                cat === c
                  ? 'text-ink'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {cat === c && (
                <motion.span
                  layoutId="pill"
                  className="absolute inset-0 rounded-full bg-gold"
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        <label className="flex items-center gap-3 rounded-full bg-white/5 border border-white/10 px-5 h-12 lg:w-80 focus-within:border-gold transition">
          <Search size={18} className="opacity-60" />
          <input
            id="menu-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the menu…"
            className="bg-transparent outline-none flex-1 font-archivo text-sm placeholder:opacity-50"
          />
        </label>
      </div>

      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {!list.length && (
        <p className="text-center font-archivo opacity-60 py-20">
          {q
            ? `Nothing matches "${q}" here. Try "cheese" or pick All Items.`
            : 'Loading menu products...'}
        </p>
      )}
    </section>
  )
}

/* D. Offers */
export function Offers() {
  const { add } = useCart()

  return (
    <section id="offers" className="px-5 md:px-12 pb-24 md:pb-36 max-w-[1500px] mx-auto">
      <Heading kicker="LIMITED TIME" title="SPECIAL OFFERS" />

      <div className="grid lg:grid-cols-3 gap-6">
        {offers.map((o, i) => (
          <Reveal key={o.id} delay={i * .1}>
            <motion.div
              whileHover={{ y: -8 }}
              className={`relative overflow-hidden rounded-[2rem] p-8 min-h-[380px] bg-gradient-to-br ${o.color} ${
                o.dark ? 'text-ink' : 'text-cream'
              } flex flex-col justify-between`}
            >
              <div className="absolute right-0 top-0 h-full w-[62%] [mask-image:linear-gradient(to_right,transparent,#000_45%)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_45%)]">
                <FoodArt product={{ ...o, name: o.title }} />
              </div>

              <span className="self-start rounded-full bg-black/30 px-4 py-1 font-bebas tracking-widest">
                SAVE {formatPKR(o.was - o.price)}
              </span>

              <div className="relative max-w-[62%]">
                <h3 className="font-anton text-4xl leading-none">
                  {o.title.toUpperCase()}
                </h3>

                <p className="font-archivo mt-2 text-sm opacity-85">
                  {o.sub}
                </p>

                <p className="mt-3 font-anton text-4xl">
                  {formatPKR(o.price)}{' '}
                  <s className="text-lg opacity-60 font-archivo">
                    {formatPKR(o.was)}
                  </s>
                </p>

                <button
                  onClick={() =>
                    add({
                      id: o.id,
                      itemType: 'OFFER',
                      offerId: o.id,
                      name: o.title,
                      price: o.price,
                      image: o.image,
                      focus: o.focus,
                      theme: o.theme
                    })
                  }
                  className={`mt-4 inline-flex items-center gap-2 rounded-full px-5 py-3 font-archivo font-extrabold text-xs ${
                    o.dark
                      ? 'bg-ink text-cream'
                      : 'bg-cream text-ink'
                  } hover:scale-105 active:scale-95 transition`}
                >
                  GRAB DEAL <ArrowUpRight size={15} />
                </button>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* E. Story */
export function Story() {
  const liveProducts = useLiveProducts()

  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const pY = useTransform(scrollYProgress, [0, 1], [30, -30])
  const bY = useTransform(scrollYProgress, [0, 1], [-40, 50])
  const fY = useTransform(scrollYProgress, [0, 1], [50, -40])

  const stats = [
    ['2019', 'Founded in one tiny kitchen'],
    ['48h', 'Dough proofed every batch'],
    ['100%', 'Fresh, never frozen patties'],
    ['25min', 'Average delivery time']
  ]

  return (
    <section
      id="story"
      ref={ref}
      className="relative bg-cream text-ink py-24 md:py-40 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-5 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square max-w-[560px] w-full mx-auto">
          {liveProducts[0] && (
            <motion.div
              style={{ y: pY }}
              className="absolute inset-[4%] rounded-full overflow-hidden shadow-2xl ring-8 ring-tomato"
            >
              <FoodArt product={liveProducts[0]} />
            </motion.div>
          )}

          {liveProducts[1] && (
            <motion.div
              style={{ y: bY }}
              className="absolute -right-3 top-2 w-40 md:w-52 aspect-[3/2] rounded-2xl overflow-hidden shadow-2xl ring-4 ring-cream"
            >
              <FoodArt product={liveProducts[1]} />
            </motion.div>
          )}

          {liveProducts[2] && (
            <motion.div
              style={{ y: fY }}
              className="absolute -left-3 bottom-0 w-32 md:w-40 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl ring-4 ring-cream"
            >
              <FoodArt product={liveProducts[2]} />
            </motion.div>
          )}
        </div>

        <div>
          <Reveal>
            <p className="font-bebas tracking-[.35em] text-tomato text-lg">
              OUR STORY
            </p>
            <h2 className="font-anton text-5xl md:text-7xl leading-[.95] mt-2">
              FAST FOOD,<br />
              NOT <span className="stroke-text">FAST-ISH.</span>
            </h2>
          </Reveal>

          <Reveal delay={.1}>
            <p className="font-archivo text-lg mt-6 max-w-xl opacity-80">
              CRAVE started with a simple annoyance: fast food had gotten boring.
              Pale buns, tired toppings, flavour turned down to be safe. So we
              turned it all the way up. Dough proofed for two days, beef ground
              in-house every morning, fries cut and double-fried to order.
            </p>
          </Reveal>

          <Reveal delay={.2}>
            <p className="font-archivo text-lg mt-4 max-w-xl opacity-80">
              Same speed you expect. A completely different bite.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-6 mt-10">
            {stats.map(([n, t], i) => (
              <Reveal key={n} delay={.1 * i}>
                <p className="font-anton text-5xl text-tomato">{n}</p>
                <p className="font-archivo text-sm opacity-70 mt-1">{t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* F. Reviews */
export function Reviews() {
  return (
    <section id="reviews" className="px-5 md:px-12 py-24 md:py-36 max-w-[1500px] mx-auto">
      <Heading
        kicker="THE VERDICT"
        title="CUSTOMER REVIEWS"
        sub="4.8 average from over 12,000 orders (demo figures)."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {reviews.map((r, i) => (
          <Reveal key={r.id} delay={i * .08}>
            <motion.div
              whileHover={{ y: -8, rotate: i % 2 ? 1 : -1 }}
              className="h-full rounded-3xl bg-charcoal border border-white/10 p-7 flex flex-col"
            >
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }, (_, k) => (
                  <Star
                    key={k}
                    size={18}
                    fill={k < r.rating ? 'currentColor' : 'none'}
                  />
                ))}
              </div>

              <p className="font-archivo mt-4 flex-1 text-[15px] leading-relaxed">
                “{r.text}”
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-11 w-11 grid place-items-center rounded-full bg-tomato font-anton">
                  {r.name[0]}
                </span>
                <div>
                  <p className="font-archivo font-bold text-sm">{r.name}</p>
                  <p className="font-archivo text-xs opacity-60">{r.role}</p>
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* G. Footer */
export function Footer() {
  const [sent, setSent] = useState(false)

  return (
    <footer className="bg-tomato text-cream relative overflow-hidden grain">
      <div className="max-w-[1500px] mx-auto px-5 md:px-12 pt-20 pb-10">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-anton text-6xl md:text-8xl leading-[.9]">
              GET THE<br />CRAVE DROP.
            </h2>

            <p className="font-archivo mt-4 opacity-90 max-w-md">
              New flavours, secret deals and free fries. Once a week, never boring.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="mt-6 flex gap-2 max-w-md"
            >
              <input
                required
                type="email"
                placeholder="you@email.com"
                className="flex-1 rounded-full bg-black/25 px-5 h-13 py-3.5 outline-none placeholder:text-cream/60 font-archivo focus:bg-black/35"
              />
              <button className="rounded-full bg-ink px-6 font-archivo font-extrabold hover:scale-105 active:scale-95 transition">
                {sent ? 'DONE ✓' : 'JOIN'}
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 font-archivo">
            <div>
              <h4 className="font-bebas tracking-widest text-xl mb-3">
                CATEGORIES
              </h4>
              {categories.slice(1).map((c) => (
                <a
                  key={c}
                  href="#menu"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent('crave:cat', { detail: c })
                    )
                  }
                  className="block py-1 opacity-85 hover:opacity-100"
                >
                  {c}
                </a>
              ))}
            </div>

            <div>
              <h4 className="font-bebas tracking-widest text-xl mb-3">
                OPENING HOURS
              </h4>
              <p className="py-1">Mon–Thu: 12 pm – 12 am</p>
              <p className="py-1">Fri–Sun: 1 pm – 2 am</p>
              <p className="text-xs opacity-70">Placeholder hours</p>
            </div>

            <div>
              <h4 className="font-bebas tracking-widest text-xl mb-3">
                EXPLORE
              </h4>
              {[
                ['Menu', '#menu'],
                ['Best Sellers', '#best'],
                ['Offers', '#offers'],
                ['Our Story', '#story'],
                ['Reviews', '#reviews']
              ].map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  className="block py-1 opacity-85 hover:opacity-100 hover:translate-x-1 transition"
                >
                  {l}
                </a>
              ))}
            </div>

            <div>
              <h4 className="font-bebas tracking-widest text-xl mb-3">
                CONTACT
              </h4>
              <p className="flex gap-2 py-1 opacity-90">
                <MapPin size={16} className="mt-1 shrink-0" />
                Your address, City, Pakistan
              </p>
              <p className="flex gap-2 py-1 opacity-90">
                <Phone size={16} className="mt-1 shrink-0" />
                +92 300 0000000
              </p>
              <p className="flex gap-2 py-1 opacity-90">
                <Mail size={16} className="mt-1 shrink-0" />
                hello@crave.example
              </p>
            </div>

            <div>
              <h4 className="font-bebas tracking-widest text-xl mb-3">
                FOLLOW
              </h4>
              <div className="flex gap-3">
                {[Instagram, Facebook, Youtube].map((I, i) => (
                  <a
                    key={i}
                    href="#top"
                    aria-label="social"
                    className="h-11 w-11 grid place-items-center rounded-full bg-black/25 hover:bg-ink hover:-translate-y-1 transition"
                  >
                    <I size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row justify-between gap-2 font-archivo text-sm opacity-80 border-t border-white/25 pt-6">
          <span>© 2026 CRAVE. BIG FLAVOUR. ZERO BORING.</span>
          <span>Frontend connected to CRAVE API</span>
        </div>
      </div>
    </footer>
  )
}
