import { motion } from 'framer-motion'
import { fadeUpVariants } from '../../utils/animations'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const CTABand = () => {
  return (
    <section 
      className="relative text-center py-10 sm:py-14 px-4 sm:px-5"
      style={{
        background: `linear-gradient(90deg, ${COLORS.HEADING}, #3ecf8e)`
      }}
    >
      <div className="max-w-[1180px] mx-auto">
        <motion.h2
          className={`${TYPOGRAPHY.H2} text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4`}
          style={{ color: COLORS.BACKGROUND }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
        >
          Use coupon code <span className="underline">WELCOME100</span> and make your free consultation today
        </motion.h2>
        <motion.a 
          className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
          style={{ 
            backgroundColor: '#ffd977',
            color: '#0f3b3a'
          }}
          href="https://dev-app.vitals7.com/sign-in" 
          aria-label="Start your free consultation"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          transition={{ delay: 0.1 }}
        >
          Start your free consultation
        </motion.a>
      </div>
    </section>
  )
}

export default CTABand

