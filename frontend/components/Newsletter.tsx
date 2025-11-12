'use client'

import { motion } from 'framer-motion'
import { FiMail, FiSend } from 'react-icons/fi'

export default function Newsletter() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="w-16 h-16 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
            <FiMail className="text-white" size={32} />
          </div>
          
          <h2 className="text-4xl font-display font-bold text-white mb-4">
            Get Travel Inspiration
          </h2>
          <p className="text-primary-100 text-lg mb-8">
            Subscribe to our newsletter for exclusive deals and travel tips
          </p>

          <div className="max-w-xl mx-auto">
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full outline-none text-gray-900 focus:ring-2 focus:ring-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-accent-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-accent-600 transition flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Subscribe</span>
                <FiSend size={18} />
              </motion.button>
            </form>

            <p className="text-primary-100 text-sm mt-4 flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No spam, unsubscribe anytime</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
