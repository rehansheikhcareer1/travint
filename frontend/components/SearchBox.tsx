'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiMapPin, FiCalendar, FiUsers, FiX } from 'react-icons/fi'

interface Suggestion {
  id: number
  name: string
  type: 'city' | 'country'
  country?: string
}

const popularDestinations = [
  { id: 1, name: 'Paris', type: 'city' as const, country: 'France' },
  { id: 2, name: 'Tokyo', type: 'city' as const, country: 'Japan' },
  { id: 3, name: 'Dubai', type: 'city' as const, country: 'UAE' },
  { id: 4, name: 'Bali', type: 'city' as const, country: 'Indonesia' },
  { id: 5, name: 'New York', type: 'city' as const, country: 'USA' },
  { id: 6, name: 'Barcelona', type: 'city' as const, country: 'Spain' },
  { id: 7, name: 'Sydney', type: 'city' as const, country: 'Australia' },
  { id: 8, name: 'Istanbul', type: 'city' as const, country: 'Turkey' },
  { id: 9, name: 'London', type: 'city' as const, country: 'UK' },
  { id: 10, name: 'Rome', type: 'city' as const, country: 'Italy' },
]

export default function SearchBox() {
  const [location, setLocation] = useState('')
  const [showLocationDropdown, setShowLocationDropdown] = useState(false)
  const [filteredSuggestions, setFilteredSuggestions] = useState<Suggestion[]>([])
  
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [showDatePicker, setShowDatePicker] = useState(false)
  
  const [guests, setGuests] = useState(2)
  const [showGuestPicker, setShowGuestPicker] = useState(false)
  
  const locationRef = useRef<HTMLDivElement>(null)
  const dateRef = useRef<HTMLDivElement>(null)
  const guestRef = useRef<HTMLDivElement>(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (locationRef.current && !locationRef.current.contains(event.target as Node)) {
        setShowLocationDropdown(false)
      }
      if (dateRef.current && !dateRef.current.contains(event.target as Node)) {
        setShowDatePicker(false)
      }
      if (guestRef.current && !guestRef.current.contains(event.target as Node)) {
        setShowGuestPicker(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Filter suggestions based on input
  useEffect(() => {
    if (location.trim()) {
      const filtered = popularDestinations.filter(dest =>
        dest.name.toLowerCase().includes(location.toLowerCase()) ||
        dest.country?.toLowerCase().includes(location.toLowerCase())
      )
      setFilteredSuggestions(filtered)
    } else {
      setFilteredSuggestions(popularDestinations)
    }
  }, [location])

  const handleLocationSelect = (destination: Suggestion) => {
    setLocation(`${destination.name}, ${destination.country}`)
    setShowLocationDropdown(false)
  }

  const handleSearch = () => {
    console.log('Searching...', { location, checkIn, checkOut, guests })
    // Add your search logic here
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className="glass max-w-5xl mx-auto rounded-2xl p-4 md:p-6 shadow-2xl relative z-50"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
        
        {/* Location Input */}
        <div ref={locationRef} className="relative md:col-span-4 z-[100]">
          <div 
            className={`flex items-center space-x-3 bg-white/10 rounded-xl px-4 py-3 cursor-pointer transition-all ${
              showLocationDropdown ? 'ring-2 ring-accent-400' : ''
            }`}
            onClick={() => setShowLocationDropdown(true)}
          >
            <FiMapPin className="text-accent-400 flex-shrink-0" size={20} />
            <div className="flex-1 min-w-0">
              <label className="text-xs text-gray-300 block">Where to?</label>
              <input
                type="text"
                placeholder="Search destinations"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="bg-transparent text-white placeholder-gray-400 outline-none w-full text-sm md:text-base"
              />
            </div>
            {location && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setLocation('')
                }}
                className="text-gray-400 hover:text-white"
              >
                <FiX size={16} />
              </button>
            )}
          </div>

          {/* Location Dropdown */}
          <AnimatePresence>
            {showLocationDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-2xl overflow-hidden max-h-80 overflow-y-auto"
                style={{ zIndex: 99999 }}
              >
                <div className="p-2">
                  {filteredSuggestions.length > 0 ? (
                    <>
                      <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">
                        {location ? 'Search Results' : 'Popular Destinations'}
                      </div>
                      {filteredSuggestions.map((dest) => (
                        <button
                          key={dest.id}
                          onClick={() => handleLocationSelect(dest)}
                          className="w-full flex items-center space-x-3 px-3 py-3 hover:bg-gray-100 rounded-lg transition text-left"
                        >
                          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FiMapPin className="text-primary-600" size={18} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-gray-900">{dest.name}</div>
                            <div className="text-sm text-gray-500">{dest.country}</div>
                          </div>
                        </button>
                      ))}
                    </>
                  ) : (
                    <div className="px-3 py-8 text-center text-gray-500">
                      No destinations found
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Date Inputs */}
        <div ref={dateRef} className="relative md:col-span-4 z-[90]">
          <div 
            className={`flex items-center space-x-3 bg-white/10 rounded-xl px-4 py-3 cursor-pointer transition-all ${
              showDatePicker ? 'ring-2 ring-accent-400' : ''
            }`}
            onClick={() => setShowDatePicker(true)}
          >
            <FiCalendar className="text-accent-400 flex-shrink-0" size={20} />
            <div className="flex-1 min-w-0">
              <label className="text-xs text-gray-300 block">When?</label>
              <div className="flex items-center space-x-2">
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="bg-transparent text-white outline-none w-full text-sm md:text-base"
                  placeholder="Check in"
                />
              </div>
            </div>
          </div>

          {/* Date Picker Dropdown */}
          <AnimatePresence>
            {showDatePicker && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-2xl p-4"
                style={{ zIndex: 99999 }}
              >
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                  </div>
                  <button
                    onClick={() => setShowDatePicker(false)}
                    className="w-full bg-primary-500 text-white py-2 rounded-lg hover:bg-primary-600 transition font-medium"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Guests Input */}
        <div ref={guestRef} className="relative md:col-span-3 z-[80]">
          <div 
            className={`flex items-center space-x-3 bg-white/10 rounded-xl px-4 py-3 cursor-pointer transition-all ${
              showGuestPicker ? 'ring-2 ring-accent-400' : ''
            }`}
            onClick={() => setShowGuestPicker(true)}
          >
            <FiUsers className="text-accent-400 flex-shrink-0" size={20} />
            <div className="flex-1 min-w-0">
              <label className="text-xs text-gray-300 block">Guests</label>
              <div className="text-white font-medium text-sm md:text-base">
                {guests} {guests === 1 ? 'Guest' : 'Guests'}
              </div>
            </div>
          </div>

          {/* Guest Picker Dropdown */}
          <AnimatePresence>
            {showGuestPicker && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-2xl p-4"
                style={{ zIndex: 99999 }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-medium">Guests</span>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setGuests(Math.max(1, guests - 1))}
                        className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold text-gray-700"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-semibold text-gray-900">
                        {guests}
                      </span>
                      <button
                        onClick={() => setGuests(Math.min(20, guests + 1))}
                        className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold text-gray-700"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowGuestPicker(false)}
                    className="w-full bg-primary-500 text-white py-2 rounded-lg hover:bg-primary-600 transition font-medium"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Search Button */}
        <div className="md:col-span-1 flex items-center">
          <button 
            onClick={handleSearch}
            className="w-full bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl py-3 font-semibold hover:from-accent-600 hover:to-accent-700 transition flex items-center justify-center"
          >
            <span>Search</span>
          </button>
        </div>
      </div>

      {/* Selected Info Display */}
      {(location || checkIn || guests > 1) && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 pt-4 border-t border-white/20"
        >
          <div className="flex flex-wrap gap-2">
            {location && (
              <div className="bg-white/20 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-2">
                <FiMapPin size={14} />
                <span>{location}</span>
                <button onClick={() => setLocation('')} className="hover:text-accent-400">
                  <FiX size={14} />
                </button>
              </div>
            )}
            {checkIn && (
              <div className="bg-white/20 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-2">
                <FiCalendar size={14} />
                <span>{checkIn}</span>
                {checkOut && <span>→ {checkOut}</span>}
              </div>
            )}
            {guests > 1 && (
              <div className="bg-white/20 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-2">
                <FiUsers size={14} />
                <span>{guests} Guests</span>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
