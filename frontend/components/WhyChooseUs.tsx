'use client'

import { motion } from 'framer-motion'
import { FiAward, FiDollarSign, FiHeadphones, FiShield } from 'react-icons/fi'

const features = [
  {
    icon: FiAward,
    title: 'Best Price Guarantee',
    description: 'Find a lower price? We will match it and give you an extra 5% off.'
  },
  {
    icon: FiShield,
    title: 'Safe & Secure',
    description: 'Your data and payments are protected with industry-leading security.'
  },
  {
    icon: FiHeadphones,
    title: '24/7 Support',
    description: 'Our travel experts are available round the clock to assist you.'
  },
  {
    icon: FiDollarSign,
    title: 'No Hidden Fees',
    description: 'Transparent pricing with no surprise charges at checkout.'
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
            Why Choose Travint?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're committed to making your travel experience seamless and memorable
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <feature.icon className="text-white" size={32} />
              </motion.div>
              <h3 className="text-xl font-display font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
