import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const AYUServices = () => {
  const sections = [
    {
      id: 1,
      title: 'Personalized AYUSH Programs',
      description: 'Tailored care plans combining Ayurveda, Yoga, Unani, Siddha, and Homeopathy with modern science.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1756388752/img43_fyty18.jpg',
      imageAlt: 'AYUSH programs - full figure portrait',
      imagePosition: 'right'
    },
    {
      id: 2,
      title: 'Wellness Tools That Empower',
      description: 'Access digital health tools, tracking, and AI-driven insights designed to support your AYUSH journey.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1756388754/img46_p6ay08.jpg',
      imageAlt: 'Wellness tools',
      imagePosition: 'left'
    },
    {
      id: 3,
      title: 'Root-Cause Healing',
      description: 'Go beyond symptom management with natural and sustainable approaches to long-term wellness.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1756389079/Screenshot_2025-08-28_192030_u3mmre.png',
      imageAlt: 'Root cause healing',
      imagePosition: 'right'
    },
    {
      id: 4,
      title: 'Community & Emotional Support',
      description: 'Join supportive groups and connect with experts for holistic guidance on your health path.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1756389079/Screenshot_2025-08-28_192049_i9btuc.png',
      imageAlt: 'Community support',
      imagePosition: 'left'
    },
    {
      id: 5,
      title: 'Affordable Care',
      description: 'Transparent, subscription-based pricing ensures access to AYUSH care without hidden costs.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1756389080/Screenshot_2025-08-28_192007_pc3ypp.png',
      imageAlt: 'Affordable care',
      imagePosition: 'right'
    },
    {
      id: 6,
      title: 'Corporate Wellness',
      description: 'Bring AYUSH benefits to your workplace with custom wellness programs for teams.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1756389082/Screenshot_2025-08-28_191925_hjfyds.png',
      imageAlt: 'Corporate wellness',
      imagePosition: 'left'
    },
    {
      id: 7,
      title: '24/7 Access',
      description: 'Support available anytime, anywhere—through telehealth, chat, and app tools.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1756389083/Screenshot_2025-08-28_191905_kaq5ml.png',
      imageAlt: '24/7 access',
      imagePosition: 'right'
    },
    {
      id: 8,
      title: 'Holistic Wellness, Simplified',
      description: 'Science-backed, tradition-rooted, and designed to integrate seamlessly into your life.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1756389084/Screenshot_2025-08-28_191840_zoyjpl.png',
      imageAlt: 'Holistic wellness',
      imagePosition: 'left'
    }
  ]

  return (
    <>
      <HeroSection {...heroData.ayuServices} />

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

      {/* CTA Band */}
      <section
        className="py-10 sm:py-14 text-center text-white"
        style={{
          background: `linear-gradient(90deg, ${COLORS.HEADING}, #3ecf8e)`
        }}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6`} style={{ color: COLORS.BACKGROUND }}>
              Get started with Vitals7 today
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg mb-6 sm:mb-8`} style={{ color: '#eafff6' }}>
              Personalized, natural care—designed for your lifestyle
            </p>
            <a
              href="https://dev-app.vitals7.com/sign-in"
              className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
              style={{
                backgroundColor: COLORS.SECONDARY,
                color: COLORS.HEADING
              }}
            >
              Start Your Wellness Journey
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default AYUServices
