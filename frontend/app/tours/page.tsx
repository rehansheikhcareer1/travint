'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiStar, FiTrendingUp, FiGlobe, FiSearch } from 'react-icons/fi'
import Link from 'next/link'

// Sample cities - will add more
const allCities = [
  { name: 'Paris', country: 'France', rating: 4.9, tours: 45, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600', category: 'top10' },
  { name: 'Tokyo', country: 'Japan', rating: 4.9, tours: 52, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600', category: 'top10' },
  { name: 'Dubai', country: 'UAE', rating: 4.8, tours: 38, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600', category: 'top10' },
  { name: 'London', country: 'UK', rating: 4.8, tours: 56, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600', category: 'top10' },
  { name: 'Rome', country: 'Italy', rating: 4.9, tours: 42, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600', category: 'top10' },
  { name: 'Barcelona', country: 'Spain', rating: 4.8, tours: 39, image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600', category: 'top10' },
  { name: 'Bali', country: 'Indonesia', rating: 4.9, tours: 36, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600', category: 'top10' },
  { name: 'Bangkok', country: 'Thailand', rating: 4.7, tours: 34, image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600', category: 'top10' },
  { name: 'Istanbul', country: 'Turkey', rating: 4.7, tours: 29, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600', category: 'top10' },
  { name: 'New York', country: 'USA', rating: 4.8, tours: 67, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600', category: 'top10' }
]

export default function ToursPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredCities = allCities.filter(city => 
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    city.country.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-4">Explore All Tours</h1>
          <p className="text-lg text-gray-600">Discover amazing cities around the world</p>
        </motion.div>

        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search cities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-primary-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCities.map((city) => (
            <Link key={city.name} href={`/cities/${city.name.toLowerCase()}`}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer group">
                <div className="relative h-48 overflow-hidden">
                  <img src={city.image} alt={city.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-display font-bold text-white mb-1">{city.name}</h3>
                    <div className="flex items-center justify-between text-white text-sm">
                      <div className="flex items-center gap-1">
                        <FiMapPin size={14} />
                        <span>{city.country}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiStar className="fill-accent-400 text-accent-400" size={14} />
                        <span>{city.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{city.tours} Tours</span>
                    <span className="text-primary-600 font-semibold">Explore →</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
