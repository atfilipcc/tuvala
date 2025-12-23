import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Order Confirmed',
  description: 'Thank you for your purchase',
}

export default function SuccessPage() {
  return (
    <div className="page-transition pt-24 pb-16 min-h-[80vh] flex items-center justify-center">
      <div className="max-w-xl mx-auto px-4 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-success/10 rounded-full mb-8">
          <CheckCircle className="text-success" size={40} />
        </div>

        <h1 className="font-playfair text-3xl md:text-4xl font-semibold mb-4">
          Thank You!
        </h1>

        <p className="text-foreground-muted text-lg mb-8">
          Your order has been confirmed. You&apos;ll receive an email with your order details shortly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="inline-block border border-border hover:border-accent text-foreground hover:text-accent font-medium px-6 py-3 rounded-sm transition-colors duration-200 uppercase tracking-widest text-sm"
          >
            Continue Shopping
          </Link>
          <Link
            href="/gallery"
            className="inline-block bg-accent hover:bg-accent-hover text-background font-medium px-6 py-3 rounded-sm transition-colors duration-200 uppercase tracking-widest text-sm"
          >
            View Gallery
          </Link>
        </div>
      </div>
    </div>
  )
}

