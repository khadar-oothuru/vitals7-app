import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const EmployeeBenefits = () => {
  const benefits1 = [
    {
      id: 1,
      title: 'Cost Savings That Add Up',
      description: 'Catch issues early to avoid costly treatments. A healthier team means lower group insurance premiums over time.'
    },
    {
      id: 2,
      title: 'Boosted Productivity',
      description: 'Well-being fuels focus, engagement, and energy. Say goodbye to frequent sick days and burnout-induced presenteeism.'
    },
    {
      id: 3,
      title: 'Happier, More Loyal Employees',
      description: 'Wellness programs signal that employee health is a real priority. Stand out in the job market with benefits that truly matter.'
    },
    {
      id: 4,
      title: 'Smarter Decisions with Real Data',
      description: 'Spot trends and take action using anonymized health data dashboards. Prove impact with measurable health outcomes and ROI reporting.'
    }
  ]

  const benefits2 = [
    {
      id: 1,
      title: 'Holistic by Design',
      description: 'East meets West for total well-being. Our programs blend curated tech with trusted AYUSH practices like Ayurveda, Yoga, and Unani—plus modern medical care for well-rounded support.'
    },
    {
      id: 2,
      title: 'Scalable & Budget-Friendly',
      description: 'Wellness that fits your size and scale. Our flexible plans are built for teams of any size and every budget.'
    },
    {
      id: 3,
      title: 'Trusted Network of Experts',
      description: 'Real care from real professionals. Employees have access to certified AYUSH doctors, allopathic physicians, and experienced health coaches—24/7.'
    },
    {
      id: 4,
      title: 'Global & Inclusive',
      description: 'Care that speaks your team\'s language. We offer multilingual support and culturally sensitive care to support diverse workforces around the world.'
    }
  ]

  return (
    <>
      <HeroSection {...heroData.employeeBenefits} />

      {/* Section 1 */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {benefits1.map((benefit, index) => (
              <motion.article
                key={benefit.id}
                className="bg-white border rounded-2xl p-4 sm:p-5"
                style={{ borderColor: `${COLORS.PARAGRAPH}20` }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-2 sm:mb-3`} style={{ color: COLORS.HEADING }}>
                  {benefit.title}
                </h3>
                <p className={`text-sm sm:text-base leading-relaxed`} style={{ color: COLORS.PARAGRAPH }}>
                  {benefit.description}
                </p>
              </motion.article>
            ))}
          </div>
          <motion.div
            className="mt-8 sm:mt-10 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.4 }}
          >
            <a
              href="https://dev-app.vitals7.com/sign-in"
              className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
              style={{
                backgroundColor: COLORS.SECONDARY,
                color: COLORS.HEADING
              }}
            >
              Get insights that drive results
            </a>
          </motion.div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="py-10 sm:py-14 bg-[#fffefe]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.h2
            className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-center`}
            style={{ color: COLORS.HEADING }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Why Vitals7 Is the Right Partner
          </motion.h2>
          <motion.p
            className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg mb-8 sm:mb-12 text-center`}
            style={{ color: COLORS.PARAGRAPH }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            We're not just checking boxes—we're redefining what workplace wellness means.
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {benefits2.map((benefit, index) => (
              <motion.article
                key={benefit.id}
                className="bg-white border rounded-2xl p-4 sm:p-5"
                style={{ borderColor: `${COLORS.PARAGRAPH}20` }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-2 sm:mb-3`} style={{ color: COLORS.HEADING }}>
                  {benefit.title}
                </h3>
                <p className={`text-sm sm:text-base leading-relaxed`} style={{ color: COLORS.PARAGRAPH }}>
                  {benefit.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            Start building a healthier, happier workplace
          </motion.h2>
          <motion.a
            href="https://dev-app.vitals7.com/sign-in"
            className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
            style={{
              backgroundColor: COLORS.SECONDARY,
              color: COLORS.HEADING
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            Start your wellness journey
          </motion.a>
        </div>
      </section>
    </>
  )
}

export default EmployeeBenefits
