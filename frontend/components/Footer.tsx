'use client'

import Link from 'next/link'
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="text-white font-display font-bold text-2xl">
                Travint
              </span>
            </div>
            <p className="text-sm mb-4">
              Discover amazing destinations and create unforgettable memories with Travint.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent-400 transition">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="hover:text-accent-400 transition">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="hover:text-accent-400 transition">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="hover:text-accent-400 transition">
                <FiYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/destinations" className="hover:text-accent-400 transition">Destinations</Link></li>
              <li><Link href="/tours" className="hover:text-accent-400 transition">Tours</Link></li>
              <li><Link href="/about" className="hover:text-accent-400 transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-accent-400 transition">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-accent-400 transition">Blog</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/faq" className="hover:text-accent-400 transition">FAQ</Link></li>
              <li><Link href="/terms" className="hover:text-accent-400 transition">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-accent-400 transition">Privacy Policy</Link></li>
              <li><Link href="/cancellation" className="hover:text-accent-400 transition">Cancellation Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <FiMapPin className="mt-1 flex-shrink-0" />
                <span>123 Travel Street, Adventure City</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiPhone />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiMail />
                <span>hello@travint.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Travint. Crafted with passion by Rehan.</p>
        </div>
      </div>
    </footer>
  )
}
