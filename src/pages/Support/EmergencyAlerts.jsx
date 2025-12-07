import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const EmergencyAlerts = () => {
  const sections = [
    {
      id: 1,
      title: 'Emergency Response & Fall Prevention',
      description: 'From predictive fall detection to chronic care monitoring, Vitals7 helps you protect at-risk populations with intelligent, connected tools.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759834235/Screenshot_2025-10-07_at_4.19.53_PM_tc9osa.png',
      imageAlt: 'Emergency response illustration',
      imagePosition: 'right',
      features: [
        {
          text: 'Instant fall alerts with 24/7 AI-powered PERS'
        },
        {
          text: 'Predictive risk alerts to reduce hospitalizations'
        },
        {
          text: 'Two-way communication, GPS tracking, and cloud dashboards'
        },
        {
          text: 'Medicare/CMS billing support included'
        }
      ]
    },
    {
      id: 2,
      title: 'Remote Patient Monitoring & Chronic Care',
      description: 'Continuous monitoring and AI-driven insights to support better outcomes for chronic care patients.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759834301/Screenshot_2025-10-07_at_4.21.25_PM_sy3bmn.png',
      imageAlt: 'RPM devices and dashboard',
      imagePosition: 'left',
      features: [
        {
          text: 'Continuous vitals tracking with wearables'
        },
        {
          text: 'AI-driven care plans and symptom check-ins'
        },
        {
          text: 'Predictive alerts for early intervention'
        },
        {
          text: 'CMS-compliant RPM & CCM billing codes'
        }
      ]
    },
    {
      id: 3,
      title: 'Vitals7 Marketplace & Health Store',
      description: 'Your one-stop shop for AI-powered healthcare tools—designed to help you scale smarter.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759834354/Screenshot_2025-10-07_at_4.22.18_PM_wu28co.png',
      imageAlt: 'Marketplace overview',
      imagePosition: 'right',
      features: [
        {
          text: 'FDA-approved wearables & diagnostic devices'
        },
        {
          text: 'Predictive analytics & plug-and-play APIs'
        },
        {
          text: 'RPM & telehealth kits for chronic disease support'
        },
        {
          text: 'Subscription, rental, and custom bundles'
        }
      ]
    },
    {
      id: 4,
      title: 'Personalized Digital Health Store',
      description: 'Smart product recommendations and seamless integration for better patient care.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759834402/Screenshot_2025-10-07_at_4.23.07_PM_urxvt3.png',
      imageAlt: 'Digital health store',
      imagePosition: 'left',
      features: [
        {
          text: 'Smart product recommendations based on health data'
        },
        {
          text: 'Seamless EHR integration for clinician referrals'
        },
        {
          text: 'Voice + chatbot shopping assistance'
        },
        {
          text: 'Flexible shipping, refills, and subscriptions'
        }
      ]
    },
    {
      id: 5,
      title: "Let's Talk About What You Need",
      description: 'From monitoring to marketplaces—we\'re here to help you deliver better care with less friction.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759834468/Screenshot_2025-10-07_at_4.24.10_PM_xulqkk.png',
      imageAlt: 'Teams collaborating',
      imagePosition: 'right',
      features: []
    }
  ]

  return (
    <>
      <HeroSection {...heroData.emergencyAlerts} />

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
                <figure className="w-full max-w-[350px] sm:max-w-[400px] my-4">
                  <img 
                    src={section.image} 
                    alt={section.imageAlt}
                    className="w-full h-[350px] sm:h-[400px] md:h-[450px] object-cover"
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

                {/* Features List */}
                {section.features.length > 0 && (
                  <ul className="space-y-3 sm:space-y-4 md:space-y-5">
                    {section.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 sm:gap-4 group">
                        <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5" style={{ backgroundColor: COLORS.HEADING, color: COLORS.BACKGROUND }}>
                          ✓
                        </span>
                        <span className={`text-sm sm:text-base leading-relaxed flex-1`} style={{ color: COLORS.HEADING }}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

export default EmergencyAlerts
