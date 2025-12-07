import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const AYUBenefits = () => {
  const sections = [
    {
      id: 1,
      title: 'Whole-Person Healing',
      description: 'We don\'t just treat symptoms. AYUSH works by finding the root cause—restoring harmony between mind, body, and spirit.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755590537/Screenshot_2025-08-19_at_1.31.20_PM_iuobmq.png',
      imageAlt: 'Illustration of holistic balance',
      imagePosition: 'right'
    },
    {
      id: 2,
      title: 'Safe, Natural Therapies',
      description: 'Gentle. Non-invasive. Based on nature. AYUSH therapies are safe for all ages and ideal for long-term wellness.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755590581/Screenshot_2025-08-19_at_1.32.46_PM_fsdk2g.png',
      imageAlt: 'Natural therapy illustration',
      imagePosition: 'left'
    },
    {
      id: 3,
      title: 'Stay Healthy, Stay Ahead',
      description: 'Prevention is powerful. From personalized diet plans to daily routines, our approach helps you avoid illness before it starts.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755590634/Screenshot_2025-08-19_at_1.33.36_PM_es2bst.png',
      imageAlt: 'Healthy lifestyle illustration',
      imagePosition: 'right'
    },
    {
      id: 4,
      title: 'Mental & Emotional Support',
      description: 'Through yoga, breathing practices, and guided meditation, you\'ll find calm, reduce anxiety, and improve your emotional well-being.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755590680/Screenshot_2025-08-19_at_1.34.25_PM_lwdvuj.png',
      imageAlt: 'Meditation and calm',
      imagePosition: 'left'
    },
    {
      id: 5,
      title: 'Care That Respects Your Roots',
      description: 'AYUSH practices are deeply connected to cultural traditions trusted for generations—offering comfort, familiarity, and lasting impact.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755590729/Screenshot_2025-08-19_at_1.35.16_PM_sfihcw.png',
      imageAlt: 'Cultural care illustration',
      imagePosition: 'right'
    }
  ]

  return (
    <>
      <HeroSection {...heroData.ayuBenefits} />

      {/* Main Content Sections */}
      {sections.map((section, index) => (
        <section 
          key={section.id} 
          className={`py-10 sm:py-14 ${index % 2 === 0 ? 'bg-white' : 'bg-[#fffefe]'}`}
        >
          <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center ${
              section.imagePosition === 'right' ? '' : 'lg:grid-flow-dense'
            }`}>
              {/* Image */}
              <motion.div
                className={`flex justify-center ${section.imagePosition === 'right' ? 'lg:order-1' : 'lg:order-2'}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ delay: 0.1 }}
              >
                <figure className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] my-4">
                  <img 
                    src={section.image} 
                    alt={section.imageAlt}
                    className="w-full h-[300px] sm:h-[350px] md:h-[400px] object-cover"
                    loading="lazy"
                  />
                </figure>
              </motion.div>

              {/* Text Content */}
              <motion.div
                className={section.imagePosition === 'right' ? 'lg:order-2' : 'lg:order-1'}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
              >
                <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 relative pb-3 sm:pb-4`} style={{ color: COLORS.HEADING }}>
                  {section.id}. {section.title}
                  <span className="absolute bottom-0 left-0 w-12 sm:w-16 h-1 rounded" style={{ background: `linear-gradient(to right, ${COLORS.HEADING}, ${COLORS.PARAGRAPH})` }}></span>
                </h2>
                <p className={`text-sm sm:text-base leading-relaxed mb-4 sm:mb-6`} style={{ color: COLORS.PARAGRAPH }}>
                  {section.description}
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

export default AYUBenefits
