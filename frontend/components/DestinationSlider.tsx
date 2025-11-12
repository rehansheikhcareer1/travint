'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { FiMapPin } from 'react-icons/fi'

const destinations = [
  { name: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600' },
  { name: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600' },
  { name: 'Dubai', country: 'UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600' },
  { name: 'Bali', country: 'Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600' },
  { name: 'New York', country: 'USA', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600' },
  { name: 'Barcelona', country: 'Spain', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600' },
  { name: 'Sydney', country: 'Australia', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600' },
  { name: 'Istanbul', country: 'Turkey', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600' },
]

export default function DestinationSlider() {
  const router = useRouter()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollAmount = 0
    const scrollStep = 0.5

    const autoScroll = () => {
      scrollAmount += scrollStep
      if (scrollContainer) {
        scrollContainer.scrollLeft = scrollAmount
        
        // Reset when reaching end
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0
        }
      }
    }

    const interval = setInterval(autoScroll, 20)

    // Pause on hover
    const handleMouseEnter = () => clearInterval(interval)
    const handleMouseLeave = () => {
      clearInterval(interval)
      setInterval(autoScroll, 20)
    }

    scrollContainer.addEventListener('mouseenter', handleMouseEnter)
    scrollContainer.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      clearInterval(interval)
      scrollContainer?.removeEventListener('mouseenter', handleMouseEnter)
      scrollContainer?.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white relative z-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
            Popular Destinations
          </h2>
          <p className="text-gray-600 text-lg">
            Explore the world's most amazing places
          </p>
        </motion.div>
      </div>

      <div
        ref={scrollRef}
        className="flex space-x-6 overflow-x-hidden px-4"
        style={{ scrollBehavior: 'auto' }}
      >
        {/* Duplicate for infinite scroll effect */}
        {[...destinations, ...destinations].map((dest, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push(`/destination/${dest.name.toLowerCase()}`)}
            className="flex-shrink-0 w-80 h-96 relative rounded-2xl overflow-hidden cursor-pointer group"
          >
            <img
              src={dest.image}
              alt={dest.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <FiMapPin className="text-accent-400" />
                <span className="text-sm text-gray-300">{dest.country}</span>
              </div>
              <h3 className="text-3xl font-display font-bold">{dest.name}</h3>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/20 transition-all duration-300" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
