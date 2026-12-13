
import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  useState
} from 'react'

const CartContext = createContext(null)

const getKey = (item) =>
  item.itemType === 'OFFER'
    ? `offer-${item.offerId}`
    : `product-${item.productId}`

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const key = getKey(action.item)
      const found = state.find((item) => getKey(item) === key)

      if (found) {
        return state.map((item) =>
          getKey(item) === key
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      }

      return [...state, { ...action.item, qty: 1 }]
    }

    case 'inc':
      return state.map((item) =>
        getKey(item) === action.key
          ? { ...item, qty: item.qty + 1 }
          : item
      )

    case 'dec':
      return state.flatMap((item) =>
        getKey(item) === action.key
          ? item.qty > 1
            ? [{ ...item, qty: item.qty - 1 }]
            : []
          : [item]
      )

    case 'remove':
      return state.filter((item) => getKey(item) !== action.key)

    case 'clear':
      return []

    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [])
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const value = useMemo(() => ({
    items,
    open,
    setOpen,
    toast,

    count: items.reduce((sum, item) => sum + item.qty, 0),

    subtotal: items.reduce(
      (sum, item) => sum + item.qty * item.price,
      0
    ),

    add: (item) => {
      const isOffer = item?.itemType === 'OFFER'
      const validId = isOffer ? item.offerId : item.productId

      if (!validId) {
        console.error('CRAVE: Product is missing database ID:', item)
        setToast('Product unavailable')
        return false
      }

      dispatch({ type: 'add', item })
      setToast(item.name)
      setTimeout(() => setToast(null), 1800)
      return true
    },

    inc: (item) => dispatch({
      type: 'inc',
      key: typeof item === 'string' ? item : getKey(item)
    }),

    dec: (item) => dispatch({
      type: 'dec',
      key: typeof item === 'string' ? item : getKey(item)
    }),

    remove: (item) => dispatch({
      type: 'remove',
      key: typeof item === 'string' ? item : getKey(item)
    }),

    clear: () => dispatch({ type: 'clear' })

  }), [items, open, toast])

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
