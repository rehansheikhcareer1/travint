import Hero from '@/components/Hero'
import DestinationSlider from '@/components/DestinationSlider'
import FeaturedTours from '@/components/FeaturedTours'
import TrekkingSection from '@/components/TrekkingSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import Newsletter from '@/components/Newsletter'

export default function Home() {
  return (
    <>
      <Hero />
      <DestinationSlider />
      <FeaturedTours />
      <TrekkingSection />
      <WhyChooseUs />
      <Newsletter />
    </>
  )
}
