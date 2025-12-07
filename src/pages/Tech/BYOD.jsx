import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const BYOD = () => {
  const sections = [
    {
      id: 1,
      title: 'Personalized Care Without the Learning Curve',
      description: 'From managing chronic conditions like diabetes or hypertension to staying on top of your fitness goals, we make it easy. Vitals7 connects seamlessly with a wide range of devices to deliver insights that actually make a difference.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1755596537/byod1_ehxm9t.png',
      imageAlt: 'Illustration: Personalized care with devices',
      imagePosition: 'right',
      features: [
        {
          text: 'Better control over your health—on your terms'
        },
        {
          text: 'Real-time feedback that keeps you informed'
        },
        {
          text: 'More precise support for your unique goals'
        }
      ]
    },
    {
      id: 2,
      title: 'Built for the Future of Care',
      description: 'We\'re not just compatible with your devices—we\'re redefining what compatibility means. Our BYOD philosophy ensures your favorite tools fit into your health journey without friction. Plus, we\'re working hand-in-hand with tech partners and healthcare providers to create a seamless, all-in-one experience.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1755596536/byod2_nxp3o0.png',
      imageAlt: 'Illustration: Built for the future of care',
      imagePosition: 'left',
      features: [
        {
          text: 'Lower costs—no need for extra gear'
        },
        {
          text: 'A platform that evolves with you'
        },
        {
          text: 'A care system that feels personal, not clinical'
        }
      ]
    },
    {
      id: 3,
      title: 'Your Health, In Real-Time',
      description: 'Vitals7 integrates with top-tier devices from brands like Fitbit, Omron, iHealth, Vocare, iSmarch, Apple, Masimo, and Dexcom. That means we track everything from heart rate and glucose to oxygen and activity levels—all in real-time.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1755596535/byod3_kkx9nl.png',
      imageAlt: 'Illustration: Real-time health tracking',
      imagePosition: 'right',
      features: [
        {
          text: 'Spot trends before they become problems'
        },
        {
          text: 'Stay motivated by tracking what counts'
        },
        {
          text: 'Make confident, informed choices—every day'
        }
      ]
    },
    {
      id: 4,
      title: 'Health That Works the Way You Do',
      description: 'At Vitals7, we\'re not just embracing innovation—we\'re shaping it. By blending your everyday tech with smart analytics, telehealth, and real-time monitoring, we make healthcare feel simple, proactive, and empowering.',
      image: 'https://res.cloudinary.com/dgtqgwtot/image/upload/v1755596537/byod1_ehxm9t.png',
      imageAlt: 'Health that works',
      imagePosition: 'left',
      features: []
    }
  ]

  return (
    <>
      <HeroSection {...heroData.byod} />

      {/* Intro Section */}
      <section className="py-10 sm:py-14 pt-12 sm:pt-16">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.div
            className="text-center max-w-[820px] mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <h2 className={`${TYPOGRAPHY.PARAGRAPH} sm:text-lg md:text-xl font-bold leading-relaxed mb-3`} style={{ color: COLORS.HEADING }}>
              At Vitals7, your care revolves around you. That's why we support the devices you already use—whether it's a Fitbit, Apple Watch, or advanced glucose monitor. No need for new equipment or confusing setups. Just connect and go.
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH} font-bold`} style={{ color: COLORS.HEADING }}>
              Your device. Your data. Your health.
            </p>
          </motion.div>
        </div>
      </section>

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

export default BYOD
