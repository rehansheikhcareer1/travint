'use client'

import { motion } from 'framer-motion'
import { FiStar, FiClock, FiMapPin, FiArrowRight } from 'react-icons/fi'
import Link from 'next/link'

const tours = [
  {
    id: 1,
    title: 'Romantic Paris Getaway',
    location: 'Paris, France',
    duration: '5 Days / 4 Nights',
    price: 1299,
    rating: 4.9,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    featured: true
  },
  {
    id: 2,
    title: 'Tokyo Cultural Experience',
    location: 'Tokyo, Japan',
    duration: '7 Days / 6 Nights',
    price: 1899,
    rating: 4.8,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    featured: true
  },
  {
    id: 3,
    title: 'Bali Paradise Escape',
    location: 'Bali, Indonesia',
    duration: '6 Days / 5 Nights',
    price: 999,
    rating: 4.9,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
    featured: true
  },
  {
    id: 4,
    title: 'Dubai Luxury Tour',
    location: 'Dubai, UAE',
    duration: '4 Days / 3 Nights',
    price: 1599,
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
    featured: true
  },
]

export default function FeaturedTours() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
            Featured Tours
          </h2>
          <p className="text-gray-600 text-lg">
            Handpicked experiences for unforgettable journeys
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-hover bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ${tour.price}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <div className="flex items-center space-x-1 text-white">
                    <FiStar className="fill-accent-400 text-accent-400" size={16} />
                    <span className="font-semibold">{tour.rating}</span>
                    <span className="text-sm text-gray-300">({tour.reviews})</span>
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">
                  {tour.title}
                </h3>
                
                <div className="space-y-2 mb-4 flex-1">
                  <div className="flex items-center text-gray-600 text-sm">
                    <FiMapPin className="mr-2 text-primary-500" size={16} />
                    {tour.location}
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <FiClock className="mr-2 text-primary-500" size={16} />
                    {tour.duration}
                  </div>
                </div>

                <Link
                  href={`/cities/${tour.location.split(',')[0].trim().toLowerCase()}`}
                  className="flex items-center justify-center space-x-2 w-full bg-primary-500 text-white py-3 rounded-lg hover:bg-primary-600 transition font-medium"
                >
                  <span>View Details</span>
                  <FiArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/tours"
            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold text-lg"
          >
            <span>Explore All Tours</span>
            <FiArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
