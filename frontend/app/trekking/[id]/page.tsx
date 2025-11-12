'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { FiMapPin, FiClock, FiTrendingUp, FiCheck, FiStar } from 'react-icons/fi'
import { GiMountainClimbing, GiBackpack } from 'react-icons/gi'
import { allTreksData } from '@/lib/trekData'

export default function TrekkingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const trekId = params.id as string
  const [selectedPackage, setSelectedPackage] = useState(0)
  
  const rawTrek = allTreksData[trekId] || allTreksData[1]
  
  const trek = {
    ...rawTrek,
    itinerary: rawTrek.itinerary || [],
    included: rawTrek.included || ['Guide', 'Meals', 'Camping', 'Permits'],
    notIncluded: rawTrek.notIncluded || ['Personal gear', 'Insurance', 'Tips']
  }

  const getDifficultyColor = (difficulty: string) => {
    if (difficulty.includes('Easy')) return 'bg-green-500'
    if (difficulty.includes('Moderate')) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-[80vh] overflow-hidden">
        <img src={trek.image} alt={trek.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
            <div className="flex items-center gap-3 mb-4">
              <span className={`${getDifficultyColor(trek.difficulty)} text-white px-4 py-2 rounded-full text-sm font-bold`}>
                {trek.difficulty}
              </span>
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <FiStar className="text-yellow-400 fill-yellow-400" />
                <span className="text-white font-semibold">{trek.rating}</span>
                <span className="text-white/80 text-sm">({trek.reviews} reviews)</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">{trek.name}</h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white text-lg">
              <div className="flex items-center gap-2">
                <FiMapPin className="text-orange-400" />
                <span>{trek.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiClock />
                <span>{trek.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiTrendingUp />
                <span>{trek.altitude}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <GiMountainClimbing className="text-orange-500 text-3xl" />
                <h2 className="text-3xl font-bold">About This Trek</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{trek.description}</p>
            </section>

            <section className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-6">Trek Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trek.highlights?.map((highlight: string, index: number) => (
                  <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                    <FiCheck className="text-green-500 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Book Your Trek</h3>
                  <p className="text-white/90">Choose your package</p>
                </div>

                <div className="p-6 space-y-4">
                  {trek.packages?.map((pkg: any, index: number) => (
                    <div
                      key={index}
                      onClick={() => setSelectedPackage(index)}
                      className={`p-6 rounded-xl border-2 cursor-pointer transition ${
                        selectedPackage === index
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <h4 className="font-bold text-lg mb-2">{pkg.name}</h4>
                      <div className="text-3xl font-bold text-orange-500 mb-3">
                        ₹{pkg.price?.toLocaleString()}
                      </div>
                      {pkg.includes && (
                        <ul className="space-y-1 text-sm text-gray-600">
                          {pkg.includes.map((item: string, i: number) => (
                            <li key={i} className="flex items-center gap-2">
                              <FiCheck className="text-green-500" size={14} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  <button
                    onClick={() => router.push('/booking')}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition flex items-center justify-center gap-2"
                  >
                    <GiBackpack size={24} />
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
