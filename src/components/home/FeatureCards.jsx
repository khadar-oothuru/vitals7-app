import { motion } from 'framer-motion'
import { fadeUpVariants } from '../../utils/animations'
import { features } from '../../constants/homeData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const FeatureCards = () => {
  return (
    <>
      <motion.div 
        className="pt-16 pb-3 text-center max-w-[1180px] mx-auto px-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUpVariants}
      >
        <h2 className={`${TYPOGRAPHY.H2} font-bold`} style={{ color: COLORS.HEADING }}>Where technology heals, and Ayurveda balances.</h2>
      </motion.div>

      <section className="py-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1180px] mx-auto px-5">
          {features.map((feature, index) => (
            <motion.article 
              key={index}
              className="text-center p-5 rounded-2xl bg-white hover:-translate-y-1 hover:shadow-lg transition-all duration-250"
              style={{ 
                border: `1px solid ${COLORS.PARAGRAPH}40`,
                backgroundColor: COLORS.BACKGROUND
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: index * 0.1 + 0.05 }}
            >
              <h3 className={`mb-2 ${TYPOGRAPHY.PARAGRAPH}`} style={{ color: COLORS.HEADING }}>{feature.title}</h3>
              <p className={TYPOGRAPHY.PARAGRAPH} style={{ color: COLORS.PARAGRAPH }}>{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  )
}

export default FeatureCards

