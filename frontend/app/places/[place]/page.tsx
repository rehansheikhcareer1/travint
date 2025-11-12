'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiMapPin, FiArrowLeft, FiStar, FiClock, FiDollarSign, 
  FiCalendar, FiCamera, FiHeart, FiShare2, FiInfo,
  FiCheckCircle, FiUsers, FiAward, FiNavigation
} from 'react-icons/fi'
import Link from 'next/link'
import { useParams } from 'next/navigation'

// Place detailed data
const placeData: any = {
  'eiffel-tower': {
    name: 'Eiffel Tower',
    city: 'Paris',
    country: 'France',
    tagline: 'The Iron Lady of Paris',
    rating: 4.9,
    reviews: 125430,
    heroImage: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=1920',
    gallery: [
      'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=600',
      'https://images.unsplash.com/photo-1549144511-f099e773c147?w=600',
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600',
      'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=600'
    ],
    description: 'The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France. It is named after the engineer Gustave Eiffel, whose company designed and built the tower.',
    history: 'Built in 1889 as the entrance arch to the 1889 World\'s Fair, the Eiffel Tower was initially criticized by some of France\'s leading artists and intellectuals for its design. However, it has become a global cultural icon of France and one of the most recognizable structures in the world.',
    highlights: [
      'Iconic symbol of Paris and France',
      'Three observation levels with stunning views',
      'Sparkling light show every evening',
      'Fine dining at Le Jules Verne restaurant',
      'Engineering marvel of the 19th century',
      'Most visited paid monument in the world'
    ],
    facts: [
      { label: 'Height', value: '330 meters (1,083 ft)' },
      { label: 'Built', value: '1887-1889' },
      { label: 'Visitors/Year', value: '7 million+' },
      { label: 'Steps to Top', value: '1,665 steps' },
      { label: 'Weight', value: '10,100 tonnes' },
      { label: 'Lights', value: '20,000 bulbs' }
    ],
    bestTimeToVisit: 'Early morning (9-11 AM) or late evening for sunset views and light show',
    duration: '2-3 hours',
    ticketPrice: { adult: 25, child: 12.5, senior: 19 },
    openingHours: '9:00 AM - 12:45 AM (varies by season)',
    tips: [
      'Book tickets online in advance to skip long queues',
      'Visit at sunset for magical views and photo opportunities',
      'The tower sparkles for 5 minutes every hour after dark',
      'Bring a jacket - it can be windy at the top',
      'Consider dining at one of the tower\'s restaurants',
      'Use stairs to second floor for a unique experience'
    ],
    nearbyAttractions: [
      { name: 'Champ de Mars', distance: '0.1 km' },
      { name: 'Trocadéro Gardens', distance: '0.5 km' },
      { name: 'Seine River Cruise', distance: '0.3 km' },
      { name: 'Musée du Quai Branly', distance: '0.4 km' }
    ]
  },
  'red-fort': {
    name: 'Red Fort',
    city: 'Delhi',
    country: 'India',
    tagline: 'Symbol of India\'s Rich Heritage',
    rating: 4.7,
    reviews: 45230,
    heroImage: 'https://plus.unsplash.com/premium_photo-1661919589683-f11880119fb7?w=1920',
    gallery: [
      'https://plus.unsplash.com/premium_photo-1661919589683-f11880119fb7?w=600',
      'https://images.unsplash.com/photo-1597074866923-dc0589150358?w=600',
      'https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?w=600',
      'https://plus.unsplash.com/premium_photo-1661919589683-f11880119fb7?w=600'
    ],
    description: 'The Red Fort is a historic fort in Old Delhi that served as the main residence of the Mughal emperors. Built with red sandstone, it represents the peak of Mughal architecture.',
    history: 'Constructed in 1648 by Emperor Shah Jahan, the Red Fort served as the residence of Mughal emperors for nearly 200 years. It was the site where India\'s first Prime Minister hoisted the national flag on August 15, 1947, marking India\'s independence.',
    highlights: [
      'UNESCO World Heritage Site',
      'Stunning Mughal architecture',
      'Diwan-i-Aam (Hall of Public Audience)',
      'Diwan-i-Khas (Hall of Private Audience)',
      'Beautiful gardens and pavilions',
      'Light and Sound show in the evening'
    ],
    facts: [
      { label: 'Built', value: '1638-1648' },
      { label: 'Built By', value: 'Emperor Shah Jahan' },
      { label: 'Area', value: '254 acres' },
      { label: 'Wall Height', value: '18-33 meters' },
      { label: 'UNESCO Site', value: 'Since 2007' },
      { label: 'Material', value: 'Red Sandstone' }
    ],
    bestTimeToVisit: 'October to March (winter months), early morning to avoid crowds',
    duration: '2-3 hours',
    ticketPrice: { adult: 5, child: 0, senior: 0 },
    openingHours: 'Tuesday to Sunday: 9:30 AM - 4:30 PM (Closed on Mondays)',
    tips: [
      'Wear comfortable shoes for walking',
      'Carry water and sun protection',
      'Don\'t miss the evening Light & Sound show',
      'Photography is allowed but no tripods',
      'Visit on Independence Day (Aug 15) for special celebrations',
      'Hire a guide to learn detailed history'
    ],
    nearbyAttractions: [
      { name: 'Jama Masjid', distance: '0.5 km' },
      { name: 'Chandni Chowk', distance: '0.8 km' },
      { name: 'Raj Ghat', distance: '2 km' },
      { name: 'India Gate', distance: '5 km' }
    ],
    emergencyServices: {
      police: '100',
      ambulance: '102',
      touristPolice: '1363',
      nearbyHospitals: [
        { name: 'LNJP Hospital', address: 'JLN Marg, New Delhi', distance: '4 km', phone: '+91-11-23237326' },
        { name: 'AIIMS Delhi', address: 'Ansari Nagar, New Delhi', distance: '8 km', phone: '+91-11-26588500' }
      ]
    }
  },
  'taj-mahal': {
    name: 'Taj Mahal',
    city: 'Agra',
    country: 'India',
    tagline: 'Monument of Eternal Love',
    rating: 4.9,
    reviews: 234567,
    heroImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920',
    gallery: [
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600',
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=600',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600'
    ],
    description: 'The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1631 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.',
    history: 'Built between 1632 and 1653, the Taj Mahal is considered the finest example of Mughal architecture. It took 20,000 artisans and 1,000 elephants to complete. The monument is a UNESCO World Heritage Site and attracts 7-8 million visitors annually.',
    highlights: [
      'UNESCO World Heritage Site',
      'One of the Seven Wonders of the World',
      'Stunning white marble architecture',
      'Beautiful Mughal gardens',
      'Intricate inlay work with precious stones',
      'Symmetrical design and reflection pool'
    ],
    facts: [
      { label: 'Built', value: '1632-1653' },
      { label: 'Built By', value: 'Emperor Shah Jahan' },
      { label: 'Height', value: '73 meters (240 ft)' },
      { label: 'Visitors/Year', value: '7-8 million' },
      { label: 'Material', value: 'White Marble' },
      { label: 'Workers', value: '20,000 artisans' }
    ],
    bestTimeToVisit: 'Sunrise (6-8 AM) for magical golden light and fewer crowds',
    duration: '2-3 hours',
    ticketPrice: { adult: 15, child: 0, senior: 0 },
    openingHours: 'Saturday to Thursday: 6:00 AM - 6:30 PM (Closed on Fridays)',
    tips: [
      'Visit at sunrise for the best experience',
      'Book tickets online to skip queues',
      'No food, tobacco, or large bags allowed inside',
      'Wear shoe covers or remove shoes at mausoleum',
      'Photography allowed but no tripods',
      'Full moon viewing is a special experience'
    ],
    nearbyAttractions: [
      { name: 'Agra Fort', distance: '2.5 km' },
      { name: 'Mehtab Bagh', distance: '1 km' },
      { name: 'Itmad-ud-Daulah', distance: '5 km' },
      { name: 'Fatehpur Sikri', distance: '40 km' }
    ],
    emergencyServices: {
      police: '100',
      ambulance: '102',
      touristPolice: '+91-562-2226368',
      nearbyHospitals: [
        { name: 'District Hospital Agra', address: 'MG Road, Agra', distance: '3 km', phone: '+91-562-2460306' },
        { name: 'SN Medical College', address: 'Agra-Delhi Highway', distance: '5 km', phone: '+91-562-2520099' }
      ]
    }
  },
  'agra-fort': {
    name: 'Agra Fort',
    city: 'Agra',
    country: 'India',
    tagline: 'Majestic Mughal Fortress',
    rating: 4.7,
    reviews: 78901,
    heroImage: 'https://images.unsplash.com/photo-1591018653367-9c01498b3320?w=1920',
    gallery: [
      'https://images.unsplash.com/photo-1591018653367-9c01498b3320?w=600',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600',
      'https://images.unsplash.com/photo-1591018653367-9c01498b3320?w=600',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600'
    ],
    description: 'Agra Fort is a historical fort in Agra, India. It was the main residence of the emperors of the Mughal Dynasty until 1638. The fort is a UNESCO World Heritage site and is about 2.5 km from the Taj Mahal.',
    history: 'Built by Emperor Akbar in 1565, Agra Fort is a magnificent example of Mughal architecture. The fort was later enhanced by Shah Jahan, who added several palaces and mosques. It served as the main residence of Mughal emperors until the capital was shifted to Delhi. Shah Jahan was imprisoned here by his son Aurangzeb and spent his last days gazing at the Taj Mahal.',
    highlights: [
      'UNESCO World Heritage Site',
      'Massive red sandstone walls',
      'Jahangir Palace and Khas Mahal',
      'Diwan-i-Am and Diwan-i-Khas',
      'View of Taj Mahal from Musamman Burj',
      'Beautiful Mughal gardens and pavilions'
    ],
    facts: [
      { label: 'Built', value: '1565-1573' },
      { label: 'Built By', value: 'Emperor Akbar' },
      { label: 'Area', value: '94 acres' },
      { label: 'Wall Height', value: '21 meters (70 ft)' },
      { label: 'Material', value: 'Red Sandstone' },
      { label: 'UNESCO Site', value: 'Since 1983' }
    ],
    bestTimeToVisit: 'October to March, early morning for pleasant weather',
    duration: '2-3 hours',
    ticketPrice: { adult: 10, child: 0, senior: 0 },
    openingHours: 'Daily: 6:00 AM - 6:00 PM',
    tips: [
      'Wear comfortable shoes for extensive walking',
      'Don\'t miss the view of Taj Mahal from Musamman Burj',
      'Hire a guide to learn detailed history',
      'Photography allowed but no tripods',
      'Carry water and sun protection',
      'Combine with Taj Mahal visit on same day'
    ],
    nearbyAttractions: [
      { name: 'Taj Mahal', distance: '2.5 km' },
      { name: 'Itmad-ud-Daulah', distance: '6 km' },
      { name: 'Mehtab Bagh', distance: '3 km' },
      { name: 'Jama Masjid', distance: '1 km' }
    ],
    emergencyServices: {
      police: '100',
      ambulance: '102',
      touristPolice: '+91-562-2226368',
      nearbyHospitals: [
        { name: 'District Hospital Agra', address: 'MG Road, Agra', distance: '3 km', phone: '+91-562-2460306' },
        { name: 'Pushpanjali Hospital', address: 'Fatehabad Road', distance: '4 km', phone: '+91-562-2640011' }
      ]
    }
  },
  'itmad-ud-daulah': {
    name: 'Itmad-ud-Daulah',
    city: 'Agra',
    country: 'India',
    tagline: 'The Baby Taj',
    rating: 4.6,
    reviews: 34567,
    heroImage: 'https://images.unsplash.com/photo-1698079706222-3d2190da708e?w=1920',
    gallery: [
      'https://images.unsplash.com/photo-1698079706222-3d2190da708e?w=600',
      'https://images.unsplash.com/photo-1698079706222-3d2190da708e?w=600',
      'https://images.unsplash.com/photo-1698079706222-3d2190da708e?w=600',
      'https://images.unsplash.com/photo-1698079706222-3d2190da708e?w=600'
    ],
    description: 'Itmad-ud-Daulah is a Mughal mausoleum often regarded as a draft of the Taj Mahal. It is the first tomb in India to be built entirely of marble and is known for its intricate inlay work.',
    history: 'Built between 1622 and 1628 by Nur Jahan, the wife of Emperor Jahangir, for her father Mirza Ghiyas Beg. This tomb is considered a precursor to the Taj Mahal and is the first structure in India to be built entirely of marble. The intricate pietra dura (inlay work) inspired the decoration of the Taj Mahal.',
    highlights: [
      'First marble tomb in India',
      'Exquisite pietra dura inlay work',
      'Inspiration for Taj Mahal design',
      'Beautiful Persian-style gardens',
      'Intricate lattice screens (jali work)',
      'Peaceful and less crowded than Taj'
    ],
    facts: [
      { label: 'Built', value: '1622-1628' },
      { label: 'Built By', value: 'Nur Jahan' },
      { label: 'Built For', value: 'Mirza Ghiyas Beg' },
      { label: 'Material', value: 'White Marble' },
      { label: 'Style', value: 'Persian-Mughal' },
      { label: 'Nickname', value: 'Baby Taj' }
    ],
    bestTimeToVisit: 'October to March, morning or late afternoon for best light',
    duration: '1-1.5 hours',
    ticketPrice: { adult: 3, child: 0, senior: 0 },
    openingHours: 'Daily: 6:00 AM - 6:00 PM',
    tips: [
      'Less crowded than Taj Mahal - peaceful visit',
      'Best for photography enthusiasts',
      'Observe the intricate inlay work closely',
      'Beautiful gardens perfect for relaxation',
      'Combine with Mehtab Bagh visit',
      'Morning light is best for photography'
    ],
    nearbyAttractions: [
      { name: 'Taj Mahal', distance: '5 km' },
      { name: 'Agra Fort', distance: '6 km' },
      { name: 'Mehtab Bagh', distance: '2 km' },
      { name: 'Ram Bagh', distance: '1 km' }
    ],
    emergencyServices: {
      police: '100',
      ambulance: '102',
      touristPolice: '+91-562-2226368',
      nearbyHospitals: [
        { name: 'SN Medical College', address: 'Agra-Delhi Highway', distance: '5 km', phone: '+91-562-2520099' },
        { name: 'Amit Hospital', address: 'Sikandra, Agra', distance: '3 km', phone: '+91-562-2640000' }
      ]
    }
  },
  'qutub-minar': {
    name: 'Qutub Minar',
    city: 'Delhi',
    country: 'India',
    tagline: 'Tallest Brick Minaret in the World',
    rating: 4.8,
    reviews: 56789,
    heroImage: 'https://images.unsplash.com/photo-1665822576794-5e69fc6f2349?w=1920',
    gallery: [
      'https://images.unsplash.com/photo-1665822576794-5e69fc6f2349?w=600',
      'https://images.unsplash.com/photo-1597074866923-dc0589150358?w=600',
      'https://images.unsplash.com/photo-1665822576794-5e69fc6f2349?w=600',
      'https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?w=600'
    ],
    description: 'Qutub Minar is a minaret and "victory tower" that forms part of the Qutb complex, a UNESCO World Heritage Site. It is the tallest brick minaret in the world and an important example of Indo-Islamic architecture.',
    history: 'Construction began in 1199 by Qutb ud-Din Aibak and was completed by his successor Iltutmish. The tower has five distinct stories, each marked by a projecting balcony. It was built to celebrate Muslim dominance in Delhi after the defeat of Delhi\'s last Hindu ruler.',
    highlights: [
      'UNESCO World Heritage Site',
      'Tallest brick minaret in the world',
      'Five distinct stories with balconies',
      'Intricate carvings and calligraphy',
      'Iron Pillar of Delhi (rust-resistant)',
      'Beautiful Indo-Islamic architecture'
    ],
    facts: [
      { label: 'Height', value: '72.5 meters (238 ft)' },
      { label: 'Built', value: '1199-1220 AD' },
      { label: 'Stories', value: '5 levels' },
      { label: 'Base Diameter', value: '14.3 meters' },
      { label: 'Material', value: 'Red Sandstone & Marble' },
      { label: 'Steps', value: '379 steps' }
    ],
    bestTimeToVisit: 'October to March (winter months), early morning or late afternoon',
    duration: '1-2 hours',
    ticketPrice: { adult: 5, child: 0, senior: 0 },
    openingHours: 'Daily: 7:00 AM - 5:00 PM',
    tips: [
      'Entry to the minaret is not allowed for safety',
      'Explore the entire Qutb complex',
      'Don\'t miss the Iron Pillar',
      'Best light for photography in morning',
      'Wear comfortable walking shoes',
      'Combine with nearby Mehrauli Archaeological Park'
    ],
    nearbyAttractions: [
      { name: 'Mehrauli Archaeological Park', distance: '0.5 km' },
      { name: 'Lotus Temple', distance: '8 km' },
      { name: 'Humayun\'s Tomb', distance: '12 km' },
      { name: 'India Gate', distance: '15 km' }
    ],
    emergencyServices: {
      police: '100',
      ambulance: '102',
      touristPolice: '1363',
      nearbyHospitals: [
        { name: 'Fortis Hospital Vasant Kunj', address: 'Sector B, Vasant Kunj', distance: '5 km', phone: '+91-11-42776222' },
        { name: 'Max Hospital Saket', address: 'Saket, New Delhi', distance: '6 km', phone: '+91-11-26515050' }
      ]
    }
  },
  'gateway-of-india': {
    name: 'Gateway of India',
    city: 'Mumbai',
    country: 'India',
    tagline: 'Mumbai\'s Iconic Monument',
    rating: 4.6,
    reviews: 89012,
    heroImage: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=1920',
    gallery: [
      'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600',
      'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=600',
      'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600',
      'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=600'
    ],
    description: 'The Gateway of India is an arch-monument built in the 20th century in Mumbai. It was erected to commemorate the landing of King-Emperor George V and Queen-Empress Mary at Apollo Bunder on their visit to India in 1911.',
    history: 'Designed by Scottish architect George Wittet, the foundation stone was laid in 1911, but construction was completed only in 1924. Built in Indo-Saracenic style, it became a symbol of Mumbai and witnessed the departure of the last British troops from India in 1948.',
    highlights: [
      'Iconic symbol of Mumbai',
      'Indo-Saracenic architectural style',
      'Overlooks the Arabian Sea',
      'Popular gathering spot',
      'Gateway to Elephanta Caves',
      'Historic significance in Indian independence'
    ],
    facts: [
      { label: 'Built', value: '1911-1924' },
      { label: 'Height', value: '26 meters (85 ft)' },
      { label: 'Architect', value: 'George Wittet' },
      { label: 'Style', value: 'Indo-Saracenic' },
      { label: 'Material', value: 'Yellow Basalt & Concrete' },
      { label: 'Entry Fee', value: 'Free' }
    ],
    bestTimeToVisit: 'Early morning or evening for pleasant weather and sunset views',
    duration: '1 hour',
    ticketPrice: { adult: 0, child: 0, senior: 0 },
    openingHours: 'Open 24 hours (best visited during daylight)',
    tips: [
      'Visit early morning to avoid crowds',
      'Take a ferry to Elephanta Caves from here',
      'Enjoy street food from nearby vendors',
      'Watch the sunset over Arabian Sea',
      'Be cautious of pickpockets in crowded areas',
      'Combine with visit to Taj Mahal Palace Hotel'
    ],
    nearbyAttractions: [
      { name: 'Taj Mahal Palace Hotel', distance: '0.1 km' },
      { name: 'Colaba Causeway', distance: '0.5 km' },
      { name: 'Elephanta Caves', distance: '10 km (by ferry)' },
      { name: 'Marine Drive', distance: '3 km' }
    ],
    emergencyServices: {
      police: '100',
      ambulance: '102',
      touristPolice: '1800-22-1111',
      nearbyHospitals: [
        { name: 'Bombay Hospital', address: 'Marine Lines, Mumbai', distance: '2 km', phone: '+91-22-22067676' },
        { name: 'Breach Candy Hospital', address: 'Bhulabhai Desai Road', distance: '3 km', phone: '+91-22-23667788' }
      ]
    }
  },
  'senso-ji-temple': {
    name: 'Senso-ji Temple',
    city: 'Tokyo',
    country: 'Japan',
    tagline: 'Tokyo\'s Oldest Buddhist Temple',
    rating: 4.8,
    reviews: 67890,
    heroImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920',
    gallery: [
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600',
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600'
    ],
    description: 'Senso-ji is an ancient Buddhist temple located in Asakusa, Tokyo. It is Tokyo\'s oldest temple and one of its most significant, attracting millions of visitors annually.',
    history: 'Founded in 645 AD, Senso-ji is dedicated to Kannon, the Buddhist goddess of mercy. According to legend, two fishermen found a statue of Kannon in the Sumida River, and the temple was built to honor it. Despite being destroyed during WWII, it was rebuilt and remains a symbol of rebirth.',
    highlights: [
      'Iconic Kaminarimon (Thunder Gate)',
      'Nakamise shopping street with traditional goods',
      'Five-story pagoda',
      'Beautiful temple architecture',
      'Fortune-telling paper slips (omikuji)',
      'Peaceful temple grounds and gardens'
    ],
    facts: [
      { label: 'Founded', value: '645 AD' },
      { label: 'Deity', value: 'Kannon (Goddess of Mercy)' },
      { label: 'Visitors/Year', value: '30 million+' },
      { label: 'Gate Height', value: '11.7 meters' },
      { label: 'Pagoda Stories', value: '5 levels' },
      { label: 'Entry Fee', value: 'Free' }
    ],
    bestTimeToVisit: 'Early morning (6-8 AM) for peaceful atmosphere, or evening for illuminated views',
    duration: '1-2 hours',
    ticketPrice: { adult: 0, child: 0, senior: 0 },
    openingHours: 'Temple: 6:00 AM - 5:00 PM (Main Hall opens at 6:30 AM)',
    tips: [
      'Visit early morning to avoid crowds',
      'Try fortune-telling (omikuji) for ¥100',
      'Shop for traditional souvenirs on Nakamise Street',
      'Cleanse hands and mouth at the purification fountain',
      'Don\'t miss the giant red lantern at Kaminarimon',
      'Explore nearby Asakusa district after visiting'
    ],
    nearbyAttractions: [
      { name: 'Tokyo Skytree', distance: '1.5 km' },
      { name: 'Sumida River', distance: '0.3 km' },
      { name: 'Asakusa Culture Center', distance: '0.1 km' },
      { name: 'Ueno Park', distance: '2 km' }
    ]
  }
}

export default function PlacePage() {
  const params = useParams()
  const placeSlug = params.place as string
  const place = placeData[placeSlug]

  const [selectedImage, setSelectedImage] = useState(0)
  const [showBooking, setShowBooking] = useState(false)
  const [showCabBooking, setShowCabBooking] = useState(false)
  const [showEmergency, setShowEmergency] = useState(false)
  const [cabForm, setCabForm] = useState({ name: '', phone: '', email: '', pickup: '', date: '', time: '' })

  if (!place) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Place Not Found</h1>
          <Link href="/destinations" className="text-primary-500 hover:text-primary-600">
            ← Back to Destinations
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Gallery */}
      <div className="relative">
        <div className="relative h-[70vh] overflow-hidden">
          <motion.img
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            src={place.gallery[selectedImage]}
            alt={place.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Navigation */}
          <div className="absolute top-8 left-0 right-0 z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Link 
                href={`/cities/${place.city.toLowerCase()}`}
                className="inline-flex items-center gap-2 text-white/90 hover:text-white bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full transition"
              >
                <FiArrowLeft size={20} />
                <span>Back to {place.city}</span>
              </Link>
            </div>
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 z-10 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <FiMapPin className="text-accent-400" size={20} />
                  <span className="text-white/90">{place.city}, {place.country}</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4">
                  {place.name}
                </h1>
                <p className="text-2xl text-accent-400 font-medium mb-6">
                  {place.tagline}
                </p>
                
                <div className="flex items-center gap-6 text-white">
                  <div className="flex items-center gap-2">
                    <FiStar className="text-accent-400 fill-accent-400" size={20} />
                    <span className="font-semibold text-xl">{place.rating}</span>
                    <span className="text-white/80">({place.reviews.toLocaleString()} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiClock size={20} />
                    <span>{place.duration}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        <div className="absolute bottom-24 right-8 z-20 flex gap-2">
          {place.gallery.map((img: string, index: number) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
                selectedImage === index ? 'border-accent-400 scale-110' : 'border-white/50 hover:border-white'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
                About {place.name}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {place.description}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {place.history}
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                Why Visit?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {place.highlights.map((highlight: string, index: number) => (
                  <div key={index} className="flex items-start gap-3 bg-green-50 p-4 rounded-xl">
                    <FiCheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-800">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                Quick Facts
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {place.facts.map((fact: any, index: number) => (
                  <div key={index} className="bg-gradient-to-br from-primary-50 to-accent-50 p-6 rounded-xl text-center">
                    <p className="text-sm text-gray-600 mb-2">{fact.label}</p>
                    <p className="text-lg font-bold text-gray-900">{fact.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Visitor Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                <FiInfo className="inline mr-2" />
                Visitor Tips
              </h2>
              <div className="bg-blue-50 rounded-2xl p-6 space-y-3">
                {place.tips.map((tip: string, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-gray-700">{tip}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Nearby Attractions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                <FiNavigation className="inline mr-2" />
                Nearby Attractions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {place.nearbyAttractions.map((attraction: any, index: number) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition">
                    <span className="font-medium text-gray-900">{attraction.name}</span>
                    <span className="text-sm text-gray-600">{attraction.distance}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-6 border-2 border-gray-100">
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-gray-900">
                      ${place.ticketPrice.adult}
                    </span>
                    <span className="text-gray-600">per adult</span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Child: ${place.ticketPrice.child} • Senior: ${place.ticketPrice.senior}
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-gray-700">
                    <FiClock className="text-primary-500" size={20} />
                    <div>
                      <p className="font-medium">Duration</p>
                      <p className="text-sm text-gray-600">{place.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FiCalendar className="text-primary-500" size={20} />
                    <div>
                      <p className="font-medium">Opening Hours</p>
                      <p className="text-sm text-gray-600">{place.openingHours}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FiAward className="text-primary-500" size={20} />
                    <div>
                      <p className="font-medium">Best Time</p>
                      <p className="text-sm text-gray-600">{place.bestTimeToVisit}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={() => setShowBooking(true)}
                    className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 rounded-xl font-semibold hover:from-primary-600 hover:to-primary-700 transition shadow-lg hover:shadow-xl"
                  >
                    Book Your Visit Now
                  </button>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center gap-2 py-3 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:text-primary-500 transition">
                      <FiHeart size={20} />
                      <span>Save</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 py-3 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:text-primary-500 transition">
                      <FiShare2 size={20} />
                      <span>Share</span>
                    </button>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-green-600 mb-2">
                    <FiCheckCircle size={18} />
                    <span className="font-medium">Free cancellation</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Cancel up to 24 hours before for a full refund
                  </p>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="mt-6 bg-gradient-to-br from-accent-50 to-primary-50 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 mb-4">Why Book With Us?</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <FiCheckCircle className="text-green-600" />
                    <span>Best price guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheckCircle className="text-green-600" />
                    <span>Skip-the-line access</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheckCircle className="text-green-600" />
                    <span>24/7 customer support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheckCircle className="text-green-600" />
                    <span>Instant confirmation</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowBooking(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-md w-full"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Book Your Visit
              </h2>
              <p className="text-gray-600 mb-6">
                Select your preferred date and number of visitors
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Visit Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Adults
                  </label>
                  <input
                    type="number"
                    min="1"
                    defaultValue="2"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Children
                  </label>
                  <input
                    type="number"
                    min="0"
                    defaultValue="0"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary-500 outline-none"
                  />
                </div>
                <button className="w-full bg-primary-500 text-white py-4 rounded-xl font-semibold hover:bg-primary-600 transition">
                  Continue to Payment
                </button>
                <button 
                  onClick={() => setShowBooking(false)}
                  className="w-full py-3 text-gray-600 hover:text-gray-900 transition"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
