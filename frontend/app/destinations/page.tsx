'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMapPin, FiSearch, FiGlobe, FiTrendingUp } from 'react-icons/fi'
import Link from 'next/link'

const allCountries = [
  { name: 'France', continent: 'Europe', cities: 10, tours: 45, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600', popular: true },
  { name: 'Italy', continent: 'Europe', cities: 10, tours: 38, image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600', popular: true },
  { name: 'Japan', continent: 'Asia', cities: 10, tours: 52, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600', popular: true },
  { name: 'India', continent: 'Asia', cities: 15, tours: 58, image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600', popular: true },
  { name: 'Thailand', continent: 'Asia', cities: 10, tours: 34, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600', popular: true },
  { name: 'UAE', continent: 'Asia', cities: 10, tours: 28, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600', popular: true },
  { name: 'Australia', continent: 'Oceania', cities: 10, tours: 31, image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600', popular: false },
  { name: 'Spain', continent: 'Europe', cities: 10, tours: 42, image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600', popular: true },
  { name: 'USA', continent: 'North America', cities: 10, tours: 67, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600', popular: true },
  { name: 'Turkey', continent: 'Asia', cities: 10, tours: 29, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600', popular: false },
  { name: 'Indonesia', continent: 'Asia', cities: 10, tours: 36, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600', popular: true },
  { name: 'UK', continent: 'Europe', cities: 10, tours: 41, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600', popular: false },
  { name: 'Greece', continent: 'Europe', cities: 10, tours: 33, image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600', popular: false },
]

const continents = ['All', 'Asia', 'Europe', 'North America', 'Oceania']

export default function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedContinent, setSelectedContinent] = useState('All')
  const [showPopularOnly, setShowPopularOnly] = useState(false)

  const filteredCountries = allCountries.filter(country => {
    const matchesSearch = country.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesContinent = selectedContinent === 'All' || country.continent === selectedContinent
    const matchesPopular = !showPopularOnly || country.popular
    return matchesSearch && matchesContinent && matchesPopular
  })

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-4">
            Explore Destinations
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing places around the world. {filteredCountries.length} destinations waiting for you.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-primary-500 outline-none transition text-gray-900 placeholder-gray-400"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Continent Filter */}
            <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start">
              <span className="text-sm font-semibold text-gray-600 mr-2">
                <FiGlobe className="inline mr-1" />
                Continent:
              </span>
              {continents.map((continent) => (
                <button
                  key={continent}
                  onClick={() => setSelectedContinent(continent)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedContinent === continent
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {continent}
                </button>
              ))}
            </div>

            {/* Popular Toggle */}
            <button
              onClick={() => setShowPopularOnly(!showPopularOnly)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${
                showPopularOnly
                  ? 'bg-accent-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <FiTrendingUp size={16} />
              Popular Only
            </button>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6 text-center md:text-left"
        >
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredCountries.length}</span> destinations
          </p>
        </motion.div>

        {/* Countries Grid */}
        <AnimatePresence mode="wait">
          {filteredCountries.length > 0 ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {filteredCountries.map((country, index) => (
                <motion.div
                  key={country.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  layout
                >
                  <Link href={`/destinations/${country.name.toLowerCase()}`}>
                    <div className="card-hover relative h-80 md:h-96 rounded-2xl overflow-hidden cursor-pointer group">
                      <img
                        src={country.image}
                        alt={country.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      
                      {/* Popular Badge */}
                      {country.popular && (
                        <div className="absolute top-4 right-4 bg-accent-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                          <FiTrendingUp size={12} />
                          Popular
                        </div>
                      )}

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-2xl md:text-3xl font-display font-bold mb-3">
                          {country.name}
                        </h3>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-gray-200">
                            <FiMapPin size={16} />
                            <span className="text-sm">{country.cities} Cities</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-200">
                            <FiGlobe size={16} />
                            <span className="text-sm">{country.tours} Tours Available</span>
                          </div>
                        </div>
                        
                        {/* Hover Button */}
                        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="inline-flex items-center text-accent-400 font-semibold text-sm">
                            Explore Now →
                          </div>
                        </div>
                      </div>

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/10 transition-all duration-300" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <FiMapPin className="text-gray-400" size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                No destinations found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or filters
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedContinent('All')
                  setShowPopularOnly(false)
                }}
                className="bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition font-medium"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
