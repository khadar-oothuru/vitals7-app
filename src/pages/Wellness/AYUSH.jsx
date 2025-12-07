import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const AYUSH = () => {
  return (
    <>
      <HeroSection {...heroData.ayush} />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
        {/* Whole-self healing lede */}
        <section className="py-10 sm:py-14 bg-white text-center">
          <motion.div
            className="max-w-[780px] mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`} style={{ color: COLORS.HEADING }}>
              Whole-self healing with ancient roots
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg`} style={{ color: COLORS.PARAGRAPH }}>
              Vitals7 combines Ayurveda, Yoga, Unani, Siddha, and Homeopathy (AYUSH) to treat root causes—not just symptoms. Whether you're dealing with chronic illness, stress, or seeking better alignment, we provide personalized, ancient science-backed care for your body, mind, and spirit.
            </p>
          </motion.div>
        </section>

        {/* What Is AYUSH? */}
        <section className="py-10 sm:py-14 bg-[#fffefe]">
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
                  src="https://res.cloudinary.com/dgtqgwtot/image/upload/v1755591779/img13_l2xjr5.jpg"
                  alt="Lotus illustration"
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
                <h3 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`} style={{ color: COLORS.HEADING }}>
                  What Is AYUSH?
                </h3>
                <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg mb-4 sm:mb-6`} style={{ color: COLORS.PARAGRAPH }}>
                  India's traditional systems, made modern. AYUSH stands for Ayurveda, Yoga, Unani, Siddha, and Homeopathy. We begin with a detailed assessment of your lifestyle and constitution (Prakriti), then tailor care using herbal remedies, yoga, detox, and more—natural, sustainable, and empowering.
                </p>
                <a
                  href="#"
                  className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
                  style={{
                    backgroundColor: COLORS.SECONDARY,
                    color: COLORS.HEADING
                  }}
                >
                  Learn how AYUSH works
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* AYU Services */}
        <section className="py-10 sm:py-14 bg-white">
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
                  src="https://res.cloudinary.com/dgtqgwtot/image/upload/v1756361320/ayu_ss_ctjnox.png"
                  alt="AYU Services illustration"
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
                <h3 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`} style={{ color: COLORS.HEADING }}>
                  AYU Services
                </h3>
                <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg mb-4 sm:mb-6`} style={{ color: COLORS.PARAGRAPH }}>
                  Everyday care, naturally delivered. From bloating and low immunity to anxiety and period issues, our AYU Services offer holistic relief through Ayurveda, Yoga, Siddha, Unani, and Homeopathy. Delivered in-person or virtually, our support fits into your life—gentle, effective, and empowering.
                </p>
                <a
                  href="https://vitals7.com/ayu-services/"
                  className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
                  style={{
                    backgroundColor: COLORS.SECONDARY,
                    color: COLORS.HEADING
                  }}
                >
                  See what we treat
                </a>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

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
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg mb-6 sm:mb-8`} style={{ color: '#eafff5' }}>
              Personalized, natural care—designed for your lifestyle
            </p>
            <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
              <a
                href="https://dev-app.vitals7.com/sign-in?redirectUrl=/"
                className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
                style={{
                  backgroundColor: COLORS.BACKGROUND,
                  color: COLORS.HEADING
                }}
              >
                Start your wellness journey
              </a>
              <a
                href="https://vitals7.com/b2b/"
                className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base border"
                style={{
                  backgroundColor: 'transparent',
                  color: COLORS.BACKGROUND,
                  borderColor: 'rgba(255, 255, 255, 0.5)'
                }}
              >
                For employers
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default AYUSH
