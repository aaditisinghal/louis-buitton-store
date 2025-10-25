'use client'

import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { useRouter } from 'next/navigation'
import { CheckCircle, Clock, CreditCard, Shield, Truck } from 'lucide-react'
import Link from 'next/link'

export default function PaymentPage() {
  const { state, clearCart } = useCart()
  const router = useRouter()
  const [paymentStatus, setPaymentStatus] = useState<'processing' | 'success' | 'error'>('processing')
  const [orderNumber, setOrderNumber] = useState('')

  useEffect(() => {
    // Simulate payment processing
    const timer = setTimeout(() => {
      setPaymentStatus('success')
      setOrderNumber(`LB-${Date.now().toString().slice(-8)}`)
      clearCart()
    }, 3000)
    
    return () => clearTimeout(timer)
  }, [clearCart])

  if (state.items.length === 0 && paymentStatus !== 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-playfair text-3xl font-semibold text-lv-dark mb-4">
            No Items in Cart
          </h2>
          <p className="text-gray-600 mb-8">
            Add items to your cart before proceeding to payment.
          </p>
          <Link 
            href="/products"
            className="bg-lv-gold text-lv-dark px-8 py-4 font-semibold hover:bg-yellow-500 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  if (paymentStatus === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white luxury-shadow p-12 rounded-lg">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            
            <h1 className="font-playfair text-4xl font-bold text-lv-dark mb-4">
              Payment Successful!
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Thank you for your purchase. Your order has been confirmed.
            </p>
            
            <div className="bg-lv-cream p-6 rounded-lg mb-8">
              <h3 className="font-semibold text-lg mb-4">Order Details</h3>
              <div className="space-y-2 text-left">
                <div className="flex justify-between">
                  <span>Order Number:</span>
                  <span className="font-semibold">{orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Amount:</span>
                  <span className="font-semibold">${(state.total * 1.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Method:</span>
                  <span className="font-semibold">Credit Card</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-600">
                You will receive an email confirmation shortly with your order details and tracking information.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/products"
                  className="bg-lv-gold text-lv-dark px-8 py-4 font-semibold hover:bg-yellow-500 transition-colors"
                >
                  Continue Shopping
                </Link>
                <button
                  onClick={() => window.print()}
                  className="border border-lv-dark text-lv-dark px-8 py-4 font-semibold hover:bg-lv-dark hover:text-white transition-colors"
                >
                  Print Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-4xl font-bold text-lv-dark mb-4">
            Processing Payment
          </h1>
          <p className="text-xl text-gray-600">
            Please wait while we process your payment securely.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Processing */}
          <div className="bg-white luxury-shadow p-8 rounded-lg">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-lv-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-10 h-10 text-lv-gold animate-pulse" />
              </div>
              <h2 className="font-playfair text-2xl font-semibold mb-4">
                Payment in Progress
              </h2>
              <p className="text-gray-600">
                Your payment is being processed securely. This may take a few moments.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-lv-gold rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <span>Payment information verified</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-lv-gold rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <span>Order details confirmed</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center animate-pulse">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <span>Processing payment...</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-lv-cream rounded-lg">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Shield className="w-4 h-4" />
                <span>Your payment is secured with 256-bit SSL encryption</span>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white luxury-shadow p-8 rounded-lg">
            <h3 className="font-playfair text-2xl font-semibold mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-6">
              {state.items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-gray-600 text-sm">{item.category}</p>
                    <p className="text-lv-gold font-semibold">
                      ${(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-600">Qty: {item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${state.total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${(state.total * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2">
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>${(state.total * 1.08).toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Truck className="w-4 h-4" />
                <span>Free worldwide shipping</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <CreditCard className="w-4 h-4" />
                <span>Secure payment processing</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Shield className="w-4 h-4" />
                <span>30-day return policy</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">
            If you experience any issues, please contact our customer service.
          </p>
        </div>
      </div>
    </div>
  )
}
