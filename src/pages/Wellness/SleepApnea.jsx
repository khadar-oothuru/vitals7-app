import { motion } from 'framer-motion'
import { fadeUpVariants } from '../../utils/animations'
import { useState } from 'react'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const SleepApnea = () => {
  const [showComingSoon, setShowComingSoon] = useState(false)

  const sections = [
    {
      id: 1,
      title: 'Know More. Sleep Better.',
      description: 'We help you understand what sleep apnea really is, why it happens, and how it impacts your body and mind. With tailored insights and counseling, we break down complex health data into simple, actionable advice.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755416170/sleep_b4uas5.jpg',
      imageAlt: 'Sleep Apnea Symptoms',
      imagePosition: 'right',
      features: [
        { text: 'Learn the symptoms, risks, and causes' },
        { text: 'Get guidance on lifestyle changes that matter' },
        { text: 'Make informed decisions with confidence' }
      ]
    },
    {
      id: 2,
      title: 'Predict Problems Before They Start',
      description: 'Using advanced AI and our proprietary risk-scoring model, Vitals7 can detect early warning signs—long before the condition becomes severe.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755416170/predict_h4my16.jpg',
      imageAlt: 'AI Risk Scoring',
      imagePosition: 'left',
      features: [
        { text: 'Analyze data from wearables and BYOD devices' },
        { text: 'Get real-time alerts based on your sleep, oxygen, and breathing patterns' },
        { text: 'Act early to avoid long-term damage' }
      ]
    },
    {
      id: 3,
      title: 'Stay on Track with 24/7 Monitoring',
      description: "You can't fix what you don't track. That's why we give you the tools to see what's happening—night after night.",
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755416170/running_sn7xfp.jpg',
      imageAlt: '24/7 Monitoring',
      imagePosition: 'right',
      features: [
        { text: 'Track sleep quality and patterns' },
        { text: 'Monitor oxygen levels and respiration' },
        { text: 'Use insights to improve sleep and overall wellness' }
      ]
    },
    {
      id: 4,
      title: 'Support That Grows With You',
      description: "Sleep apnea doesn't exist in a vacuum—it affects (and is affected by) other parts of your health. That's why we take a whole-body approach, helping you manage sleep apnea alongside other chronic conditions like high blood pressure, diabetes, or obesity.",
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755416170/medical_e3txki.jpg',
      imageAlt: 'Whole-Body Approach',
      imagePosition: 'left',
      features: [
        { text: 'Ongoing support and personalized counseling' },
        { text: 'Continuous optimization of your care plan' },
        { text: 'Lifestyle guidance tailored to your body and goals' }
      ]
    },
    {
      id: 5,
      title: 'Technology + Human Care = Real Change',
      description: 'At Vitals7, we combine innovative tools with compassionate support to help you sleep better, feel better, and live stronger.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755416171/techhumancare_gznnpd.jpg',
      imageAlt: 'Innovative Tools',
      imagePosition: 'right',
      features: [
        { text: 'Predictive tech that works' },
        { text: 'Care plans built around you' },
        { text: 'Real-time feedback and continuous learning' }
      ]
    }
  ]

  return (
    <>
      {/* Hero Section - Just image, no background overlay */}
      <section 
        className="relative w-full overflow-hidden text-center text-white flex items-center justify-center"
        style={{ minHeight: '75vh' }}
      >
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroData.sleepApnea.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          aria-hidden="true"
        />
        <div className="relative z-[2] max-w-[1180px] mx-auto px-5 py-5 w-full">
          <motion.h1 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-2 drop-shadow-lg"
            style={{ 
              color: COLORS.HERO_HEADING
            }}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            transition={{ duration: 0.6 }}
          >
            {heroData.sleepApnea.title}
          </motion.h1>
          {heroData.sleepApnea.subtitle && (
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-6 drop-shadow-md font-medium"
              style={{ color: COLORS.HERO_HEADING }}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              {heroData.sleepApnea.subtitle}
            </motion.p>
          )}
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.h2
            className={`${TYPOGRAPHY.H2} text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4 sm:mb-6`}
            style={{ color: COLORS.HEADING }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Early detection, real-time insights, and personalized care from Vitals7.
          </motion.h2>
          <motion.p
            className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg text-center max-w-[700px] mx-auto mb-6 sm:mb-8`}
            style={{ color: COLORS.PARAGRAPH }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            Sleep apnea affects millions—but many don't even know they have it. Left untreated, it can lead to serious complications, from heart problems to chronic fatigue. At Vitals7, we're changing how sleep apnea is understood and managed. With the power of technology, education, and continuous support, we help you take charge of your sleep—and your health.
          </motion.p>
          <motion.div
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            <a
              href="https://dev-app.vitals7.com/"
              className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
              style={{
                backgroundColor: COLORS.HEADING,
                color: COLORS.BACKGROUND
              }}
              aria-label="Get Started with Smart Sleep Support"
            >
              Get Started with Smart Sleep Support
            </a>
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
                {section.features && section.features.length > 0 && (
                  <ul className="space-y-3 sm:space-y-4">
                    {section.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 sm:gap-4">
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

      {/* Call to Action Button Section */}
      <section 
        className="py-10 sm:py-14 text-center"
        style={{ 
          background: `linear-gradient(90deg, ${COLORS.HEADING}, #3ecf8e)`
        }}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.h2
            className={`${TYPOGRAPHY.H2} text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8`}
            style={{ color: COLORS.BACKGROUND }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Ready to Take Control of Your Sleep Health?
          </motion.h2>
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            <a
              href="https://dev-app.vitals7.com/"
              className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
              style={{
                backgroundColor: '#ffd977',
                color: '#0f3b3a'
              }}
              aria-label="Join Now and Sleep Smarter"
            >
              Join Now and Sleep Smarter
            </a>
            <button
              onClick={() => setShowComingSoon(true)}
              className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base border-2"
              style={{
                backgroundColor: 'transparent',
                color: COLORS.BACKGROUND,
                borderColor: COLORS.BACKGROUND
              }}
              aria-label="Explore the Sleep Apnea App"
            >
              Explore the Sleep Apnea App
            </button>
          </motion.div>
        </div>
      </section>

      {/* Coming Soon Modal */}
      {showComingSoon && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center text-center p-4 sm:p-8 z-[9999]"
          onClick={() => setShowComingSoon(false)}
        >
          <div
            className="max-w-[780px] w-full bg-white p-6 sm:p-8 rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h1 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-4`} style={{ color: COLORS.HEADING }}>
              Sleep Apnea App — Coming Soon
            </h1>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg mb-6`} style={{ color: COLORS.PARAGRAPH }}>
              We're putting the finishing touches on an experience designed to help you monitor, understand, and improve your sleep health. Thanks for your patience while we get it just right.
            </p>
            <button
              onClick={() => setShowComingSoon(false)}
              className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
              style={{
                backgroundColor: COLORS.HEADING,
                color: COLORS.BACKGROUND
              }}
              aria-label="Go back to main page"
            >
              Go Back
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default SleepApnea
