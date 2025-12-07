import { motion } from 'framer-motion'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const IntegrativeMedicine = () => {
  const services = [
    {
      id: 1,
      title: 'Diagnostic & Preventive Medicine',
      description: 'Comprehensive assessments and early detection strategies to prevent disease before it starts.',
      features: [
        'Advanced Laboratory Testing',
        'Genetic Analysis',
        'Nutritional Assessment',
        'Hormone Evaluation'
      ],
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755871469/img54_peyayf.jpg',
      imagePosition: 'right'
    },
    {
      id: 2,
      title: 'Functional Medicine',
      description: 'Systems-based approach focused on identifying and addressing the root causes of disease.',
      features: [
        'Gut Health Optimization',
        'Detoxification Programs',
        'Microbiome Analysis',
        'Metabolic Restoration'
      ],
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755871470/img55_pmazto.jpg',
      imagePosition: 'left'
    },
    {
      id: 3,
      title: 'Individual Treatment Plans',
      description: 'Personalized protocols designed specifically for your unique health profile and goals.',
      features: [
        'Customized Nutrition Plans',
        'Supplement Protocols',
        'Lifestyle Modifications',
        'Mind-Body Therapies'
      ],
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755871470/img56_oulevt.jpg',
      imagePosition: 'right'
    },
    {
      id: 4,
      title: 'Telehealth with Integrative Perspective',
      description: 'Remote consultations that maintain the same comprehensive, integrative approach to your health.',
      features: [
        'Virtual Consultations',
        'Remote Monitoring',
        'Digital Health Coaching',
        'Secure Health Platform'
      ],
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755871471/img57_pyagbt.jpg',
      imagePosition: 'left'
    },
    {
      id: 5,
      title: 'Mental Health & Stress Management',
      description: 'Holistic approach to mental wellness that addresses psychological and physiological factors.',
      features: [
        'Stress Assessment',
        'Mindfulness Training',
        'Nutritional Psychiatry',
        'Adrenal Support'
      ],
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755871750/Screenshot_2025-08-22_at_7.38.50_PM_qevknx.png',
      imagePosition: 'right'
    },
    {
      id: 6,
      title: 'Chronic Disease Management',
      description: 'Comprehensive management of chronic conditions using integrative principles.',
      features: [
        'Diabetes Management',
        'Cardiovascular Health',
        'Autoimmune Support',
        'Pain Management'
      ],
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755871854/Screenshot_2025-08-22_at_7.40.40_PM_wjpwbw.png',
      imagePosition: 'left'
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
            backgroundImage: `url(${heroData.integrativeMedicine.backgroundImage})`,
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
            {heroData.integrativeMedicine.title}
          </motion.h1>
          {heroData.integrativeMedicine.subtitle && (
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-6 drop-shadow-md font-medium"
              style={{ color: COLORS.HERO_HEADING }}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              {heroData.integrativeMedicine.subtitle}
            </motion.p>
          )}
          {heroData.integrativeMedicine.buttons.length > 0 && (
            <motion.div 
              className="flex gap-4 justify-center flex-wrap"
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {heroData.integrativeMedicine.buttons.map((button, index) => (
                <a 
                  key={index}
                  className="px-6 py-3.5 rounded-full font-extrabold text-base tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-250 relative overflow-hidden"
                  style={button.variant === 'primary' 
                    ? { 
                        color: COLORS.PRIMARY,
                        backgroundColor: COLORS.SECONDARY
                      }
                    : {
                        backgroundColor: COLORS.BACKGROUND,
                        color: COLORS.HEADING
                      }
                  }
                  href={button.href} 
                  aria-label={button.ariaLabel}
                >
                  {button.text}
                </a>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* What is Integrative Medicine */}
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
                What is Integrative and Functional Medicine?
              </h2>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-6 sm:mb-8`} style={{ color: COLORS.PARAGRAPH }}>
                Integrative medicine combines the best of conventional and complementary therapies to treat the whole person, not just the disease. Functional medicine focuses on identifying and addressing the root causes of illness.
              </p>
              <ul className="list-none space-y-3 sm:space-y-4">
                <li className="flex items-start gap-3 sm:gap-4">
                  <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5" style={{ backgroundColor: COLORS.HEADING, color: COLORS.BACKGROUND }}>
                    ✓
                  </span>
                  <span className={`text-sm sm:text-base leading-relaxed flex-1`} style={{ color: COLORS.HEADING }}>
                    <strong>Personalized Treatment:</strong> Tailored approach based on your genetics, lifestyle, and health history
                  </span>
                </li>
                <li className="flex items-start gap-3 sm:gap-4">
                  <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5" style={{ backgroundColor: COLORS.HEADING, color: COLORS.BACKGROUND }}>
                    ✓
                  </span>
                  <span className={`text-sm sm:text-base leading-relaxed flex-1`} style={{ color: COLORS.HEADING }}>
                    <strong>Root Cause Analysis:</strong> Address underlying causes rather than just managing symptoms
                  </span>
                </li>
                <li className="flex items-start gap-3 sm:gap-4">
                  <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5" style={{ backgroundColor: COLORS.HEADING, color: COLORS.BACKGROUND }}>
                    ✓
                  </span>
                  <span className={`text-sm sm:text-base leading-relaxed flex-1`} style={{ color: COLORS.HEADING }}>
                    <strong>Evidence-Based Care:</strong> Combining proven conventional medicine with validated complementary therapies
                  </span>
                </li>
              </ul>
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
                src="https://res.cloudinary.com/dpolvhlym/image/upload/v1755871469/img54_peyayf.jpg"
                alt="Integrative medicine"
                className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] h-[300px] sm:h-[350px] md:h-[400px] object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-10 sm:py-14 bg-[#fffefe] border-t" style={{ borderColor: `${COLORS.PARAGRAPH}20` }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.h2
            className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-center`}
            style={{ color: COLORS.HEADING }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Comprehensive Medical Services
          </motion.h2>
          <motion.p
            className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold text-center mb-8 sm:mb-12 max-w-3xl mx-auto`}
            style={{ color: COLORS.PARAGRAPH }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            From preventive care to specialized treatments, we offer a full spectrum of integrative medical services.
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                className="bg-white border rounded-2xl p-4 sm:p-6"
                style={{ borderColor: `${COLORS.PARAGRAPH}20` }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ delay: index * 0.1 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
                  <div className="flex-1">
                    <h3 className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-2 sm:mb-3`} style={{ color: COLORS.HEADING }}>
                      {service.id}. {service.title}
                    </h3>
                    <p className={`text-sm sm:text-base mb-3 sm:mb-4`} style={{ color: COLORS.PARAGRAPH }}>
                      {service.description}
                    </p>
                    <ul className="list-none space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className={`text-sm sm:text-base`} style={{ color: COLORS.HEADING }}>
                          • {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex justify-center lg:justify-end">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full max-w-[150px] sm:max-w-[180px] h-[150px] sm:h-[180px] object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Preventive Wellness */}
      <section className="py-10 sm:py-14 bg-white border-t" style={{ borderColor: `${COLORS.PARAGRAPH}20` }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
            <motion.div
              className="flex justify-center lg:order-1"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
            >
              <img
                src="https://res.cloudinary.com/dpolvhlym/image/upload/v1755871883/Screenshot_2025-08-22_at_7.40.57_PM_gto9h0.png"
                alt="Preventive wellness"
                className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] h-[300px] sm:h-[350px] md:h-[400px] object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              className="lg:order-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.1 }}
            >
              <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`} style={{ color: COLORS.HEADING }}>
                Preventive Wellness
              </h2>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-6 sm:mb-8`} style={{ color: COLORS.PARAGRAPH }}>
                Our preventive approach focuses on optimizing your health before problems arise, using cutting-edge diagnostics and personalized interventions.
              </p>
              <ul className="list-none space-y-3 sm:space-y-4">
                <li className="flex items-start gap-3 sm:gap-4">
                  <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5" style={{ backgroundColor: COLORS.HEADING, color: COLORS.BACKGROUND }}>
                    ✓
                  </span>
                  <span className={`text-sm sm:text-base leading-relaxed flex-1`} style={{ color: COLORS.HEADING }}>
                    <strong>Comprehensive Health Assessments:</strong> In-depth evaluation of all body systems
                  </span>
                </li>
                <li className="flex items-start gap-3 sm:gap-4">
                  <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5" style={{ backgroundColor: COLORS.HEADING, color: COLORS.BACKGROUND }}>
                    ✓
                  </span>
                  <span className={`text-sm sm:text-base leading-relaxed flex-1`} style={{ color: COLORS.HEADING }}>
                    <strong>Early Disease Detection:</strong> Advanced screening and biomarker analysis
                  </span>
                </li>
                <li className="flex items-start gap-3 sm:gap-4">
                  <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5" style={{ backgroundColor: COLORS.HEADING, color: COLORS.BACKGROUND }}>
                    ✓
                  </span>
                  <span className={`text-sm sm:text-base leading-relaxed flex-1`} style={{ color: COLORS.HEADING }}>
                    <strong>Lifestyle Optimization:</strong> Evidence-based recommendations for optimal health
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section 
        className="py-10 sm:py-14 text-center text-white"
        style={{
          background: `linear-gradient(90deg, ${COLORS.HEADING}, #3ecf8e)`
        }}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.h2
            className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6`}
            style={{ color: COLORS.BACKGROUND }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Start Your Journey to Optimal Health
          </motion.h2>
          <motion.p
            className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg mb-6 sm:mb-8 max-w-[720px] mx-auto`}
            style={{ color: '#eafff6' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            Experience the difference of personalized, integrative medicine that treats you as a whole person, not just a collection of symptoms.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.2 }}
          >
            <a
              href="https://dev-app.vitals7.com/sign-in?redirectUrl=/"
              className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
              style={{
                backgroundColor: COLORS.SECONDARY,
                color: COLORS.HEADING
              }}
            >
              Schedule Consultation
            </a>
            <a
              href="https://vitals7.com/about-us/"
              className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base border"
              style={{
                backgroundColor: 'transparent',
                color: COLORS.BACKGROUND,
                borderColor: 'rgba(255, 255, 255, 0.5)'
              }}
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default IntegrativeMedicine
