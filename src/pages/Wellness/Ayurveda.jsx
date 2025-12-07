import { motion } from 'framer-motion'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const Ayurveda = () => {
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
            backgroundImage: `url(${heroData.ayurveda.backgroundImage})`,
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
            {heroData.ayurveda.title}
          </motion.h1>
          {heroData.ayurveda.subtitle && (
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-6 drop-shadow-md font-medium"
              style={{ color: COLORS.HERO_HEADING }}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              {heroData.ayurveda.subtitle}
            </motion.p>
          )}
        </div>
      </section>

      {/* Section 1 - Ayurveda: Balance From Within */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.div
            className="text-center max-w-[820px] mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6`} style={{ color: COLORS.HEADING }}>
              Ayurveda: Balance From Within
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg leading-relaxed mb-3 sm:mb-4`} style={{ color: COLORS.PARAGRAPH }}>
              At Vitals7, we believe in combining ancient wisdom with modern care. That's why we embrace Ayurveda—a 5,000-year-old science that helps you find balance in body, mind, and spirit.
            </p>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg leading-relaxed mb-3 sm:mb-4`} style={{ color: COLORS.PARAGRAPH }}>
              Using personalized insights based on your body type (Prakriti), we guide you toward healthier habits through tailored nutrition, daily routines, and herbal support. Whether you're looking to boost your immunity, increase energy, or address ongoing health issues, Ayurveda helps you heal from the inside out.
            </p>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold`} style={{ color: COLORS.HEADING }}>
              Feel grounded. Feel better. Feel like yourself again.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 2 - Holistic Healing (image LEFT, text RIGHT) */}
      <section className="py-10 sm:py-14 bg-[#fffefe] border-t" style={{ borderColor: `${COLORS.PARAGRAPH}20` }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
            <motion.div
              className="flex justify-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
            >
              <img 
                src="https://res.cloudinary.com/dpolvhlym/image/upload/v1755593073/Screenshot_2025-08-19_at_2.14.14_PM_p4boti.png" 
                alt="Holistic app mock"
                className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] h-[300px] sm:h-[350px] md:h-[400px] object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.1 }}
            >
              <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`} style={{ color: COLORS.HEADING }}>
                Holistic Healing That Looks at the Whole You
              </h2>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg leading-relaxed mb-3`} style={{ color: COLORS.PARAGRAPH }}>
                Your health is more than just symptoms—it's your lifestyle, emotions, and mindset too. Our holistic medicine programs take care of all of you.
              </p>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg leading-relaxed mb-3`} style={{ color: COLORS.PARAGRAPH }}>
                Through mindfulness tools, natural therapies, and stress relief practices, we help you manage chronic conditions and maintain long-term wellness.
              </p>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg leading-relaxed`} style={{ color: COLORS.PARAGRAPH }}>
                Because real health supports your whole self—body, mind, and soul.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3 - Integrative Wellness (text LEFT, image RIGHT) */}
      <section className="py-10 sm:py-14 bg-white border-t" style={{ borderColor: `${COLORS.PARAGRAPH}20` }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
            >
              <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`} style={{ color: COLORS.HEADING }}>
                Integrative Wellness: Ancient Care Meets Smart Tech
              </h2>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg leading-relaxed mb-3`} style={{ color: COLORS.PARAGRAPH }}>
                We bring tradition and innovation together to create a truly modern wellness experience. With real-time health tracking, AI-powered recommendations, and seamless integration with your own health devices, Vitals7 makes holistic healing more precise and personalized.
              </p>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg leading-relaxed mb-3`} style={{ color: COLORS.PARAGRAPH }}>
                This isn't alternative medicine—it's integrated care that empowers you to take charge of your health with tools that actually work.
              </p>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold`} style={{ color: COLORS.HEADING }}>
                Wellness that's personalized. Powerful. And built for today.
              </p>
            </motion.div>
            <motion.div
              className="flex justify-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.1 }}
            >
              <img 
                src="https://res.cloudinary.com/dpolvhlym/image/upload/v1755593073/Screenshot_2025-08-19_at_2.14.14_PM_p4boti.png" 
                alt="Integrative tech"
                className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] h-[300px] sm:h-[350px] md:h-[400px] object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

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
              Ready to Explore a Smarter Way to Feel Better?
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg mb-6 sm:mb-8`} style={{ color: '#eafff6' }}>
              Join Vitals7 and discover a whole new approach to wellness—where ancient care meets modern convenience.
            </p>
            <a 
              href="https://dev-app.vitals7.com/sign-in" 
              className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
              style={{
                backgroundColor: COLORS.SECONDARY,
                color: COLORS.HEADING
              }}
              aria-label="Get started with Vitals7"
            >
              Get Started
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Ayurveda
