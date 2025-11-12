'use client'

import { motion } from 'framer-motion'
import SearchBox from './SearchBox'

export default function Hero() {
  return (
    <div className="relative">
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax Effect */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920)',
            transform: 'scale(1.1)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full" style={{ zIndex: 100 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
              Discover Your Next
              <span className="block gradient-text">Adventure</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto">
              Explore breathtaking destinations across the globe. Your journey begins here.
            </p>

            {/* Enhanced Search Box */}
            <SearchBox />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
