import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS } from '../../constants/colors'

const B2B = () => {
  const sections = [
    {
      id: 1,
      title: 'Branded Platforms',
      description: 'Web + mobile experiences, fully customized to your brand.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759832488/Screenshot_2025-10-07_at_3.50.58_PM_y6yp3v.png',
      imageAlt: 'Branded platforms',
      imagePosition: 'right',
      features: []
    },
    {
      id: 2,
      title: 'Complete Virtual Visit Tools',
      description: 'Video consults, scheduling, triage, and EHR access in one place.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759832543/Screenshot_2025-10-07_at_3.52.08_PM_k7pjwb.png',
      imageAlt: 'Complete virtual visit tools',
      imagePosition: 'left',
      features: []
    },
    {
      id: 3,
      title: 'AI-Driven Insights',
      description: 'Real-time health data, risk scores, and predictive diagnostics.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759832318/img45_k9zpbz.jpg',
      imageAlt: 'AI-driven insights',
      imagePosition: 'right',
      features: []
    },
    {
      id: 4,
      title: 'Scalable & Flexible',
      description: 'Great for specialty care, chronic care, behavioral health, and more.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759832639/Screenshot_2025-10-07_at_3.53.35_PM_lxepa0.png',
      imageAlt: 'Scalable & Flexible',
      imagePosition: 'left',
      features: []
    },
    {
      id: 5,
      title: 'Always-On Monitoring',
      description: 'Connected wearables and real-time alerts for early interventions.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759832321/img47_hmtptp.jpg',
      imageAlt: 'Always-On Monitoring',
      imagePosition: 'right',
      features: []
    },
    {
      id: 6,
      title: 'Built for Teams',
      description: 'Enable collaboration across providers in one virtual environment.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759832801/Screenshot_2025-10-07_at_3.56.26_PM_dxtina.png',
      imageAlt: 'Built for teams',
      imagePosition: 'left',
      features: []
    },
    {
      id: 7,
      title: 'Integrated Billing',
      description: 'Supports RPM, CCM, Medicare & Medicaid billing workflows.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759832849/Screenshot_2025-10-07_at_3.57.16_PM_nzhhyq.png',
      imageAlt: 'Integrated billing',
      imagePosition: 'right',
      features: []
    },
    {
      id: 8,
      title: 'Who It\'s Built For',
      description: 'Hospitals & Health Systems, Insurers & Managed Care, Clinics & Private Practices, Home & Long-Term Care Providers.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759832930/Screenshot_2025-10-07_at_3.58.32_PM_jcft7i.png',
      imageAlt: 'Care teams illustration',
      imagePosition: 'left',
      features: []
    },
    {
      id: 9,
      title: 'Developer Tools & API Access',
      description: 'Already have a platform? Vitals7\'s API brings embedded diagnostics, wearable data, and predictive analytics into your existing tools—with enterprise-grade security and full HIPAA/GDPR compliance.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759832999/Screenshot_2025-10-07_at_3.59.46_PM_zxbxe3.png',
      imageAlt: 'Developer tools illustration',
      imagePosition: 'right',
      features: []
    },
    {
      id: 10,
      title: 'Let\'s Talk',
      description: 'Looking to launch your own branded virtual care platform? We\'ll help you get there—fast, secure, and fully customized.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759833059/Screenshot_2025-10-07_at_4.00.40_PM_argyvk.png',
      imageAlt: 'Team collaboration illustration',
      imagePosition: 'left',
      features: []
    }
  ]

  return (
    <>
      <HeroSection {...heroData.b2b} />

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
                <figure className="w-full max-w-[300px] sm:max-w-[350px] my-4">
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

export default B2B
