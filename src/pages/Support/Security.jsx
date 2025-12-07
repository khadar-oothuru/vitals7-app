import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const Security = () => {
  const sections = [
    {
      id: 1,
      title: 'Enterprise-Grade Protection',
      description: 'We build on trusted infrastructure (AWS) to keep your information safe and accessible—always.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417239/Screenshot_2025-08-17_132211_fph14h.png',
      imageAlt: 'Enterprise Security - Purple padlock with key and circuit board design',
      imagePosition: 'right',
      features: [
        {
          text: 'Encrypted Storage: AES-256 for storage, SSL/TLS for all transfers'
        },
        {
          text: 'Redundant Reliability & Backups: Built-in reliability even in emergencies'
        },
        {
          text: 'DDoS Protection: Keeps your access uninterrupted'
        }
      ]
    },
    {
      id: 2,
      title: '24/7 Monitoring & Testing',
      description: "Security threats don't keep office hours. Neither do we.",
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417239/Screenshot_2025-08-17_132218_vdqeff.png',
      imageAlt: '24/7 Monitoring Dashboard - Dark themed digital dashboard with charts and data',
      imagePosition: 'left',
      features: [
        {
          text: 'Real-time system monitoring'
        },
        {
          text: 'Third-party audits and compliance checks'
        },
        {
          text: 'Regular penetration testing to stay ahead of risks'
        }
      ]
    },
    {
      id: 3,
      title: 'Smart Access Controls',
      description: "Your data is private—only the right people see what's needed to support your care.",
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417240/Screenshot_2025-08-17_132227_lrrwjl.png',
      imageAlt: 'Smart Access Controls - Person working with precision tools and bright lighting',
      imagePosition: 'right',
      features: [
        {
          text: 'Role-based permissions'
        },
        {
          text: 'Multi-factor authentication (MFA)'
        },
        {
          text: 'Strong password requirements'
        }
      ]
    }
  ]

  return (
    <>
      <HeroSection {...heroData.security} />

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

export default Security

