
import { formatPKR } from '../utils/format'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import FoodArt from './FoodArt'
import { placeOrder } from '../services/api'

const getCartKey = (item) =>
  item.itemType === 'OFFER'
    ? `offer-${item.offerId}`
    : `product-${item.productId}`

export default function CartDrawer() {
  const {
    open, setOpen, items, inc, dec, remove,
    subtotal, clear, toast
  } = useCart()

  const [done, setDone] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [customer, setCustomer] = useState({
    customerName: '',
    phone: '',
    deliveryAddress: ''
  })

  const delivery = items.length ? 150 : 0

  useEffect(() => {
    if (!open) return

    const esc = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', esc)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', esc)
    }
  }, [open, setOpen])

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    })
  }

  const checkout = async (e) => {
    e.preventDefault()
    setError('')

    if (
      !customer.customerName.trim() ||
      !customer.phone.trim() ||
      !customer.deliveryAddress.trim()
    ) {
      setError('Please fill in all customer details.')
      return
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(customer.phone.trim())) {
      setError('Please enter a valid phone number.')
      return
    }

    const invalidItem = items.some((item) =>
      item.itemType === 'OFFER'
        ? !item.offerId
        : !item.productId
    )

    if (invalidItem) {
      setError('An item is not connected to the database. Please refresh the menu and try again.')
      return
    }

    setLoading(true)

    try {
      await placeOrder({
        ...customer,
        items: items.map((item) =>
          item.itemType === 'OFFER'
            ? {
                itemType: 'OFFER',
                offerId: item.offerId,
                quantity: item.qty
              }
            : {
                itemType: 'PRODUCT',
                productId: item.productId,
                quantity: item.qty
              }
        ),
        paymentMethod: 'COD'
      })

      clear()
      setCheckoutOpen(false)
      setCustomer({
        customerName: '',
        phone: '',
        deliveryAddress: ''
      })
      setDone(true)

      setTimeout(() => setDone(false), 5000)
    } catch (err) {
      setError(err.message || 'Unable to place your order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] rounded-full bg-cream text-ink px-5 py-3 font-archivo font-bold text-sm shadow-2xl flex items-center gap-2"
          >
            <Check size={16} className="text-green-600" />
            {toast} added
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.aside
              className="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-charcoal text-cream z-[90] flex flex-col shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 260 }}
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h3 className="font-anton text-3xl tracking-wide">YOUR ORDER</h3>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close cart"
                  className="h-10 w-10 grid place-items-center rounded-full hover:bg-white/10"
                >
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                {done && (
                  <div className="rounded-2xl bg-green-600/20 border border-green-500/40 p-5 font-archivo">
                    <b>Order placed successfully!</b>
                    <p className="mt-1 text-sm">
                      Thank you for ordering from CRAVE.
                    </p>
                  </div>
                )}

                {!items.length && !done && (
                  <div className="h-full grid place-items-center text-center opacity-70 font-archivo">
                    <div>
                      <ShoppingBag size={48} className="mx-auto mb-3" />
                      Your cart is empty.
                      <br />
                      Go find something loud.
                    </div>
                  </div>
                )}

                <AnimatePresence initial={false}>
                  {items.map((i) => (
                    <motion.div
                      key={getCartKey(i)}
                      layout
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 60, height: 0 }}
                      className="flex gap-4 items-center rounded-2xl bg-white/5 p-3"
                    >
                      <div className="h-20 w-20 shrink-0 rounded-xl overflow-hidden">
                        <FoodArt product={i} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-bebas text-2xl leading-none truncate">
                          {i.name}
                        </p>
                        <p className="font-archivo text-sm opacity-70">
                          {formatPKR(i.price)}
                        </p>

                        {i.itemType === 'OFFER' && (
                          <p className="text-xs text-gold mt-1">Combo Offer</p>
                        )}

                        <div className="mt-2 flex items-center gap-3">
                          <button
                            onClick={() => dec(i)}
                            aria-label="Decrease"
                            className="h-8 w-8 grid place-items-center rounded-full bg-white/10 hover:bg-tomato transition"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="font-archivo font-bold w-5 text-center">
                            {i.qty}
                          </span>

                          <button
                            onClick={() => inc(i)}
                            aria-label="Increase"
                            className="h-8 w-8 grid place-items-center rounded-full bg-white/10 hover:bg-tomato transition"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-3">
                        <span className="font-anton text-xl">
                          {formatPKR(i.price * i.qty)}
                        </span>
                        <button
                          onClick={() => remove(i)}
                          aria-label="Remove"
                          className="opacity-60 hover:opacity-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {!!items.length && (
                <div className="p-6 border-t border-white/10 font-archivo space-y-2 max-h-[60vh] overflow-y-auto">
                  <div className="flex justify-between opacity-80">
                    <span>
                      Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)
                    </span>
                    <span>{formatPKR(subtotal)}</span>
                  </div>

                  <div className="flex justify-between opacity-80">
                    <span>Delivery</span>
                    <span>{formatPKR(delivery)}</span>
                  </div>

                  <div className="flex justify-between font-anton text-2xl pt-2">
                    <span>TOTAL</span>
                    <span>{formatPKR(subtotal + delivery)}</span>
                  </div>

                  {!checkoutOpen ? (
                    <button
                      onClick={() => {
                        setError('')
                        setCheckoutOpen(true)
                      }}
                      className="w-full mt-3 rounded-full bg-gold text-ink py-4 font-extrabold hover:scale-[1.02] active:scale-95 transition"
                    >
                      CHECKOUT
                    </button>
                  ) : (
                    <form onSubmit={checkout} className="space-y-3 pt-3">
                      <h4 className="font-anton text-2xl">
                        DELIVERY DETAILS
                      </h4>

                      <input
                        name="customerName"
                        value={customer.customerName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-gold"
                      />

                      <input
                        name="phone"
                        type="tel"
                        value={customer.phone}
                        onChange={handleChange}
                        placeholder="Phone number"
                        required
                        className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-gold"
                      />

                      <textarea
                        name="deliveryAddress"
                        value={customer.deliveryAddress}
                        onChange={handleChange}
                        placeholder="Complete delivery address"
                        required
                        rows={3}
                        className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-gold resize-none"
                      />

                      <div className="rounded-xl bg-white/5 p-3">
                        <p className="font-bold">Payment Method</p>
                        <p className="text-sm opacity-70 mt-1">
                          Cash on Delivery (COD)
                        </p>
                      </div>

                      {error && (
                        <p className="text-red-400 text-sm" role="alert">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-full bg-gold text-ink py-4 font-extrabold hover:scale-[1.02] active:scale-95 transition disabled:opacity-50"
                      >
                        {loading ? 'PLACING ORDER...' : 'PLACE ORDER'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setCheckoutOpen(false)
                          setError('')
                        }}
                        className="w-full py-2 text-sm opacity-70 hover:opacity-100"
                      >
                        BACK TO CART
                      </button>
                    </form>
                  )}
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
