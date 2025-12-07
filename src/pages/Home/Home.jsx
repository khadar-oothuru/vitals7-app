import HeroSection from '../../components/HeroSection'
import FeatureCards from '../../components/home/FeatureCards'
import WhyVitals7 from '../../components/home/WhyVitals7'
import Testimonials from '../../components/home/Testimonials'
import FAQ from '../../components/home/FAQ'
import ContactForm from '../../components/home/ContactForm'
import CTABand from '../../components/home/CTABand'
import { heroData } from '../../constants/heroData'

const Home = () => {
  return (
    <>
      <HeroSection {...heroData.home} />
      
      <div className="max-w-[1180px] mx-auto px-5">
        <FeatureCards />
      </div>

      <div className="max-w-[1180px] mx-auto px-5">
        <WhyVitals7 />
        <Testimonials />
        <FAQ />
        <ContactForm />
      </div>

      <CTABand />
    </>
  )
}

export default Home
