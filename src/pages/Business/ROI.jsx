import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const ROI = () => {
  const benefits = [
    {
      id: 1,
      title: 'Fewer Sick Days',
      description: 'Healthy employees miss less work. Employees access care early, reducing time off for preventable issues.',
      savings: '$337',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759829689/Screenshot_2025-10-07_at_3.03.33_PM_ukm3fj.png'
    },
    {
      id: 2,
      title: 'Smarter Chronic Care',
      description: 'Ongoing support for long-term conditions. Personalized care plans reduce hospital visits for diabetes, hypertension, and more.',
      savings: '$905',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759829690/Screenshot_2025-10-07_at_3.03.40_PM_ahm0fv.png'
    },
    {
      id: 3,
      title: 'Better Mental Health',
      description: 'Less stress. More resilience. Access to Yoga, meditation, and mental health support leads to fewer burnout-related resignations.',
      savings: '$1,000',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759829690/Screenshot_2025-10-07_at_3.03.43_PM_d4gvoa.png'
    },
    {
      id: 4,
      title: 'Early Detection Pays Off',
      description: 'Catch problems before they escalate. Preventive care and predictive analytics help avoid costly treatments.',
      savings: '$750',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759829690/Screenshot_2025-10-07_at_3.03.48_PM_bkuyvp.png'
    },
    {
      id: 5,
      title: 'Fewer ER Visits',
      description: 'Get care when it\'s needed—without the ER bill. Telehealth reduces unnecessary trips to the emergency room.',
      savings: '$1,389',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759829690/Screenshot_2025-10-07_at_3.03.51_PM_eyz4kd.png'
    },
    {
      id: 6,
      title: 'Lower Prescription Costs',
      description: 'Less dependence on expensive medications. Ayurvedic care and personalized lifestyle plans help reduce drug reliance.',
      savings: '$120',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759829690/Screenshot_2025-10-07_at_3.03.55_PM_jb1f3j.png'
    },
    {
      id: 7,
      title: 'More Productivity',
      description: 'Healthy teams perform better. Fewer health-related distractions means sharper focus and better output.',
      savings: '$253',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759829690/Screenshot_2025-10-07_at_3.04.01_PM_efdfne.png'
    },
    {
      id: 8,
      title: 'Fewer Workplace Injuries',
      description: 'Prevention starts with well-being. Stress and injury prevention programs reduce workers\' comp claims.',
      savings: '$100',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759829691/Screenshot_2025-10-07_at_3.04.05_PM_e1rsof.png'
    },
    {
      id: 9,
      title: 'Lower Insurance Premiums',
      description: 'Healthy teams drive down group rates. Improved population health leads to reduced premiums over time.',
      savings: '$300',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1759829690/Screenshot_2025-10-07_at_3.04.09_PM_uofv1s.png'
    },
    {
      id: 10,
      title: 'Stronger Retention',
      description: 'Keep your top talent happy and healthy. Wellness benefits boost satisfaction and reduce costly turnover.',
      savings: '$1,500',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1760108617/Screenshot_2025-10-10_at_8.33.21_PM_mk8mc1.png'
    }
  ]

  const costBenefitData = [
    { benefit: 'Reduced Absenteeism', savings: '$337' },
    { benefit: 'Chronic Care Savings', savings: '$905' },
    { benefit: 'Mental Health & Burnout Reduction', savings: '$1,000' },
    { benefit: 'Preventive Care', savings: '$750' },
    { benefit: 'Fewer ER Visits', savings: '$1,389' },
    { benefit: 'Lower Prescription Costs', savings: '$120' },
    { benefit: 'Increased Productivity', savings: '$253' },
    { benefit: 'Workers\' Comp Reduction', savings: '$100' },
    { benefit: 'Lower Insurance Premiums', savings: '$300' },
    { benefit: 'Higher Retention', savings: '$1,500' },
    { benefit: 'Total Annual Savings', savings: '$6,654', isTotal: true }
  ]

  return (
    <>
      <HeroSection {...heroData.roi} />

      {/* Intro Section */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.p
            className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg max-w-[900px] mx-auto text-center`}
            style={{ color: COLORS.PARAGRAPH }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            With Vitals7, investing in wellness pays off. For just <strong style={{ color: COLORS.HEADING }}>$300 per employee per year</strong>, you get up to 12 telehealth visits, plus access to Ayurveda, Yoga, and real-time health tools. The result? Healthier teams, lower costs, and impressive ROI for both employers and insurers.
          </motion.p>
        </div>
      </section>

      {/* 10 Ways Section */}
      <section className="py-10 sm:py-14 bg-[#fffefe]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.h2
            className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-center`}
            style={{ color: COLORS.HEADING }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            10 Ways Vitals7 Delivers Big Returns
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {benefits.map((benefit, index) => (
              <motion.article
                key={benefit.id}
                className="bg-white border rounded-2xl p-4 sm:p-5 text-center"
                style={{ borderColor: `${COLORS.PARAGRAPH}20` }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ delay: index * 0.05 }}
              >
                <div
                  className="w-[80px] sm:w-[92px] h-[60px] sm:h-[68px] rounded-xl mx-auto mb-3 sm:mb-4"
                  style={{
                    backgroundImage: `url('${benefit.image}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                />
                <h3 className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-2 sm:mb-3`} style={{ color: COLORS.HEADING }}>
                  {benefit.title}
                </h3>
                <p className={`text-sm sm:text-base mb-3 sm:mb-4`} style={{ color: COLORS.PARAGRAPH }}>
                  {benefit.description}
                </p>
                <span className={`block text-sm sm:text-base font-bold`} style={{ color: COLORS.HEADING }}>
                  Savings/employee/year: {benefit.savings}
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Cost-Benefit Snapshot */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.h2
            className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-center`}
            style={{ color: COLORS.HEADING }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Cost-Benefit Snapshot
          </motion.h2>

          <motion.div
            className="bg-white border rounded-2xl overflow-hidden"
            style={{ borderColor: `${COLORS.PARAGRAPH}20` }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <table className="w-full border-separate border-spacing-0" role="table">
              <thead>
                <tr>
                  <th
                    className="text-left px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base font-bold"
                    style={{
                      backgroundColor: COLORS.HEADING,
                      color: COLORS.BACKGROUND
                    }}
                    scope="col"
                  >
                    Benefit
                  </th>
                  <th
                    className="text-left px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base font-bold"
                    style={{
                      backgroundColor: COLORS.HEADING,
                      color: COLORS.BACKGROUND
                    }}
                    scope="col"
                  >
                    Estimated Savings per Employee/Year
                  </th>
                </tr>
              </thead>
              <tbody>
                {costBenefitData.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-[#fbfefe]' : 'bg-white'}>
                    <td className={`px-3 sm:px-4 py-3 sm:py-4 border-t text-sm sm:text-base ${row.isTotal ? 'font-bold' : ''}`} style={{ borderColor: `${COLORS.PARAGRAPH}20`, color: COLORS.HEADING }}>
                      {row.benefit}
                    </td>
                    <td className={`px-3 sm:px-4 py-3 sm:py-4 border-t text-sm sm:text-base ${row.isTotal ? 'font-bold' : ''}`} style={{ borderColor: `${COLORS.PARAGRAPH}20`, color: COLORS.HEADING }}>
                      {row.savings}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ROI Band Section */}
      <section
        className="py-10 sm:py-14 text-center text-white"
        style={{
          background: `linear-gradient(90deg, ${COLORS.HEADING}, #3ecf8e)`
        }}
        aria-label="Your ROI"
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
            Your ROI, Made Simple
          </motion.h2>
          <motion.p
            className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg max-w-[820px] mx-auto mb-6 sm:mb-8`}
            style={{ color: '#eafff5' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            ● Annual cost per employee: <strong>$300</strong> &nbsp; ● Total annual savings per employee: <strong>$6,654</strong> &nbsp; ● Net ROI per employee: <strong>$6,354/year</strong>
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center max-w-[900px] mx-auto">
            <motion.img
              src="https://res.cloudinary.com/dpolvhlym/image/upload/v1759829542/img49_wpmqif.jpg"
              alt="Wellness illustration"
              className="w-full max-w-[200px] sm:max-w-[250px] md:max-w-[300px] block mx-auto md:mx-0"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.2 }}
              loading="lazy"
            />
            <motion.div
              className="flex justify-center md:justify-start"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.3 }}
            >
              <a
                href="https://vitals7.com/roi-3/"
                className="inline-block px-5 sm:px-6 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base"
                style={{
                  backgroundColor: '#ffd977',
                  color: '#0f3b3a'
                }}
                aria-label="Talk About Your Company's ROI"
              >
                Let's Talk About Your Company's ROI
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ROI
