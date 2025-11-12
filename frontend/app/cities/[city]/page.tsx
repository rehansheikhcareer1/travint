'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiArrowLeft, FiStar, FiClock, FiCamera, FiUsers } from 'react-icons/fi'
import Link from 'next/link'
import { useParams } from 'next/navigation'

const cityData: any = {
  // France
  paris: {
    name: 'Paris', country: 'France', tagline: 'The City of Light',
    heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920',
    places: [
      { name: 'Eiffel Tower', description: 'Iconic iron lattice tower', image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=600', rating: 4.9, duration: '2-3 hours', price: 25, category: 'Landmark' },
      { name: 'Louvre Museum', description: 'World\'s largest art museum', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600', rating: 4.9, duration: '3-4 hours', price: 17, category: 'Museum' },
      { name: 'Notre-Dame Cathedral', description: 'Medieval Catholic cathedral', image: 'https://images.unsplash.com/photo-1554973265-d9739a37b1b0?w=600', rating: 4.8, duration: '1-2 hours', price: 0, category: 'Religious' },
      { name: 'Arc de Triomphe', description: 'Monumental arch', image: 'https://images.unsplash.com/photo-1603378995290-8d4ce0495ddd?w=600', rating: 4.7, duration: '1 hour', price: 13, category: 'Landmark' },
      { name: 'Sacré-Cœur', description: 'Beautiful basilica', image: 'https://images.unsplash.com/photo-1664358707017-05a303ce287d?w=600', rating: 4.8, duration: '1-2 hours', price: 0, category: 'Religious' },
      { name: 'Champs-Élysées', description: 'Famous avenue', image: 'https://images.unsplash.com/photo-1571288173584-6908104e6a2b?w=600', rating: 4.6, duration: '2-3 hours', price: 0, category: 'Shopping' }
    ]
  },
  nice: {
    name: 'Nice', country: 'France', tagline: 'Pearl of the French Riviera',
    heroImage: 'https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=1920',
    places: [
      { name: 'Promenade des Anglais', description: 'Famous seafront promenade', image: 'https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=600', rating: 4.8, duration: '1-2 hours', price: 0, category: 'Landmark' },
      { name: 'Castle Hill', description: 'Panoramic views of Nice', image: 'https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=600', rating: 4.7, duration: '2 hours', price: 0, category: 'Nature' },
      { name: 'Old Town', description: 'Charming historic quarter', image: 'https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=600', rating: 4.6, duration: '2-3 hours', price: 0, category: 'Historical' }
    ]
  },
  
  // India
  delhi: {
    name: 'Delhi', country: 'India', tagline: 'Where History Meets Modernity',
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1920',
    places: [
      { name: 'Red Fort', description: 'Historic 17th-century Mughal fort', image: 'https://plus.unsplash.com/premium_photo-1661919589683-f11880119fb7?w=600', rating: 4.7, duration: '2-3 hours', price: 5, category: 'Historical' },
      { name: 'Qutub Minar', description: 'Tallest brick minaret', image: 'https://images.unsplash.com/photo-1665822576794-5e69fc6f2349?w=600', rating: 4.8, duration: '1-2 hours', price: 5, category: 'Historical' },
      { name: 'India Gate', description: 'War memorial', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600', rating: 4.6, duration: '1 hour', price: 0, category: 'Monument' },
      { name: 'Lotus Temple', description: 'Stunning Baháʼí House of Worship', image: 'https://images.unsplash.com/photo-1688257609244-3f2a893f19d6?w=600', rating: 4.8, duration: '1-2 hours', price: 0, category: 'Religious' }
    ]
  },
  agra: {
    name: 'Agra', country: 'India', tagline: 'Home of the Taj Mahal',
    heroImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920',
    places: [
      { name: 'Taj Mahal', description: 'Iconic white marble mausoleum', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600', rating: 4.9, duration: '2-3 hours', price: 15, category: 'Historical' },
      { name: 'Agra Fort', description: 'Historic Mughal fort', image: 'https://images.unsplash.com/photo-1591018653367-9c01498b3320?w=600', rating: 4.7, duration: '2 hours', price: 10, category: 'Historical' },
      { name: 'Itmad-ud-Daulah', description: 'Baby Taj - Exquisite marble tomb', image: 'https://images.unsplash.com/photo-1698079706222-3d2190da708e?w=600', rating: 4.6, duration: '1 hour', price: 3, category: 'Historical' }
    ]
  },
  mumbai: {
    name: 'Mumbai', country: 'India', tagline: 'City of Dreams',
    heroImage: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=1920',
    places: [
      { name: 'Gateway of India', description: 'Iconic arch monument', image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600', rating: 4.6, duration: '1 hour', price: 0, category: 'Monument' },
      { name: 'Marine Drive', description: 'Scenic coastal road', image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600', rating: 4.7, duration: '1-2 hours', price: 0, category: 'Landmark' },
      { name: 'Elephanta Caves', description: 'Ancient rock-cut temples', image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600', rating: 4.5, duration: '3-4 hours', price: 10, category: 'Historical' }
    ]
  },
  
  // Japan
  tokyo: {
    name: 'Tokyo', country: 'Japan', tagline: 'Where Tradition Meets Future',
    heroImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920',
    places: [
      { name: 'Senso-ji Temple', description: 'Tokyo\'s oldest Buddhist temple', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600', rating: 4.8, duration: '1-2 hours', price: 0, category: 'Religious' },
      { name: 'Tokyo Skytree', description: 'Tallest structure in Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600', rating: 4.7, duration: '2 hours', price: 18, category: 'Landmark' },
      { name: 'Shibuya Crossing', description: 'World\'s busiest pedestrian crossing', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600', rating: 4.6, duration: '1 hour', price: 0, category: 'Landmark' },
      { name: 'Meiji Shrine', description: 'Serene Shinto shrine', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600', rating: 4.8, duration: '1-2 hours', price: 0, category: 'Religious' }
    ]
  },
  kyoto: {
    name: 'Kyoto', country: 'Japan', tagline: 'Ancient Capital of Japan',
    heroImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1920',
    places: [
      { name: 'Fushimi Inari Shrine', description: 'Thousands of red torii gates', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600', rating: 4.9, duration: '2-3 hours', price: 0, category: 'Religious' },
      { name: 'Kinkaku-ji', description: 'Golden Pavilion temple', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600', rating: 4.8, duration: '1-2 hours', price: 5, category: 'Religious' },
      { name: 'Arashiyama Bamboo Grove', description: 'Stunning bamboo forest', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600', rating: 4.7, duration: '1-2 hours', price: 0, category: 'Nature' }
    ]
  },
  
  // Italy
  rome: {
    name: 'Rome', country: 'Italy', tagline: 'The Eternal City',
    heroImage: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1920',
    places: [
      { name: 'Colosseum', description: 'Ancient Roman amphitheater', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600', rating: 4.9, duration: '2-3 hours', price: 16, category: 'Historical' },
      { name: 'Vatican Museums', description: 'World-famous art collection', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600', rating: 4.8, duration: '3-4 hours', price: 17, category: 'Museum' },
      { name: 'Trevi Fountain', description: 'Baroque fountain masterpiece', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600', rating: 4.7, duration: '30 min', price: 0, category: 'Landmark' }
    ]
  },
  venice: {
    name: 'Venice', country: 'Italy', tagline: 'City of Canals',
    heroImage: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1920',
    places: [
      { name: 'St. Mark\'s Basilica', description: 'Stunning Byzantine cathedral', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600', rating: 4.8, duration: '1-2 hours', price: 5, category: 'Religious' },
      { name: 'Grand Canal', description: 'Main waterway of Venice', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600', rating: 4.9, duration: '1 hour', price: 8, category: 'Landmark' },
      { name: 'Rialto Bridge', description: 'Iconic bridge over Grand Canal', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600', rating: 4.7, duration: '30 min', price: 0, category: 'Landmark' }
    ]
  },
  
  // Indonesia
  bali: {
    name: 'Bali', country: 'Indonesia', tagline: 'Island of Gods',
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920',
    places: [
      { name: 'Tanah Lot Temple', description: 'Iconic sea temple', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600', rating: 4.8, duration: '2 hours', price: 5, category: 'Religious' },
      { name: 'Ubud Rice Terraces', description: 'Stunning green landscapes', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600', rating: 4.9, duration: '3 hours', price: 3, category: 'Nature' },
      { name: 'Uluwatu Temple', description: 'Clifftop temple with sunset views', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600', rating: 4.8, duration: '2-3 hours', price: 5, category: 'Religious' },
      { name: 'Sacred Monkey Forest', description: 'Sanctuary with playful monkeys', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600', rating: 4.7, duration: '1-2 hours', price: 4, category: 'Nature' }
    ]
  },
  
  // Thailand
  bangkok: {
    name: 'Bangkok', country: 'Thailand', tagline: 'City of Angels',
    heroImage: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=1920',
    places: [
      { name: 'Grand Palace', description: 'Ornate royal palace complex', image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600', rating: 4.8, duration: '2-3 hours', price: 15, category: 'Historical' },
      { name: 'Wat Pho', description: 'Temple of the Reclining Buddha', image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600', rating: 4.7, duration: '1-2 hours', price: 5, category: 'Religious' },
      { name: 'Chatuchak Market', description: 'Massive weekend market', image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600', rating: 4.6, duration: '2-3 hours', price: 0, category: 'Shopping' }
    ]
  },
  phuket: {
    name: 'Phuket', country: 'Thailand', tagline: 'Pearl of the Andaman',
    heroImage: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=1920',
    places: [
      { name: 'Patong Beach', description: 'Popular beach destination', image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600', rating: 4.5, duration: '2-3 hours', price: 0, category: 'Beach' },
      { name: 'Big Buddha', description: 'Massive hilltop statue', image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600', rating: 4.7, duration: '1-2 hours', price: 0, category: 'Religious' },
      { name: 'Phi Phi Islands', description: 'Stunning island paradise', image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600', rating: 4.9, duration: 'Full Day', price: 50, category: 'Nature' }
    ]
  },
  
  // UAE
  dubai: {
    name: 'Dubai', country: 'UAE', tagline: 'City of Gold',
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920',
    places: [
      { name: 'Burj Khalifa', description: 'World\'s tallest building', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600', rating: 4.9, duration: '2 hours', price: 40, category: 'Landmark' },
      { name: 'Dubai Mall', description: 'Massive shopping complex', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600', rating: 4.7, duration: '3-4 hours', price: 0, category: 'Shopping' },
      { name: 'Palm Jumeirah', description: 'Artificial palm-shaped island', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600', rating: 4.8, duration: '2-3 hours', price: 0, category: 'Landmark' }
    ]
  },
  'abu-dhabi': {
    name: 'Abu Dhabi', country: 'UAE', tagline: 'Capital of Elegance',
    heroImage: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=1920',
    places: [
      { name: 'Sheikh Zayed Mosque', description: 'Stunning white marble mosque', image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=600', rating: 4.9, duration: '1-2 hours', price: 0, category: 'Religious' },
      { name: 'Louvre Abu Dhabi', description: 'Art and civilization museum', image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=600', rating: 4.8, duration: '2-3 hours', price: 15, category: 'Museum' },
      { name: 'Ferrari World', description: 'Indoor theme park', image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=600', rating: 4.7, duration: 'Half Day', price: 85, category: 'Entertainment' }
    ]
  }
}

export default function CityPage() {
  const params = useParams()
  const city = cityData[params.city as string]
  const [selectedCategory, setSelectedCategory] = useState('All')

  if (!city) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">City Not Found</h1>
          <Link href="/destinations" className="text-primary-500">← Back</Link>
        </div>
      </div>
    )
  }

  const categories = ['All', ...new Set(city.places.map((p: any) => p.category))]
  const filtered = selectedCategory === 'All' ? city.places : city.places.filter((p: any) => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `url(${city.heroImage})`}}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <Link href="/destinations" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6">
            <FiArrowLeft size={20} />
            <span>Back</span>
          </Link>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4">{city.name}</h1>
          <p className="text-2xl text-accent-400 font-medium">{city.tagline}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
            <FiCamera className="inline mr-2" />
            Places to Visit
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                selectedCategory === cat ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((place: any) => {
            const placeSlug = place.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
            return (
              <Link key={place.name} href={`/places/${placeSlug}`}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer group">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={place.image} 
                      alt={place.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-900">
                      {place.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold text-gray-900 mb-2">{place.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{place.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <FiStar className="text-accent-500 fill-accent-500" size={16} />
                        <span className="font-semibold">{place.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <FiClock size={16} />
                        <span>{place.duration}</span>
                      </div>
                      <div className="text-primary-600 font-semibold">
                        {place.price === 0 ? 'Free' : `$${place.price}`}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
