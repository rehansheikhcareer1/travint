'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMapPin, FiSearch, FiArrowLeft, FiStar, FiUsers, FiCalendar } from 'react-icons/fi'
import Link from 'next/link'
import { useParams } from 'next/navigation'

// Country data with cities
const countryData: any = {
  france: {
    name: 'France',
    description: 'Experience the romance, culture, and exquisite cuisine of France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920',
    cities: [
      { name: 'Paris', tours: 25, rating: 4.9, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600', popular: true },
      { name: 'Nice', tours: 12, rating: 4.7, image: 'https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=600', popular: true },
      { name: 'Lyon', tours: 8, rating: 4.6, image: 'https://images.unsplash.com/photo-1524396309943-e03f5249f002?w=600', popular: false },
      { name: 'Marseille', tours: 10, rating: 4.5, image: 'https://images.unsplash.com/photo-1590767950092-42b8362368da?w=600', popular: false },
      { name: 'Bordeaux', tours: 9, rating: 4.8, image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=600', popular: true },
      { name: 'Strasbourg', tours: 7, rating: 4.6, image: 'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=600', popular: false },
      { name: 'Toulouse', tours: 6, rating: 4.5, image: 'https://images.unsplash.com/photo-1555992336-fb0d29498b13?w=600', popular: false },
      { name: 'Cannes', tours: 11, rating: 4.7, image: 'https://images.unsplash.com/photo-1558862107-d49ef2a04d72?w=600', popular: true },
      { name: 'Versailles', tours: 8, rating: 4.8, image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600', popular: false },
      { name: 'Mont Saint-Michel', tours: 5, rating: 4.9, image: 'https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?w=600', popular: true },
    ]
  },
  italy: {
    name: 'Italy',
    description: 'Discover ancient history, art, and world-class cuisine in Italy',
    image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1920',
    cities: [
      { name: 'Rome', tours: 28, rating: 4.9, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600', popular: true },
      { name: 'Venice', tours: 18, rating: 4.8, image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600', popular: true },
      { name: 'Florence', tours: 15, rating: 4.9, image: 'https://images.unsplash.com/photo-1541017097010-9c8f1b48f9df?w=600', popular: true },
      { name: 'Milan', tours: 12, rating: 4.7, image: 'https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=600', popular: false },
      { name: 'Naples', tours: 10, rating: 4.6, image: 'https://images.unsplash.com/photo-1534445538923-ab38438550d8?w=600', popular: false },
      { name: 'Pisa', tours: 8, rating: 4.7, image: 'https://images.unsplash.com/photo-1585155770928-a3e5d4d5c3d9?w=600', popular: true },
      { name: 'Verona', tours: 7, rating: 4.6, image: 'https://images.unsplash.com/photo-1589993668507-7c0e0a5c0d8e?w=600', popular: false },
      { name: 'Bologna', tours: 6, rating: 4.5, image: 'https://images.unsplash.com/photo-1590767950092-42b8362368da?w=600', popular: false },
      { name: 'Amalfi Coast', tours: 14, rating: 4.9, image: 'https://images.unsplash.com/photo-1534445538923-ab38438550d8?w=600', popular: true },
      { name: 'Cinque Terre', tours: 9, rating: 4.8, image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600', popular: true },
    ]
  },
  japan: {
    name: 'Japan',
    description: 'Explore the perfect blend of ancient traditions and modern innovation',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920',
    cities: [
      { name: 'Tokyo', tours: 32, rating: 4.9, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600', popular: true },
      { name: 'Kyoto', tours: 24, rating: 4.9, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600', popular: true },
      { name: 'Osaka', tours: 18, rating: 4.8, image: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=600', popular: true },
      { name: 'Hiroshima', tours: 10, rating: 4.7, image: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=600', popular: false },
      { name: 'Nara', tours: 8, rating: 4.8, image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600', popular: false },
      { name: 'Hakone', tours: 12, rating: 4.7, image: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=600', popular: true },
      { name: 'Yokohama', tours: 9, rating: 4.6, image: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=600', popular: false },
      { name: 'Sapporo', tours: 11, rating: 4.7, image: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=600', popular: false },
      { name: 'Nikko', tours: 7, rating: 4.8, image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600', popular: false },
      { name: 'Mount Fuji', tours: 15, rating: 4.9, image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600', popular: true },
    ]
  },
  india: {
    name: 'India',
    description: 'Experience the vibrant colors, rich culture, and diverse landscapes of India',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920',
    cities: [
      { name: 'Delhi', tours: 22, rating: 4.7, image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600', popular: true },
      { name: 'Agra', tours: 18, rating: 4.9, image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600', popular: true },
      { name: 'Jaipur', tours: 16, rating: 4.8, image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600', popular: true },
      { name: 'Mumbai', tours: 20, rating: 4.6, image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600', popular: true },
      { name: 'Goa', tours: 15, rating: 4.8, image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600', popular: true },
      { name: 'Kerala', tours: 14, rating: 4.9, image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600', popular: true },
      { name: 'Udaipur', tours: 12, rating: 4.8, image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600', popular: false },
      { name: 'Varanasi', tours: 11, rating: 4.7, image: 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=600', popular: false },
      { name: 'Rishikesh', tours: 10, rating: 4.7, image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600', popular: false },
      { name: 'Bangalore', tours: 13, rating: 4.6, image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600', popular: false },
      { name: 'Kolkata', tours: 9, rating: 4.5, image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=600', popular: false },
      { name: 'Ladakh', tours: 8, rating: 4.9, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', popular: true },
      { name: 'Mysore', tours: 7, rating: 4.6, image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600', popular: false },
      { name: 'Amritsar', tours: 8, rating: 4.7, image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=600', popular: false },
      { name: 'Shimla', tours: 6, rating: 4.5, image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600', popular: false },
    ]
  },
  thailand: {
    name: 'Thailand',
    description: 'Discover tropical beaches, ancient temples, and vibrant street life',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1920',
    cities: [
      { name: 'Bangkok', tours: 20, rating: 4.7, image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600', popular: true },
      { name: 'Phuket', tours: 16, rating: 4.8, image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600', popular: true },
      { name: 'Chiang Mai', tours: 14, rating: 4.8, image: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?w=600', popular: true },
      { name: 'Pattaya', tours: 12, rating: 4.6, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600', popular: false },
      { name: 'Krabi', tours: 13, rating: 4.9, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600', popular: true },
      { name: 'Koh Samui', tours: 11, rating: 4.7, image: 'https://images.unsplash.com/photo-1537956965359-7573183d1f57?w=600', popular: false },
      { name: 'Ayutthaya', tours: 8, rating: 4.6, image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600', popular: false },
      { name: 'Hua Hin', tours: 7, rating: 4.5, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600', popular: false },
      { name: 'Phi Phi Islands', tours: 10, rating: 4.9, image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600', popular: true },
      { name: 'Chiang Rai', tours: 6, rating: 4.7, image: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?w=600', popular: false },
    ]
  },
  uae: {
    name: 'UAE',
    description: 'Experience luxury, modern architecture, and desert adventures',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920',
    cities: [
      { name: 'Dubai', tours: 24, rating: 4.8, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600', popular: true },
      { name: 'Abu Dhabi', tours: 18, rating: 4.7, image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=600', popular: true },
      { name: 'Sharjah', tours: 8, rating: 4.5, image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600', popular: false },
      { name: 'Ajman', tours: 5, rating: 4.4, image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600', popular: false },
      { name: 'Ras Al Khaimah', tours: 7, rating: 4.6, image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600', popular: false },
      { name: 'Fujairah', tours: 6, rating: 4.5, image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600', popular: false },
      { name: 'Al Ain', tours: 9, rating: 4.6, image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600', popular: true },
      { name: 'Umm Al Quwain', tours: 4, rating: 4.3, image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600', popular: false },
      { name: 'Hatta', tours: 8, rating: 4.7, image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600', popular: false },
      { name: 'Liwa Oasis', tours: 5, rating: 4.8, image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600', popular: false },
    ]
  },
}

export default function CountryPage() {
  const params = useParams()
  const countrySlug = params.country as string
  const country = countryData[countrySlug]

  const [searchQuery, setSearchQuery] = useState('')
  const [showPopularOnly, setShowPopularOnly] = useState(false)

  if (!country) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Country Not Found</h1>
          <Link href="/destinations" className="text-primary-500 hover:text-primary-600">
            ← Back to Destinations
          </Link>
        </div>
      </div>
    )
  }

  const filteredCities = country.cities.filter((city: any) => {
    const matchesSearch = city.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPopular = !showPopularOnly || city.popular
    return matchesSearch && matchesPopular
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${country.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link 
              href="/destinations"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition"
            >
              <FiArrowLeft size={20} />
              <span>Back to Destinations</span>
            </Link>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
              {country.name}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-8">
              {country.description}
            </p>
            <div className="flex items-center justify-center gap-6 text-white">
              <div className="flex items-center gap-2">
                <FiMapPin size={20} />
                <span>{country.cities.length} Cities</span>
              </div>
              <div className="flex items-center gap-2">
                <FiUsers size={20} />
                <span>{country.cities.reduce((sum: number, city: any) => sum + city.tours, 0)} Tours</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Cities Section */}
      <div className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative w-full md:w-96">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search cities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 outline-none transition"
                />
              </div>

              {/* Popular Toggle */}
              <button
                onClick={() => setShowPopularOnly(!showPopularOnly)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition ${
                  showPopularOnly
                    ? 'bg-accent-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-200'
                }`}
              >
                <FiStar size={16} />
                Popular Cities Only
              </button>
            </div>

            <p className="text-gray-600 mt-4">
              Showing <span className="font-semibold text-gray-900">{filteredCities.length}</span> cities
            </p>
          </motion.div>

          {/* Cities Grid */}
          <AnimatePresence mode="wait">
            {filteredCities.length > 0 ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredCities.map((city: any, index: number) => (
                  <motion.div
                    key={city.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    layout
                  >
                    <Link href={`/cities/${city.name.toLowerCase()}`}>
                      <div className="card-hover relative h-80 rounded-2xl overflow-hidden cursor-pointer group">
                        <img
                          src={city.image}
                          alt={city.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                        
                        {/* Popular Badge */}
                        {city.popular && (
                          <div className="absolute top-4 right-4 bg-accent-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                            <FiStar size={12} />
                            Popular
                          </div>
                        )}

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                          <h3 className="text-2xl font-display font-bold mb-3">
                            {city.name}
                          </h3>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2">
                                <FiCalendar size={14} />
                                <span>{city.tours} Tours</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <FiStar size={14} className="fill-accent-400 text-accent-400" />
                                <span>{city.rating}</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Hover Button */}
                          <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="inline-flex items-center text-accent-400 font-semibold text-sm">
                              View Tours →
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
                  No cities found
                </h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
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
    </div>
  )
}
