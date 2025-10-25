import Link from 'next/link'
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-lv-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-lv-gold rounded-full flex items-center justify-center">
                <span className="text-lv-dark font-bold text-sm">LV</span>
              </div>
              <span className="font-playfair text-xl font-bold">LOUIS BUITTON</span>
            </div>
            <p className="text-gray-300 text-sm">
              Discover the world of Louis Buitton luxury fashion and accessories.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-lv-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-lv-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-lv-gold transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-gray-300 hover:text-lv-gold transition-colors">
                  Handbags
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-lv-gold transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-lv-gold transition-colors">
                  Shoes
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-lv-gold transition-colors">
                  Jewelry
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-lv-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gray-300 hover:text-lv-gold transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-300 hover:text-lv-gold transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="text-gray-300 hover:text-lv-gold transition-colors">
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Stay Connected</h3>
            <p className="text-gray-300 text-sm mb-4">
              Subscribe to our newsletter for exclusive offers and updates.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 bg-gray-700 text-white placeholder-gray-400 rounded-l focus:outline-none focus:ring-2 focus:ring-lv-gold"
              />
              <button className="px-4 py-2 bg-lv-gold text-lv-dark font-semibold rounded-r hover:bg-yellow-500 transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300 text-sm">
          <p>&copy; 2024 Louis Buitton. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
