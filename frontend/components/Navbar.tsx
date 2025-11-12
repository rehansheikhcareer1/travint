'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiSearch, FiUser, FiHeart, FiMapPin, FiTrendingUp, FiTag, FiBell } from 'react-icons/fi'

const popularSearches = [
  { name: 'Paris', type: 'City', country: 'France', icon: '🇫🇷' },
  { name: 'Tokyo', type: 'City', country: 'Japan', icon: '🇯🇵' },
  { name: 'Bali', type: 'City', country: 'Indonesia', icon: '🇮🇩' },
  { name: 'Dubai', type: 'City', country: 'UAE', icon: '🇦🇪' },
  { name: 'Maldives', type: 'Country', country: 'Maldives', icon: '🇲🇻' },
  { name: 'Switzerland', type: 'Country', country: 'Switzerland', icon: '🇨🇭' },
  { name: 'Taj Mahal', type: 'Place', country: 'India', icon: '🕌' },
  { name: 'Eiffel Tower', type: 'Place', country: 'France', icon: '🗼' },
]

const notifications = [
  { id: 1, title: '50% Off on Bali Tours!', desc: 'Limited time offer', time: '2h ago', type: 'offer' },
  { id: 2, title: 'New Destination: Iceland', desc: 'Explore the land of fire and ice', time: '5h ago', type: 'new' },
  { id: 3, title: 'Flash Sale: Dubai Packages', desc: 'Save up to 40%', time: '1d ago', type: 'offer' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [showSearch, setShowSearch] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  
  const searchRef = useRef<HTMLDivElement>(null)
  const notifRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrolled(currentScrollY > 20)
      const scrollDifference = Math.abs(currentScrollY - lastScrollY)
      
      if (scrollDifference > 5) {
        if (currentScrollY > lastScrollY && currentScrollY > 150) {
          setVisible(false)
          setIsOpen(false)
        } else if (currentScrollY < lastScrollY) {
          setVisible(true)
        }
        setLastScrollY(currentScrollY)
      }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearch(false)
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfile(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredSearches = popularSearches.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.country.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: visible ? 0 : -100 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-[9999] ${
        scrolled 
          ? 'bg-black/80 backdrop-blur-xl shadow-2xl border-b border-white/10' 
          : 'bg-transparent'
      }`}
      style={{ 
        transition: 'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="text-white font-display font-bold text-2xl">Travint</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/destinations" className="text-white hover:text-accent-400 transition">Destinations</Link>
            <Link href="/tours" className="text-white hover:text-accent-400 transition">Tours</Link>
            <Link href="/about" className="text-white hover:text-accent-400 transition">About</Link>
            <Link href="/contact" className="text-white hover:text-accent-400 transition">Contact</Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {/* Search Icon */}
            <div className="relative" ref={searchRef}>
              <button 
                onClick={() => setShowSearch(!showSearch)}
                className="text-white hover:text-accent-400 transition p-2 hover:bg-white/10 rounded-full"
              >
                <FiSearch size={20} />
              </button>
            </div>

            {/* Notifications Icon */}
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="text-white hover:text-accent-400 transition p-2 hover:bg-white/10 rounded-full relative"
              >
                <FiHeart size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>

            {/* Profile Icon */}
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setShowProfile(!showProfile)}
                className="text-white hover:text-accent-400 transition p-2 hover:bg-white/10 rounded-full"
              >
                <FiUser size={20} />
              </button>
            </div>

            <Link href="/booking" className="bg-accent-500 text-white px-6 py-2 rounded-full hover:bg-accent-600 transition font-medium">
              Book Now
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Search Modal */}
      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-200 z-[9999]"
          >
            <div className="max-w-4xl mx-auto p-6">
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destinations, cities, or places..."
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none text-gray-900"
                  autoFocus
                />
              </div>
              
              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-500 uppercase mb-3">
                  {searchQuery ? 'Search Results' : 'Popular Destinations'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredSearches.map((item, index) => (
                    <Link
                      key={index}
                      href={`/${item.type.toLowerCase()}s/${item.name.toLowerCase()}`}
                      className="flex items-center gap-3 p-3 hover:bg-orange-50 rounded-lg transition group"
                      onClick={() => setShowSearch(false)}
                    >
                      <span className="text-3xl">{item.icon}</span>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 group-hover:text-orange-600">{item.name}</p>
                        <p className="text-sm text-gray-500">{item.type} • {item.country}</p>
                      </div>
                      <FiMapPin className="text-orange-400 opacity-0 group-hover:opacity-100 transition" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notifications Dropdown */}
      <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="absolute top-full right-4 mt-2 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-[9999]"
          >
            <div className="p-4 bg-gradient-to-r from-orange-500 to-red-500">
              <h3 className="text-white font-bold text-lg flex items-center gap-2">
                <FiBell /> Notifications & Offers
              </h3>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.map((notif) => (
                <div key={notif.id} className="p-4 border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      notif.type === 'offer' ? 'bg-orange-100' : 'bg-blue-100'
                    }`}>
                      {notif.type === 'offer' ? <FiTag className="text-orange-600" /> : <FiTrendingUp className="text-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{notif.title}</p>
                      <p className="text-sm text-gray-600">{notif.desc}</p>
                      <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 bg-gray-50 text-center">
              <button className="text-sm text-orange-600 font-medium hover:text-orange-700">
                View All Notifications
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Dropdown */}
      <AnimatePresence>
        {showProfile && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="absolute top-full right-4 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-[9999]"
          >
            {isLoggedIn ? (
              <div>
                <div className="p-6 bg-gradient-to-r from-primary-500 to-accent-500">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-white text-2xl font-bold">
                      R
                    </div>
                    <div>
                      <p className="text-white font-bold">Rehan Sheikh</p>
                      <p className="text-white/80 text-sm">rehan@example.com</p>
                    </div>
                  </div>
                </div>
                <div className="p-2">
                  <Link href="/profile" className="block px-4 py-3 hover:bg-gray-50 rounded-lg transition">
                    My Profile
                  </Link>
                  <Link href="/bookings" className="block px-4 py-3 hover:bg-gray-50 rounded-lg transition">
                    My Bookings
                  </Link>
                  <Link href="/favorites" className="block px-4 py-3 hover:bg-gray-50 rounded-lg transition">
                    Favorites
                  </Link>
                  <Link href="/settings" className="block px-4 py-3 hover:bg-gray-50 rounded-lg transition">
                    Settings
                  </Link>
                  <button className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-600 rounded-lg transition">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6">
                <p className="text-gray-600 mb-4">Sign in to access your profile and bookings</p>
                <Link href="/auth/signin" className="block w-full bg-orange-500 text-white text-center py-3 rounded-lg font-medium hover:bg-orange-600 transition mb-2">
                  Sign In
                </Link>
                <Link href="/auth/signup" className="block w-full border-2 border-orange-500 text-orange-500 text-center py-3 rounded-lg font-medium hover:bg-orange-50 transition">
                  Sign Up
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="md:hidden glass-dark">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <Link href="/destinations" className="block text-white hover:text-accent-400 py-2">Destinations</Link>
            <Link href="/tours" className="block text-white hover:text-accent-400 py-2">Tours</Link>
            <Link href="/about" className="block text-white hover:text-accent-400 py-2">About</Link>
            <Link href="/contact" className="block text-white hover:text-accent-400 py-2">Contact</Link>
            <Link href="/booking" className="block bg-accent-500 text-white px-6 py-2 rounded-full text-center hover:bg-accent-600 transition">
              Book Now
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
