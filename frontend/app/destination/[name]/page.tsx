'use client'

import { useParams, useRouter } from 'next/navigation'
import { FiMapPin, FiStar, FiCalendar, FiUsers, FiDollarSign, FiCheck, FiClock, FiSun, FiCloud } from 'react-icons/fi'
import { FaHotel, FaPlane, FaCar, FaUtensils } from 'react-icons/fa'

// destination data - real project me ye backend se aayega
const destinationData: any = {
  paris: {
    name: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200',
    rating: 4.8,
    reviews: 2543,
    description: 'The City of Light beckons with its iconic Eiffel Tower, world-class museums, and charming cafes. Experience the romance, art, and culture that make Paris one of the most visited cities in the world.',
    highlights: [
      'Visit the iconic Eiffel Tower',
      'Explore the Louvre Museum',
      'Stroll along the Champs-Élysées',
      'Cruise on the Seine River',
      'Discover Montmartre and Sacré-Cœur'
    ],
    bestTime: 'April to June, September to October',
    duration: '5-7 days',
    packages: [
      { name: 'Budget Explorer', price: 899, includes: ['3-Star Hotel', 'Breakfast', 'City Tour', 'Airport Transfer'] },
      { name: 'Comfort Package', price: 1499, includes: ['4-Star Hotel', 'All Meals', 'Museum Passes', 'Seine Cruise', 'Airport Transfer'] },
      { name: 'Luxury Experience', price: 2999, includes: ['5-Star Hotel', 'Fine Dining', 'Private Tours', 'VIP Access', 'Chauffeur Service'] }
    ]
  },
  tokyo: {
    name: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200',
    rating: 4.9,
    reviews: 3201,
    description: 'A mesmerizing blend of ancient tradition and cutting-edge technology. From serene temples to neon-lit streets, Tokyo offers an unforgettable journey through Japanese culture.',
    highlights: [
      'Experience Shibuya Crossing',
      'Visit Senso-ji Temple',
      'Explore Akihabara district',
      'See Mount Fuji',
      'Enjoy authentic sushi at Tsukiji'
    ],
    bestTime: 'March to May, September to November',
    duration: '6-8 days',
    packages: [
      { name: 'Budget Explorer', price: 1099, includes: ['3-Star Hotel', 'Breakfast', 'City Tour', 'JR Pass'] },
      { name: 'Comfort Package', price: 1899, includes: ['4-Star Hotel', 'All Meals', 'Temple Tours', 'Mt. Fuji Trip', 'Airport Transfer'] },
      { name: 'Luxury Experience', price: 3499, includes: ['5-Star Hotel', 'Kaiseki Dining', 'Private Guide', 'Bullet Train', 'VIP Experiences'] }
    ]
  },
  dubai: {
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200',
    rating: 4.7,
    reviews: 2890,
    description: 'A futuristic oasis in the desert. Experience luxury shopping, ultramodern architecture, and thrilling desert adventures in this Middle Eastern gem.',
    highlights: [
      'Visit Burj Khalifa',
      'Shop at Dubai Mall',
      'Desert Safari adventure',
      'Palm Jumeirah tour',
      'Dubai Marina cruise'
    ],
    bestTime: 'November to March',
    duration: '4-6 days',
    packages: [
      { name: 'Budget Explorer', price: 799, includes: ['3-Star Hotel', 'Breakfast', 'City Tour', 'Desert Safari'] },
      { name: 'Comfort Package', price: 1599, includes: ['4-Star Hotel', 'All Meals', 'Burj Khalifa', 'Marina Cruise', 'Airport Transfer'] },
      { name: 'Luxury Experience', price: 3299, includes: ['5-Star Hotel', 'Fine Dining', 'Private Tours', 'Helicopter Ride', 'VIP Access'] }
    ]
  },
  bali: {
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200',
    rating: 4.8,
    reviews: 3456,
    description: 'The Island of Gods offers pristine beaches, lush rice terraces, and spiritual temples. Perfect for relaxation, adventure, and cultural immersion.',
    highlights: [
      'Relax on Seminyak Beach',
      'Visit Tanah Lot Temple',
      'Explore Ubud rice terraces',
      'Snorkel in crystal waters',
      'Experience Balinese culture'
    ],
    bestTime: 'April to October',
    duration: '5-7 days',
    packages: [
      { name: 'Budget Explorer', price: 699, includes: ['3-Star Hotel', 'Breakfast', 'Temple Tours', 'Beach Access'] },
      { name: 'Comfort Package', price: 1299, includes: ['4-Star Resort', 'All Meals', 'Spa Treatment', 'Water Sports', 'Airport Transfer'] },
      { name: 'Luxury Experience', price: 2799, includes: ['5-Star Villa', 'Private Pool', 'Personal Chef', 'Yacht Trip', 'Spa Package'] }
    ]
  }
}

export default function DestinationDetailPage() {
  const params = useParams()
  const router = useRouter()
  const destinationName = params.name as string
  
  // get destination data
  const destination = destinationData[destinationName] || destinationData.paris

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        <img 
          src={destination.image} 
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 text-white/80 mb-4">
              <FiMapPin />
              <span>{destination.country}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">{destination.name}</h1>
            <div className="flex items-center gap-4 text-white">
              <div className="flex items-center gap-1">
                <FiStar className="text-yellow-400 fill-yellow-400" />
                <span className="font-semibold">{destination.rating}</span>
                <span className="text-white/60">({destination.reviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* About */}
            <div>
              <h2 className="text-3xl font-bold mb-4">About {destination.name}</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{destination.description}</p>
            </div>

            {/* Highlights */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Top Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {destination.highlights.map((highlight: string, index: number) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-orange-50 rounded-lg">
                    <FiCheck className="text-orange-500 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-blue-50 rounded-xl">
                <FiSun className="text-blue-600 mb-3" size={32} />
                <h3 className="font-bold text-lg mb-2">Best Time to Visit</h3>
                <p className="text-gray-600">{destination.bestTime}</p>
              </div>
              <div className="p-6 bg-green-50 rounded-xl">
                <FiClock className="text-green-600 mb-3" size={32} />
                <h3 className="font-bold text-lg mb-2">Recommended Duration</h3>
                <p className="text-gray-600">{destination.duration}</p>
              </div>
            </div>

            {/* Packages */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Tour Packages</h2>
              <div className="space-y-6">
                {destination.packages.map((pkg: any, index: number) => (
                  <div key={index} className="border-2 border-gray-200 rounded-xl p-6 hover:border-orange-500 transition">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold text-orange-500">${pkg.price}</span>
                          <span className="text-gray-500">per person</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 mb-6">
                      {pkg.includes.map((item: string, i: number) => (
                        <div key={i} className="flex items-center gap-2 text-gray-600">
                          <FiCheck className="text-green-500" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => router.push('/booking')}
                      className="w-full bg-orange-500 text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition"
                    >
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Quick Book */}
              <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">Quick Booking</h3>
                <p className="mb-6 text-white/90">Start planning your dream vacation to {destination.name}</p>
                <button 
                  onClick={() => router.push('/booking')}
                  className="w-full bg-white text-orange-500 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
                >
                  Book Your Trip
                </button>
              </div>

              {/* What's Included */}
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-4">What's Typically Included</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-700">
                    <FaHotel className="text-orange-500" />
                    <span>Accommodation</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FaPlane className="text-orange-500" />
                    <span>Airport Transfers</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FaUtensils className="text-orange-500" />
                    <span>Meals (varies by package)</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FaCar className="text-orange-500" />
                    <span>Local Transportation</span>
                  </div>
                </div>
              </div>

              {/* Need Help */}
              <div className="bg-blue-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-2">Need Help?</h3>
                <p className="text-gray-600 mb-4">Our travel experts are here to assist you</p>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
