'use client'

import { motion } from 'framer-motion'
import { FiAward, FiUsers, FiGlobe, FiHeart, FiTarget, FiTrendingUp } from 'react-icons/fi'

const stats = [
  { icon: FiGlobe, value: '70+', label: 'Destinations' },
  { icon: FiUsers, value: '50K+', label: 'Happy Travelers' },
  { icon: FiAward, value: '500+', label: 'Tours & Activities' },
  { icon: FiHeart, value: '4.8', label: 'Average Rating' }
]

const values = [
  { icon: FiTarget, title: 'Our Mission', description: 'To make travel accessible, memorable, and hassle-free for everyone. We believe every journey should be an adventure worth remembering.' },
  { icon: FiHeart, title: 'Our Passion', description: 'We are passionate travelers who understand the joy of discovering new places. Our team curates experiences that create lasting memories.' },
  { icon: FiTrendingUp, title: 'Our Promise', description: 'Best prices, authentic experiences, and 24/7 support. Your satisfaction and safety are our top priorities.' }
]

const team = [
  { name: 'Rehan Sheikh', role: 'Founder & CEO', image: '/ceo.jpg' },
  { name: 'Sarah Johnson', role: 'Head of Operations', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
  { name: 'Michael Chen', role: 'Customer Experience', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400' }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920)'}}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">About Travint</h1>
            <p className="text-xl text-gray-200">Your trusted partner in creating unforgettable travel experiences</p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <stat.icon className="mx-auto mb-4" size={40} />
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-primary-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-6 text-center">Our Story</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Travint was born from a simple idea: travel should be easy, affordable, and unforgettable. Founded by passionate travelers who understand the joy of exploration, we've built a platform that connects you with the world's most amazing destinations.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              From the romantic streets of Paris to the vibrant markets of Bangkok, from the historic monuments of India to the futuristic skyline of Dubai - we bring you carefully curated experiences that go beyond typical tourism. Every tour is designed to create memories that last a lifetime.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-display font-bold text-gray-900 mb-12 text-center">
            What Drives Us
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6">
                  <value.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-display font-bold text-gray-900 mb-12 text-center">
            Meet Our Team
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
