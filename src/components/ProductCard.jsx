
import { formatPKR } from '../utils/format'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Plus, Star } from 'lucide-react'
import FoodArt from './FoodArt'
import { useCart } from '../context/CartContext'

export default function ProductCard({ p, i = 0 }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

  const onAdd = () => {
    if (!p?.productId) {
      setUnavailable(true)
      setTimeout(() => setUnavailable(false), 1800)
      return
    }

    const result = add(p)

    if (result === false) {
      setUnavailable(true)
      setTimeout(() => setUnavailable(false), 1800)
      return
    }

    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  const theme = p.theme || {}
  const background = theme.to || '#1c1917'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
      whileHover="hover"
      className="group relative rounded-3xl overflow-hidden bg-charcoal border border-white/10 flex flex-col"
    >
      <div
        className="relative aspect-[5/4] overflow-hidden"
        style={{ background }}
      >
        {(p.bestseller || p.popular) && (
          <span className="absolute z-10 left-4 top-4 rounded-full bg-gold text-ink px-3 py-1 text-[11px] font-archivo font-bold">
            {p.bestseller ? 'Bestseller' : 'Popular'}
          </span>
        )}

        <span className="absolute z-10 right-4 bottom-3 rounded-full bg-black/55 backdrop-blur px-3 py-1 text-[11px] font-archivo font-bold tracking-widest uppercase">
          {p.category}
        </span>

        <div className="absolute inset-0">
          <FoodArt product={p} zoom />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 pointer-events-none" />
      </div>

      <div className="p-5 flex flex-col flex-1 text-cream">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
          <h3 className="font-bebas text-3xl leading-none">{p.name}</h3>
          <span className="font-anton text-2xl text-gold">
            {formatPKR(p.price)}
          </span>
        </div>

        <p className="font-archivo text-sm opacity-70 mt-2 flex-1">
          {p.desc || p.description || ''}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="flex items-center gap-1 text-sm font-semibold">
            {p.rating && (
              <>
                <Star size={15} className="text-gold" fill="currentColor" />
                {p.rating}
              </>
            )}
          </span>

          <button
            onClick={onAdd}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-archivo font-extrabold text-xs tracking-wide transition active:scale-90 ${
              added
                ? 'bg-green-500 text-ink'
                : unavailable
                  ? 'bg-white/20 text-white'
                  : 'bg-tomato hover:bg-ember'
            }`}
          >
            {added ? (
              <>
                <Check size={15} /> ADDED
              </>
            ) : unavailable ? (
              'UNAVAILABLE'
            ) : (
              <>
                <Plus size={15} /> ADD
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  )
}
