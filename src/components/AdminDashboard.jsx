
import { useEffect, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const STATUSES = [
  'PLACED',
  'CONFIRMED',
  'PREPARING',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'CANCELLED'
]

export default function AdminDashboard() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem('crave_admin_token') || ''
  )
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [loginLoading, setLoginLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fetchOrders = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/orders`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load orders.')
      }

      setOrders(data.orders || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      fetchOrders()
    }
  }, [token])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed.')
      }

      sessionStorage.setItem('crave_admin_token', data.token)
      setToken(data.token)
      setPassword('')
      setSuccess('Welcome to CRAVE Admin Dashboard!')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoginLoading(false)
    }
  }

  const updateStatus = async (orderId, orderStatus) => {
    setError('')
    setSuccess('')

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/orders/${orderId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ orderStatus })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed.')
      }

      setOrders((previous) =>
        previous.map((order) =>
          order._id === orderId ? data.order : order
        )
      )

      setSuccess('Order status updated successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  const logout = () => {
    sessionStorage.removeItem('crave_admin_token')
    setToken('')
    setOrders([])
    setSuccess('')
    setError('')
  }

  const formatPrice = (price) =>
    `Rs. ${Number(price || 0).toLocaleString('en-PK')}`

  const formatDate = (date) =>
    new Date(date).toLocaleString('en-PK', {
      dateStyle: 'medium',
      timeStyle: 'short'
    })

  const statusColor = (status) => {
    const colors = {
      PLACED: 'bg-amber-200 text-amber-950 border border-amber-400',
      CONFIRMED: 'bg-blue-200 text-blue-950 border border-blue-300',
      PREPARING: 'bg-orange-200 text-orange-950 border border-orange-300',
      OUT_FOR_DELIVERY: 'bg-purple-200 text-purple-950 border border-purple-300',
      DELIVERED: 'bg-green-200 text-green-950 border border-green-300',
      CANCELLED: 'bg-red-200 text-red-950 border border-red-300'
    }

    return colors[status] || 'bg-gray-200 text-gray-900 border border-gray-300'
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-[#171717] flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <p className="text-orange-700 font-black tracking-[0.3em] text-sm">
              CRAVE
            </p>
            <h1 className="text-3xl font-black mt-3 text-gray-950">
              Admin Login
            </h1>
            <p className="text-gray-700 mt-2 text-sm">
              Sign in to manage your restaurant orders.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-900">
                Username or Email
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full border border-gray-400 rounded-xl px-4 py-3 text-gray-950 outline-none focus:border-orange-700"
                placeholder="Enter admin username"
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-2 text-gray-900">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-gray-400 rounded-xl px-4 py-3 text-gray-950 outline-none focus:border-orange-700"
                placeholder="Enter admin password"
              />
            </div>

            {error && (
              <p className="text-sm font-semibold text-red-900 bg-red-100 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-orange-700 hover:bg-orange-800 text-white font-bold py-3 rounded-xl transition disabled:opacity-60"
            >
              {loginLoading ? 'Signing in...' : 'Login to Dashboard'}
            </button>
          </form>

          <p className="text-center text-xs font-semibold text-gray-600 mt-7">
            CRAVE Restaurant Management
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f5f3ef]">
      <header className="bg-[#171717] text-white px-5 md:px-10 py-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-orange-500 font-black tracking-[0.3em] text-sm">
            CRAVE
          </p>
          <h1 className="text-2xl font-black mt-1">
            Admin Dashboard
          </h1>
        </div>

        <button
          onClick={logout}
          className="bg-white/10 hover:bg-white/20 px-5 py-2 rounded-xl font-semibold transition"
        >
          Logout
        </button>
      </header>

      <main className="max-w-7xl mx-auto px-5 md:px-8 py-9">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black text-gray-950">
              Customer Orders
            </h2>
            <p className="text-gray-800 mt-1 font-medium">
              View and manage all restaurant orders.
            </p>
          </div>

          <button
            onClick={fetchOrders}
            disabled={loading}
            className="bg-orange-700 hover:bg-orange-800 text-white px-5 py-3 rounded-xl font-bold disabled:opacity-60"
          >
            {loading ? 'Loading...' : 'Refresh Orders'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-300">
            <p className="text-gray-800 text-sm font-bold">Total Orders</p>
            <h3 className="text-3xl font-black mt-2 text-gray-950">
              {orders.length}
            </h3>
          </div>

          <div className="bg-amber-100 rounded-2xl p-6 shadow-sm border border-amber-400">
            <p className="text-amber-950 text-sm font-bold">Pending Orders</p>
            <h3 className="text-3xl font-black mt-2 text-amber-950">
              {orders.filter((o) => o.orderStatus === 'PLACED').length}
            </h3>
          </div>

          <div className="bg-green-100 rounded-2xl p-6 shadow-sm border border-green-400">
            <p className="text-green-950 text-sm font-bold">Delivered Orders</p>
            <h3 className="text-3xl font-black mt-2 text-green-950">
              {orders.filter((o) => o.orderStatus === 'DELIVERED').length}
            </h3>
          </div>
        </div>

        {error && (
          <p className="mb-5 text-red-950 bg-red-100 border border-red-300 font-semibold p-4 rounded-xl">
            {error}
          </p>
        )}

        {success && (
          <p className="mb-5 text-green-950 bg-green-100 border border-green-300 font-semibold p-4 rounded-xl">
            {success}
          </p>
        )}

        {loading ? (
          <div className="bg-white rounded-2xl p-12 text-center text-gray-800 font-semibold">
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <h3 className="text-xl font-bold text-gray-950">No orders yet</h3>
            <p className="text-gray-800 mt-2">
              Customer orders will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <article
                key={order._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 md:p-7"
              >
                <div className="flex flex-wrap justify-between gap-4 border-b border-gray-300 pb-5">
                  <div>
                    <p className="text-xs text-gray-800 font-black tracking-wider">
                      ORDER ID
                    </p>
                    <p className="font-black text-sm mt-1 break-all text-gray-950">
                      {order._id}
                    </p>
                    <p className="text-xs text-gray-800 font-semibold mt-2">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-black ${statusColor(order.orderStatus)}`}>
                      {order.orderStatus?.replaceAll('_', ' ')}
                    </span>

                    <select
                      value={order.orderStatus}
                      onChange={(e) =>
                        updateStatus(order._id, e.target.value)
                      }
                      className="border border-gray-500 rounded-lg px-3 py-2 text-sm bg-white text-gray-950 font-semibold focus:outline-none focus:ring-2 focus:ring-orange-600"
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status.replaceAll('_', ' ')}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-5 border-b border-gray-300">
                  <div>
                    <h3 className="font-black mb-3 text-orange-900">
                      Customer Details
                    </h3>
                    <p className="text-sm text-gray-950 font-medium">
                      <strong className="text-gray-950">Name:</strong> {order.customerName}
                    </p>
                    <p className="text-sm text-gray-950 font-medium mt-2">
                      <strong className="text-gray-950">Phone:</strong> {order.phone}
                    </p>
                    <p className="text-sm text-gray-950 font-medium mt-2">
                      <strong className="text-gray-950">Address:</strong> {order.deliveryAddress}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-black mb-3 text-orange-900">
                      Payment Details
                    </h3>
                    <p className="text-sm text-gray-950 font-medium">
                      <strong className="text-gray-950">Method:</strong> {order.paymentMethod}
                    </p>
                    <p className="text-sm text-gray-950 font-medium mt-2">
                      <strong className="text-gray-950">Payment Status:</strong> {order.paymentStatus}
                    </p>
                    <p className="text-sm text-gray-950 font-medium mt-2">
                      <strong className="text-gray-950">Delivery Fee:</strong> {formatPrice(order.deliveryFee)}
                    </p>
                  </div>
                </div>

                <div className="py-5">
                  <h3 className="font-black mb-3 text-orange-900">
                    Order Items
                  </h3>

                  <div className="space-y-3">
                    {order.items?.map((item, index) => (
                      <div
                        key={item._id || index}
                        className="flex justify-between gap-4 text-sm"
                      >
                        <span className="text-gray-950 font-semibold">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-black text-gray-950 whitespace-nowrap">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-300 pt-4 flex justify-between items-center">
                  <span className="font-black text-gray-950">
                    Total Amount
                  </span>
                  <span className="text-xl font-black text-orange-800">
                    {formatPrice(order.totalAmount)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
