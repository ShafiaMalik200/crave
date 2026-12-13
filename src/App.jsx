
import { MotionConfig } from 'framer-motion'
import { CartProvider } from './context/CartContext'
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CartDrawer from './components/CartDrawer'
import AdminDashboard from './components/AdminDashboard'

import {
  BestSellers,
  Footer,
  Marquee,
  Menu,
  Offers,
  Reviews,
  Signature,
  Story
} from './components/Sections'

function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <Signature />
        <BestSellers />
        <Menu />
        <Offers />
        <Story />
        <Reviews />
      </main>

      <Footer />
      <CartDrawer />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>
  )
}
