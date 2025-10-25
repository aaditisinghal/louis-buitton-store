'use client'

import Link from 'next/link'
import { ArrowRight, Star, Shield, Truck } from 'lucide-react'
import ProductCard from './components/ProductCard'
import { products } from './data/products'

export default function Home() {
  const featuredProducts = products.slice(0, 4)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-lv-brown/90 to-lv-gold/90 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        ></div>
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
            LOUIS BUITTON
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light">
            Discover the Art of Travel
          </p>
          <p className="text-lg mb-12 max-w-2xl mx-auto">
            Experience the world of luxury with our exclusive collection of handbags, 
            accessories, and timeless pieces that define elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/products"
              className="bg-lv-gold text-lv-dark px-8 py-4 font-semibold rounded-none hover:bg-yellow-500 transition-all duration-300 flex items-center justify-center group"
            >
              Explore Collection
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/products"
              className="border-2 border-white text-white px-8 py-4 font-semibold rounded-none hover:bg-white hover:text-lv-dark transition-all duration-300"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-lv-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-lv-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-lv-dark" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold mb-4">Authentic Luxury</h3>
              <p className="text-gray-600">
                Every piece is carefully crafted with the finest materials and attention to detail.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-lv-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-lv-dark" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold mb-4">Free Worldwide Shipping</h3>
              <p className="text-gray-600">
                Complimentary shipping on all orders with express delivery options available.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-lv-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-lv-dark" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold mb-4">Exclusive Service</h3>
              <p className="text-gray-600">
                Personal styling consultations and exclusive access to limited collections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-lv-dark mb-4">
              Featured Collection
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our most coveted pieces, carefully selected for their timeless appeal and exceptional craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/products"
              className="inline-flex items-center bg-lv-dark text-white px-8 py-4 font-semibold rounded-none hover:bg-lv-brown transition-all duration-300 group"
            >
              View All Products
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Luxury Experience Section */}
      <section className="py-20 bg-lv-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
                The Art of Luxury
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                For over 160 years, Louis Buitton has been synonymous with luxury travel and exceptional craftsmanship. 
                Each piece tells a story of elegance, innovation, and timeless style.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-lv-gold rounded-full mr-4"></div>
                  <span>Handcrafted with the finest materials</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-lv-gold rounded-full mr-4"></div>
                  <span>Exclusive designs and limited editions</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-lv-gold rounded-full mr-4"></div>
                  <span>Personalized service and styling</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div 
                className="aspect-square bg-cover bg-center rounded-lg luxury-shadow"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')"
                }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-lv-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-4xl font-bold text-lv-dark mb-4">
            Stay in the Loop
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Be the first to discover new collections and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-lv-gold"
            />
            <button className="bg-lv-dark text-white px-8 py-3 font-semibold hover:bg-lv-brown transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
