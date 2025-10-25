'use client'

import Link from 'next/link'
import { ShoppingBag, Menu, X, Search } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { state } = useCart()

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-lv-brown rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">LV</span>
            </div>
            <span className="font-playfair text-xl font-bold text-lv-dark">LOUIS BUITTON</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-lv-dark hover:text-lv-gold transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-lv-dark hover:text-lv-gold transition-colors">
              Handbags
            </Link>
            <Link href="/products" className="text-lv-dark hover:text-lv-gold transition-colors">
              Accessories
            </Link>
            <Link href="/products" className="text-lv-dark hover:text-lv-gold transition-colors">
              Shoes
            </Link>
            <Link href="/products" className="text-lv-dark hover:text-lv-gold transition-colors">
              Jewelry
            </Link>
          </nav>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-lv-dark hover:text-lv-gold transition-colors">
              <Search className="w-5 h-5" />
            </button>
            
            <Link href="/cart" className="relative p-2 text-lv-dark hover:text-lv-gold transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {state.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-lv-gold text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {state.itemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-lv-dark hover:text-lv-gold transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-lv-dark hover:text-lv-gold transition-colors">
                Home
              </Link>
              <Link href="/products" className="text-lv-dark hover:text-lv-gold transition-colors">
                Handbags
              </Link>
              <Link href="/products" className="text-lv-dark hover:text-lv-gold transition-colors">
                Accessories
              </Link>
              <Link href="/products" className="text-lv-dark hover:text-lv-gold transition-colors">
                Shoes
              </Link>
              <Link href="/products" className="text-lv-dark hover:text-lv-gold transition-colors">
                Jewelry
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
