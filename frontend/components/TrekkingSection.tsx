'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { FiMapPin, FiTrendingUp, FiClock, FiThermometer } from 'react-icons/fi'
import { GiMountainClimbing, GiMountains } from 'react-icons/gi'

// 25 best trekking destinations worldwide
const trekkingDestinations = [
  // India - Kashmir & Himalayas
  { id: 1, name: 'Kashmir Great Lakes', location: 'Kashmir, India', difficulty: 'Moderate', duration: '7-9 days', bestTime: 'July-Sep', altitude: '13,750 ft', image: '/trekking/valley-of-flowers.jpg', country: 'India' },
  { id: 2, name: 'Roopkund Trek', location: 'Uttarakhand, India', difficulty: 'Moderate', duration: '8 days', bestTime: 'May-Jun, Sep-Oct', altitude: '15,696 ft', image: '/trekking/roopkund.jpg', country: 'India' },
  { id: 3, name: 'Valley of Flowers', location: 'Uttarakhand, India', difficulty: 'Easy', duration: '6 days', bestTime: 'July-Sep', altitude: '14,400 ft', image: '/trekking/valley-of-flowers.jpg', country: 'India' },
  { id: 4, name: 'Hampta Pass', location: 'Manali, India', difficulty: 'Easy-Moderate', duration: '5 days', bestTime: 'June-Oct', altitude: '14,100 ft', image: '/trekking/hampta-pass.jpg', country: 'India' },
  { id: 5, name: 'Triund Trek', location: 'Dharamshala, India', difficulty: 'Easy', duration: '2 days', bestTime: 'Mar-Jun, Sep-Dec', altitude: '9,350 ft', image: '/trekking/markha-valley.jpg', country: 'India' },
  { id: 6, name: 'Kedarkantha Trek', location: 'Uttarakhand, India', difficulty: 'Easy-Moderate', duration: '6 days', bestTime: 'Dec-Apr', altitude: '12,500 ft', image: '/trekking/kedarkantha.jpg', country: 'India' },
  { id: 7, name: 'Chadar Trek', location: 'Ladakh, India', difficulty: 'Difficult', duration: '9 days', bestTime: 'Jan-Feb', altitude: '11,150 ft', image: '/trekking/chadar-trek.jpg', country: 'India' },
  { id: 8, name: 'Markha Valley', location: 'Ladakh, India', difficulty: 'Moderate', duration: '7 days', bestTime: 'June-Sep', altitude: '17,060 ft', image: '/trekking/markha-valley.jpg', country: 'India' },
  { id: 9, name: 'Pin Parvati Pass', location: 'Himachal, India', difficulty: 'Difficult', duration: '11 days', bestTime: 'July-Sep', altitude: '17,457 ft', image: '/trekking/pin-parvati.jpg', country: 'India' },
  { id: 10, name: 'Goechala Trek', location: 'Sikkim, India', difficulty: 'Moderate-Difficult', duration: '10 days', bestTime: 'Apr-May, Oct-Nov', altitude: '16,207 ft', image: '/trekking/goechala.jpg', country: 'India' },
  
  // Nepal
  { id: 11, name: 'Everest Base Camp', location: 'Nepal', difficulty: 'Moderate', duration: '12-14 days', bestTime: 'Mar-May, Sep-Nov', altitude: '17,598 ft', image: '/trekking/everest.jpg', country: 'Nepal' },
  { id: 12, name: 'Annapurna Circuit', location: 'Nepal', difficulty: 'Moderate', duration: '15-20 days', bestTime: 'Mar-May, Oct-Nov', altitude: '17,769 ft', image: '/trekking/annapurna.jpg', country: 'Nepal' },
  { id: 13, name: 'Langtang Valley', location: 'Nepal', difficulty: 'Easy-Moderate', duration: '7-10 days', bestTime: 'Mar-May, Sep-Nov', altitude: '12,467 ft', image: '/trekking/langtang.jpg', country: 'Nepal' },
  
  // Switzerland & Europe
  { id: 14, name: 'Tour du Mont Blanc', location: 'Switzerland/France/Italy', difficulty: 'Moderate', duration: '11 days', bestTime: 'June-Sep', altitude: '8,100 ft', image: '/trekking/mont-blanc.jpg', country: 'Switzerland' },
  { id: 15, name: 'Matterhorn Trek', location: 'Switzerland', difficulty: 'Moderate-Difficult', duration: '6 days', bestTime: 'July-Sep', altitude: '10,170 ft', image: '/trekking/matterhorn.jpg', country: 'Switzerland' },
  { id: 16, name: 'Eiger Trail', location: 'Switzerland', difficulty: 'Easy-Moderate', duration: '2 days', bestTime: 'June-Oct', altitude: '8,038 ft', image: '/trekking/eiger.jpg', country: 'Switzerland' },
  { id: 17, name: 'Jungfrau Region', location: 'Switzerland', difficulty: 'Easy', duration: '3-5 days', bestTime: 'June-Sep', altitude: '7,500 ft', image: '/trekking/jungfrau.jpg', country: 'Switzerland' },
  
  // New Zealand
  { id: 18, name: 'Milford Track', location: 'New Zealand', difficulty: 'Moderate', duration: '4 days', bestTime: 'Oct-Apr', altitude: '3,510 ft', image: '/trekking/milford.jpg', country: 'New Zealand' },
  { id: 19, name: 'Routeburn Track', location: 'New Zealand', difficulty: 'Moderate', duration: '3 days', bestTime: 'Nov-Apr', altitude: '4,429 ft', image: '/trekking/routeburn.jpg', country: 'New Zealand' },
  
  // Peru
  { id: 20, name: 'Inca Trail', location: 'Peru', difficulty: 'Moderate', duration: '4 days', bestTime: 'May-Sep', altitude: '13,828 ft', image: '/trekking/salkantay.jpg', country: 'Peru' },
  { id: 21, name: 'Salkantay Trek', location: 'Peru', difficulty: 'Moderate-Difficult', duration: '5 days', bestTime: 'Apr-Oct', altitude: '15,213 ft', image: '/trekking/salkantay.jpg', country: 'Peru' },
  
  // Patagonia
  { id: 22, name: 'Torres del Paine W Trek', location: 'Chile', difficulty: 'Moderate', duration: '5 days', bestTime: 'Nov-Mar', altitude: '3,000 ft', image: '/trekking/torres-del-paine.jpg', country: 'Chile' },
  { id: 23, name: 'Fitz Roy Trek', location: 'Argentina', difficulty: 'Moderate', duration: '3 days', bestTime: 'Dec-Feb', altitude: '4,265 ft', image: '/trekking/fitz-roy.jpg', country: 'Argentina' },
  
  // Norway
  { id: 24, name: 'Trolltunga', location: 'Norway', difficulty: 'Moderate-Difficult', duration: '1 day', bestTime: 'June-Sep', altitude: '3,600 ft', image: '/trekking/trolltunga.jpg', country: 'Norway' },
  { id: 25, name: 'Preikestolen', location: 'Norway', difficulty: 'Moderate', duration: '1 day', bestTime: 'May-Sep', altitude: '1,982 ft', image: '/trekking/preikestolen.jpg', country: 'Norway' },
]

export default function TrekkingSection() {
  const router = useRouter()
  const [filter, setFilter] = useState('All')
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const countries = ['All', 'India', 'Nepal', 'Switzerland', 'New Zealand', 'Peru', 'Chile', 'Argentina', 'Norway']
  
  const filteredTreks = filter === 'All' 
    ? trekkingDestinations 
    : trekkingDestinations.filter(trek => trek.country === filter)

  const getDifficultyColor = (difficulty: string) => {
    if (difficulty.includes('Easy')) return 'bg-green-100 text-green-700'
    if (difficulty.includes('Moderate')) return 'bg-yellow-100 text-yellow-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <GiMountainClimbing className="text-orange-500 text-5xl" />
            <h2 className="text-5xl md:text-6xl font-bold text-white">
              Epic <span className="text-orange-500">Trekking</span> Adventures
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Conquer the world's most breathtaking trails. From the Himalayas to the Alps, your adventure awaits.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {countries.map((country) => (
            <button
              key={country}
              onClick={() => setFilter(country)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === country
                  ? 'bg-orange-500 text-white shadow-lg scale-105'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {country}
            </button>
          ))}
        </div>

        {/* Trekking Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTreks.map((trek, index) => (
            <motion.div
              key={trek.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onMouseEnter={() => setHoveredId(trek.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => router.push(`/trekking/${trek.id}`)}
              className="group cursor-pointer"
            >
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
                {/* Image */}
                <img
                  src={trek.image}
                  alt={trek.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                {/* Content */}
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  {/* Top Badge */}
                  <div className="flex justify-between items-start">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getDifficultyColor(trek.difficulty)}`}>
                      {trek.difficulty}
                    </span>
                    <div className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-white text-xs font-semibold">{trek.altitude}</span>
                    </div>
                  </div>

                  {/* Bottom Info */}
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-orange-400 transition">
                        {trek.name}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-300">
                        <FiMapPin className="text-orange-500" size={16} />
                        <span className="text-sm">{trek.location}</span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1 text-gray-300">
                        <FiClock size={14} />
                        <span>{trek.duration}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-300">
                        <FiThermometer size={14} />
                        <span>{trek.bestTime}</span>
                      </div>
                    </div>

                    {/* Hover Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: hoveredId === trek.id ? 1 : 0, y: hoveredId === trek.id ? 0 : 10 }}
                      className="pt-2"
                    >
                      <button className="w-full bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition flex items-center justify-center gap-2">
                        <GiMountains />
                        Explore Trek
                      </button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-12 shadow-2xl">
            <GiMountainClimbing className="text-white text-6xl mx-auto mb-6" />
            <h3 className="text-4xl font-bold text-white mb-4">Ready for Your Next Adventure?</h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of trekkers who have discovered the world's most stunning trails with us. Expert guides, safety first, memories forever.
            </p>
            <button 
              onClick={() => router.push('/booking')}
              className="bg-white text-orange-500 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-xl"
            >
              Start Planning Your Trek
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
