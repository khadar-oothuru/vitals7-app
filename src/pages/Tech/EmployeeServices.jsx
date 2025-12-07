import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const EmployeeServices = () => {
  const tileSections = [
    {
      id: 1,
      title: 'Mental Health & Stress Relief',
      subtitle: 'A healthier mind means a healthier team.',
      tiles: [
        {
          title: 'Relax & Recenter',
          description: 'Expert-led yoga and meditation sessions bring calm and clarity to the workday.',
          image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/c_pad,w_1080,h_1350/v1755538670/Vitals/Emp%20Service/Screenshot_2025-08-18_230438_nvcvpb.png',
          imageAlt: 'Relax & Recenter'
        },
        {
          title: 'Built-In Support',
          description: 'On-demand CBT tools and guided stress programs make well-being part of the daily routine.',
          image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/v1755516414/Vitals/Emp%20Service/5_qzzajg.png',
          imageAlt: 'Built-In Support'
        }
      ]
    },
    {
      id: 2,
      title: 'Chronic Condition Care',
      subtitle: 'Stay ahead of health challenges.',
      tiles: [
        {
          title: 'Remote Monitoring',
          description: 'Employees with diabetes or hypertension track vitals in real time and follow personalized plans.',
          image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/v1755516414/Vitals/Emp%20Service/6_jp1zv0.png',
          imageAlt: 'Remote Monitoring'
        },
        {
          title: 'Prevention First',
          description: 'Early detection and continuous support help avoid complications—and cut costs.',
          image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/c_pad,w_1080,h_1350/v1755538670/Vitals/Emp%20Service/Screenshot_2025-08-18_230452_fsivyb.png',
          imageAlt: 'Prevention First'
        }
      ]
    },
    {
      id: 3,
      title: 'Personalized Wellness Programs',
      subtitle: 'Wellness that feels personal—and fun.',
      tiles: [
        {
          title: 'Made to Fit',
          description: 'Create custom programs from step challenges and nutrition plans to mindfulness support.',
          image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/v1755516415/Vitals/Emp%20Service/8_p4fcqn.png',
          imageAlt: 'Made to Fit'
        },
        {
          title: 'Gamified Motivation',
          description: 'Leaderboards, rewards, and badges keep participation exciting and engagement high.',
          image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/c_pad,w_1080,h_1350/v1755538670/Vitals/Emp%20Service/Screenshot_2025-08-18_230505_arftup.png',
          imageAlt: 'Gamified Motivation'
        }
      ]
    },
    {
      id: 4,
      title: 'Flexible Corporate Packages',
      subtitle: 'Wellness for 10 or 10,000—it\'s all covered.',
      tiles: [
        {
          title: 'Budget-Friendly Plans',
          description: 'Choose scalable packages that fit your workforce size and financial goals.',
          image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/c_pad,w_1080,h_1350/v1755538671/Vitals/Emp%20Service/Screenshot_2025-08-18_230518_isijql.png',
          imageAlt: 'Budget-Friendly Plans'
        },
        {
          title: 'Built to Grow',
          description: 'Whether you\'re a startup or an enterprise, our platform adapts as you scale.',
          image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/v1755516419/Vitals/Emp%20Service/11_pikxjf.png',
          imageAlt: 'Built to Grow'
        }
      ]
    }
  ]

  return (
    <>
      <HeroSection {...heroData.employeeServices} />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
        {/* Real-Time Health Monitoring */}
        <section className="py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
            >
              <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`} style={{ color: COLORS.HEADING }}>
                Real-Time Health Monitoring
              </h2>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-4`} style={{ color: COLORS.PARAGRAPH }}>
                Track what matters. Spot trends early.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-4">
                <div>
                  <h4 className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-2`} style={{ color: COLORS.HEADING }}>
                    Device Friendly
                  </h4>
                  <p className={`text-sm sm:text-base`} style={{ color: COLORS.PARAGRAPH }}>
                    Employees can sync smartwatches and trackers (Fitbit, Apple Watch) to monitor heart rate, BP, and activity.
                  </p>
                </div>
                <div>
                  <h4 className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-2`} style={{ color: COLORS.HEADING }}>
                    Insightful Dashboards
                  </h4>
                  <p className={`text-sm sm:text-base`} style={{ color: COLORS.PARAGRAPH }}>
                    Employers see aggregated, anonymized trends to spot risks and plan proactively.
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.figure
              className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] mx-auto lg:mx-0"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.1 }}
            >
              <img
                src="https://res.cloudinary.com/dx7uxfrne/image/upload/c_crop,w_900,h_1200/v1755516415/Vitals/Emp%20Service/2_ob0nvx.png"
                alt="Real-time monitoring illustration"
                className="w-full h-[300px] sm:h-[350px] md:h-[400px] object-cover"
                loading="lazy"
              />
            </motion.figure>
          </div>
        </section>

        {/* Telehealth That's Always On */}
        <section className="py-10 sm:py-14 border-t" style={{ borderColor: `${COLORS.PARAGRAPH}20` }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
            <motion.figure
              className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] mx-auto lg:mx-0 lg:order-1"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
            >
              <img
                src="https://res.cloudinary.com/dx7uxfrne/image/upload/c_limit,w_1200,h_900,q_auto,f_auto/v1755516415/Vitals/Emp%20Service/3_ur1xbs.png"
                alt="Telehealth consult"
                className="w-full h-[300px] sm:h-[350px] md:h-[400px] object-cover"
                loading="lazy"
              />
            </motion.figure>
            <motion.div
              className="lg:order-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.1 }}
            >
              <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`} style={{ color: COLORS.HEADING }}>
                Telehealth That's Always On
              </h2>
              <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-4`} style={{ color: COLORS.PARAGRAPH }}>
                Expert care, anytime, anywhere.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-4">
                <div>
                  <h4 className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-2`} style={{ color: COLORS.HEADING }}>
                    24/7 Support
                  </h4>
                  <p className={`text-sm sm:text-base`} style={{ color: COLORS.PARAGRAPH }}>
                    Chat, video, or email with certified AYUSH practitioners, allopathic doctors, and health coaches.
                  </p>
                </div>
                <div>
                  <h4 className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-2`} style={{ color: COLORS.HEADING }}>
                    Whole-Person Approach
                  </h4>
                  <p className={`text-sm sm:text-base`} style={{ color: COLORS.PARAGRAPH }}>
                    Modern medicine blended with Ayurveda, Yoga, and Unani for truly holistic care.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Tile Sections */}
        {tileSections.map((section, sectionIndex) => (
          <section
            key={section.id}
            className={`py-10 sm:py-14 border-t ${sectionIndex % 2 === 0 ? 'bg-white' : 'bg-[#fffefe]'}`}
            style={{ borderColor: `${COLORS.PARAGRAPH}20` }}
            id={section.id === 1 ? 'mental' : section.id === 2 ? 'chronic' : section.id === 3 ? 'programs' : 'packages'}
          >
            <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
              <motion.div
                className="text-center mb-6 sm:mb-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
              >
                <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3`} style={{ color: COLORS.HEADING }}>
                  {section.title}
                </h2>
                <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold`} style={{ color: COLORS.PARAGRAPH }}>
                  {section.subtitle}
                </p>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {section.tiles.map((tile, tileIndex) => (
                  <motion.div
                    key={tileIndex}
                    className="text-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUpVariants}
                    transition={{ delay: (sectionIndex * 0.1) + (tileIndex * 0.1) + 0.1 }}
                  >
                    <figure className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] mx-auto mb-3 sm:mb-4">
                      <img
                        src={tile.image}
                        alt={tile.imageAlt}
                        className="w-full h-[300px] sm:h-[350px] md:h-[400px] object-cover"
                        loading="lazy"
                      />
                    </figure>
                    <h3 className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg font-bold mb-2`} style={{ color: COLORS.HEADING }}>
                      {tile.title}
                    </h3>
                    <p className={`text-sm sm:text-base max-w-[520px] mx-auto`} style={{ color: COLORS.PARAGRAPH }}>
                      {tile.description}
                    </p>
                  </motion.div>
                ))}
              </div>
              {section.id === 4 && (
                <motion.div
                  className="flex justify-center mt-8 sm:mt-10"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ delay: 0.3 }}
                >
                  <a
                    href="https://dev-app.vitals7.com/sign-in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base"
                    style={{
                      backgroundColor: COLORS.HEADING,
                      color: COLORS.BACKGROUND
                    }}
                  >
                    Book now
                  </a>
                </motion.div>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

export default EmployeeServices
