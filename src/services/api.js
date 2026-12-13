
import { PRODUCTS, OFFERS, REVIEWS, CATEGORIES } from '../data/products'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const getProducts = async () => {
  const response = await fetch(`${API_BASE_URL}/api/products`)

  if (!response.ok) {
    throw new Error('Unable to load products from database.')
  }

  const data = await response.json()

  const localBySlug = new Map(
    PRODUCTS.map((product) => [product.slug, product])
  )

  return data.products.map((dbProduct) => {
    const localProduct = localBySlug.get(dbProduct.slug) || {}

    return {
      ...localProduct,
      ...dbProduct,
      id: dbProduct.legacyId ?? dbProduct._id,
      productId: dbProduct._id,
      desc: dbProduct.description,
      name: dbProduct.name,
      price: dbProduct.price,
      category: dbProduct.category,
      image: localProduct.image || dbProduct.image
    }
  })
}

export const getCategories = async () => CATEGORIES
export const getOffers = async () => OFFERS
export const getReviews = async () => REVIEWS

export const placeOrder = async (order) => {
  const response = await fetch(`${API_BASE_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...order, deliveryFee: 150 })
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Order could not be placed.')
  }

  return data
}

export const products = PRODUCTS
export const offers = OFFERS
export const reviews = REVIEWS
export const categories = CATEGORIES
