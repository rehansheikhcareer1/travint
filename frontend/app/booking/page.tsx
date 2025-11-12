'use client'

import { useState, useRef, useEffect } from 'react'
import { FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaPlane, FaHotel, FaCar, FaUmbrellaBeach, FaCheckCircle, FaCreditCard, FaUser, FaEnvelope, FaPhone, FaPassport } from 'react-icons/fa'
import { MdFlight, MdHotel, MdDirectionsCar } from 'react-icons/md'

// Popular destinations list
const popularDestinations = [
  { name: 'Paris', country: 'France', icon: '🇫🇷' },
  { name: 'Tokyo', country: 'Japan', icon: '🇯🇵' },
  { name: 'New York', country: 'USA', icon: '🇺🇸' },
  { name: 'London', country: 'UK', icon: '🇬🇧' },
  { name: 'Dubai', country: 'UAE', icon: '🇦🇪' },
  { name: 'Rome', country: 'Italy', icon: '🇮🇹' },
  { name: 'Barcelona', country: 'Spain', icon: '🇪🇸' },
  { name: 'Amsterdam', country: 'Netherlands', icon: '🇳🇱' },
  { name: 'Singapore', country: 'Singapore', icon: '🇸🇬' },
  { name: 'Bangkok', country: 'Thailand', icon: '🇹🇭' },
  { name: 'Istanbul', country: 'Turkey', icon: '🇹🇷' },
  { name: 'Sydney', country: 'Australia', icon: '🇦🇺' },
  { name: 'Bali', country: 'Indonesia', icon: '🇮🇩' },
  { name: 'Maldives', country: 'Maldives', icon: '🇲🇻' },
  { name: 'Santorini', country: 'Greece', icon: '🇬🇷' },
  { name: 'Prague', country: 'Czech Republic', icon: '🇨🇿' },
  { name: 'Vienna', country: 'Austria', icon: '🇦🇹' },
  { name: 'Venice', country: 'Italy', icon: '🇮🇹' },
  { name: 'Lisbon', country: 'Portugal', icon: '🇵🇹' },
  { name: 'Copenhagen', country: 'Denmark', icon: '🇩🇰' },
  { name: 'Seoul', country: 'South Korea', icon: '🇰🇷' },
  { name: 'Hong Kong', country: 'Hong Kong', icon: '🇭🇰' },
  { name: 'Mumbai', country: 'India', icon: '🇮🇳' },
  { name: 'Delhi', country: 'India', icon: '🇮🇳' },
  { name: 'Jaipur', country: 'India', icon: '🇮🇳' },
  { name: 'Goa', country: 'India', icon: '🇮🇳' },
  { name: 'Kerala', country: 'India', icon: '🇮🇳' },
  { name: 'Agra', country: 'India', icon: '🇮🇳' },
  { name: 'Udaipur', country: 'India', icon: '🇮🇳' },
  { name: 'Varanasi', country: 'India', icon: '🇮🇳' },
]

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filteredDestinations, setFilteredDestinations] = useState(popularDestinations)
  const destinationRef = useRef<HTMLDivElement>(null)
  
  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    guests: 2,
    rooms: 1,
    packageType: 'standard',
    flight: false,
    hotel: true,
    car: false,
    insurance: false,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    passport: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    billingAddress: ''
  })

  const handleInputChange = (e: any) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    if (name === 'destination') {
      const filtered = popularDestinations.filter(dest =>
        dest.name.toLowerCase().includes(value.toLowerCase()) ||
        dest.country.toLowerCase().includes(value.toLowerCase())
      )
      setFilteredDestinations(filtered)
      setShowSuggestions(value.length > 0)
    }
  }

  const selectDestination = (destination: string) => {
    setFormData(prev => ({ ...prev, destination }))
    setShowSuggestions(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (destinationRef.current && !destinationRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const nextStep = () => {
    if (step < 4) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const calculateTotal = () => {
    let total = 0
    if (formData.packageType === 'standard') total += 999
    else if (formData.packageType === 'deluxe') total += 1499
    else if (formData.packageType === 'premium') total += 2499
    if (formData.flight) total += 500
    if (formData.car) total += 200
    if (formData.insurance) total += 150
    total *= formData.guests
    return total
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Complete Your <span className="text-orange-500">Booking</span>
          </h1>
          <p className="text-lg text-gray-600">Just a few steps away from your dream vacation</p>
        </div>

        <div className="mb-12">
          <div className="flex items-center justify-center">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                  step >= s ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  {step > s ? <FaCheckCircle className="text-xl" /> : s}
                </div>
                {s < 4 && (
                  <div className={`w-16 sm:w-24 md:w-32 h-1 transition-all duration-300 ${
                    step > s ? 'bg-orange-500' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 px-4 sm:px-12 md:px-24">
            <span className={`text-xs sm:text-sm font-medium ${step >= 1 ? 'text-orange-500' : 'text-gray-400'}`}>Trip Details</span>
            <span className={`text-xs sm:text-sm font-medium ${step >= 2 ? 'text-orange-500' : 'text-gray-400'}`}>Package</span>
            <span className={`text-xs sm:text-sm font-medium ${step >= 3 ? 'text-orange-500' : 'text-gray-400'}`}>Your Info</span>
            <span className={`text-xs sm:text-sm font-medium ${step >= 4 ? 'text-orange-500' : 'text-gray-400'}`}>Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10">
              
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Where are you going?</h2>
                  
                  <div className="relative" ref={destinationRef}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaMapMarkerAlt className="inline mr-2 text-orange-500" />
                      Destination
                    </label>
                    <input
                      type="text"
                      name="destination"
                      value={formData.destination}
                      onChange={handleInputChange}
                      onFocus={() => setShowSuggestions(true)}
                      placeholder="e.g., Paris, France"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      autoComplete="off"
                    />
                    
                    {showSuggestions && filteredDestinations.length > 0 && (
                      <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-2xl max-h-80 overflow-y-auto">
                        <div className="p-2">
                          <p className="text-xs font-semibold text-gray-500 uppercase px-3 py-2">
                            {formData.destination ? 'Matching Destinations' : 'Popular Destinations'}
                          </p>
                          {filteredDestinations.map((dest, index) => (
                            <button
                              key={index}
                              onClick={() => selectDestination(`${dest.name}, ${dest.country}`)}
                              className="w-full flex items-center gap-3 px-3 py-3 hover:bg-orange-50 rounded-lg transition group"
                            >
                              <span className="text-2xl">{dest.icon}</span>
                              <div className="flex-1 text-left">
                                <p className="font-medium text-gray-900 group-hover:text-orange-600">{dest.name}</p>
                                <p className="text-sm text-gray-500">{dest.country}</p>
                              </div>
                              <FaMapMarkerAlt className="text-orange-400 opacity-0 group-hover:opacity-100 transition" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaCalendarAlt className="inline mr-2 text-orange-500" />
                        Start Date
                      </label>
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaCalendarAlt className="inline mr-2 text-orange-500" />
                        End Date
                      </label>
                      <input
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaUsers className="inline mr-2 text-orange-500" />
                        Number of Guests
                      </label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaHotel className="inline mr-2 text-orange-500" />
                        Number of Rooms
                      </label>
                      <select
                        name="rooms"
                        value={formData.rooms}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      >
                        {[1, 2, 3, 4, 5].map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Room' : 'Rooms'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}


              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Choose Your Package</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div 
                      onClick={() => setFormData({...formData, packageType: 'standard'})}
                      className={`cursor-pointer p-6 rounded-xl border-2 transition-all duration-300 ${
                        formData.packageType === 'standard' ? 'border-orange-500 bg-orange-50 shadow-lg' : 'border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <div className="text-center">
                        <FaUmbrellaBeach className="text-4xl text-orange-500 mx-auto mb-3" />
                        <h3 className="text-xl font-bold mb-2">Standard</h3>
                        <p className="text-3xl font-bold text-orange-500 mb-3">$999</p>
                        <ul className="text-sm text-gray-600 space-y-2 text-left">
                          <li>✓ 3-Star Hotel</li>
                          <li>✓ Breakfast Included</li>
                          <li>✓ City Tours</li>
                          <li>✓ 24/7 Support</li>
                        </ul>
                      </div>
                    </div>

                    <div 
                      onClick={() => setFormData({...formData, packageType: 'deluxe'})}
                      className={`cursor-pointer p-6 rounded-xl border-2 transition-all duration-300 ${
                        formData.packageType === 'deluxe' ? 'border-orange-500 bg-orange-50 shadow-lg' : 'border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <div className="text-center">
                        <FaHotel className="text-4xl text-orange-500 mx-auto mb-3" />
                        <h3 className="text-xl font-bold mb-2">Deluxe</h3>
                        <p className="text-3xl font-bold text-orange-500 mb-3">$1,499</p>
                        <ul className="text-sm text-gray-600 space-y-2 text-left">
                          <li>✓ 4-Star Hotel</li>
                          <li>✓ All Meals Included</li>
                          <li>✓ Premium Tours</li>
                          <li>✓ Airport Transfer</li>
                        </ul>
                      </div>
                    </div>

                    <div 
                      onClick={() => setFormData({...formData, packageType: 'premium'})}
                      className={`cursor-pointer p-6 rounded-xl border-2 transition-all duration-300 ${
                        formData.packageType === 'premium' ? 'border-orange-500 bg-orange-50 shadow-lg' : 'border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <div className="text-center">
                        <FaPlane className="text-4xl text-orange-500 mx-auto mb-3" />
                        <h3 className="text-xl font-bold mb-2">Premium</h3>
                        <p className="text-3xl font-bold text-orange-500 mb-3">$2,499</p>
                        <ul className="text-sm text-gray-600 space-y-2 text-left">
                          <li>✓ 5-Star Hotel</li>
                          <li>✓ Luxury Dining</li>
                          <li>✓ Private Tours</li>
                          <li>✓ VIP Services</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4">Add Extra Services</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-300 transition">
                        <input
                          type="checkbox"
                          name="flight"
                          checked={formData.flight}
                          onChange={handleInputChange}
                          className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
                        />
                        <MdFlight className="text-2xl text-orange-500 mx-3" />
                        <div className="flex-1">
                          <span className="font-medium">Flight Booking</span>
                          <span className="block text-sm text-gray-500">+$500</span>
                        </div>
                      </label>

                      <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-300 transition">
                        <input
                          type="checkbox"
                          name="car"
                          checked={formData.car}
                          onChange={handleInputChange}
                          className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
                        />
                        <MdDirectionsCar className="text-2xl text-orange-500 mx-3" />
                        <div className="flex-1">
                          <span className="font-medium">Car Rental</span>
                          <span className="block text-sm text-gray-500">+$200</span>
                        </div>
                      </label>

                      <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-300 transition">
                        <input
                          type="checkbox"
                          name="insurance"
                          checked={formData.insurance}
                          onChange={handleInputChange}
                          className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
                        />
                        <FaCheckCircle className="text-2xl text-orange-500 mx-3" />
                        <div className="flex-1">
                          <span className="font-medium">Travel Insurance</span>
                          <span className="block text-sm text-gray-500">+$150</span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              )}


              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Your Information</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaUser className="inline mr-2 text-orange-500" />
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="John"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaUser className="inline mr-2 text-orange-500" />
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Doe"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaEnvelope className="inline mr-2 text-orange-500" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john.doe@example.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaPhone className="inline mr-2 text-orange-500" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaPassport className="inline mr-2 text-orange-500" />
                      Passport Number (Optional)
                    </label>
                    <input
                      type="text"
                      name="passport"
                      value={formData.passport}
                      onChange={handleInputChange}
                      placeholder="A12345678"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Payment Details</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaCreditCard className="inline mr-2 text-orange-500" />
                      Card Number
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        maxLength={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Billing Address
                    </label>
                    <textarea
                      name="billingAddress"
                      value={formData.billingAddress}
                      onChange={handleInputChange}
                      placeholder="123 Main St, City, State, ZIP"
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    />
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <FaCheckCircle className="text-green-500 text-xl mr-3" />
                      <div>
                        <p className="font-medium text-green-800">Secure Payment</p>
                        <p className="text-sm text-green-600">Your payment information is encrypted and secure</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between mt-8 pt-6 border-t">
                {step > 1 && (
                  <button
                    onClick={prevStep}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
                  >
                    Previous
                  </button>
                )}
                {step < 4 ? (
                  <button
                    onClick={nextStep}
                    className="ml-auto px-8 py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition shadow-lg"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    onClick={() => alert('Booking Confirmed! 🎉')}
                    className="ml-auto px-8 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition shadow-lg"
                  >
                    Confirm Booking
                  </button>
                )}
              </div>
            </div>
          </div>


          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
              <h3 className="text-2xl font-bold mb-6">Booking Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Destination:</span>
                  <span className="font-medium">{formData.destination || 'Not selected'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Dates:</span>
                  <span className="font-medium">
                    {formData.startDate && formData.endDate 
                      ? `${formData.startDate} to ${formData.endDate}` 
                      : 'Not selected'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Guests:</span>
                  <span className="font-medium">{formData.guests} {formData.guests === 1 ? 'Guest' : 'Guests'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Rooms:</span>
                  <span className="font-medium">{formData.rooms} {formData.rooms === 1 ? 'Room' : 'Rooms'}</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Package:</span>
                  <span className="font-medium capitalize">{formData.packageType}</span>
                </div>
                {formData.flight && (
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Flight:</span>
                    <span className="font-medium">+$500</span>
                  </div>
                )}
                {formData.car && (
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Car Rental:</span>
                    <span className="font-medium">+$200</span>
                  </div>
                )}
                {formData.insurance && (
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Insurance:</span>
                    <span className="font-medium">+$150</span>
                  </div>
                )}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Total:</span>
                  <span className="text-3xl font-bold text-orange-500">${calculateTotal().toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">*Prices are per person</p>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <FaCheckCircle className="inline mr-2" />
                  Free cancellation up to 24 hours before departure
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
