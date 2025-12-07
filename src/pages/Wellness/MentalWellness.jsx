import { motion } from 'framer-motion'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const MentalWellness = () => {
  const sections = [
    {
      id: 1,
      title: 'Whole-Body Healing for the Mind',
      description: "We don't separate the brain from the body—because you're one connected whole.",
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1756142591/Screenshot_2025-08-25_at_10.52.31_PM_wo0gtt.png',
      imageAlt: 'Whole-Body Healing illustration',
      imagePosition: 'right',
      features: [
        { text: 'Integrated Therapies — We combine modern care with AYUSH practices—Ayurveda, Yoga, Unani, Siddha, and Homeopathy.' },
        { text: 'Tailored Plans — Using AI and Prakriti analysis, we design mental wellness plans based on your unique constitution and emotional needs.' }
      ]
    },
    {
      id: 2,
      title: 'Anxiety & Stress Relief That Meets You Where You Are',
      description: "Whether you're overwhelmed, burnt out, or always on edge, we've got proven tools to help you breathe easier.",
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1756142648/Screenshot_2025-08-25_at_10.53.54_PM_srcs1b.png',
      imageAlt: 'Anxiety & Stress Relief',
      imagePosition: 'left',
      features: [
        { text: 'Guided Meditation — Calm your mind with expert-led sessions.' },
        { text: 'Yoga for Anxiety — Personalized routines that build resilience and restore inner peace.' },
        { text: 'CBT Modules — Use cognitive behavioral therapy techniques to manage anxious thinking and stay grounded.' }
      ]
    },
    {
      id: 3,
      title: 'Compassionate Support for Depression',
      description: 'Holistic support for depression using natural and evidence-based approaches.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1756143420/Screenshot_2025-08-25_at_11.06.46_PM_kcoico.png',
      imageAlt: 'Depression Support',
      imagePosition: 'right',
      features: [
        { text: 'Ayurvedic Remedies — Plant-based options like Ashwagandha and Brahmi, known for improving emotional balance.' },
        { text: 'Lifestyle Alignment — Sleep, diet, and movement recommendations tailored to your mental health.' },
        { text: 'Virtual Support Circles — Safe, online communities to share, listen, and heal together.' }
      ]
    },
    {
      id: 4,
      title: 'Holistic Recovery from Substance Use',
      description: 'When recovery is personal, lasting change is possible. We offer whole-person support to help you reconnect, rebuild, and recover.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1756143503/Screenshot_2025-08-25_at_11.07.47_PM_yd55gr.png',
      imageAlt: 'Holistic Recovery',
      imagePosition: 'left',
      features: [
        { text: 'Detox the Right Way — Natural Ayurvedic Panchakarma and gentle daily practices.' },
        { text: 'Mindfulness Tools — Yoga and meditation to calm.' }
      ]
    },
    {
      id: 5,
      title: 'Mental Wellness Without the Price Tag',
      description: 'Affordable subscriptions, no surprises. Everything you need—programs, consultations, tools—all in one place.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1756143560/Screenshot_2025-08-25_at_11.09.03_PM_hlskdp.png',
      imageAlt: 'Affordable Plan',
      imagePosition: 'right',
      features: [
        { text: '$300/year — Includes up to 12 telehealth consultations plus access to all mental wellness services.' },
        { text: 'No Hidden Costs — One plan, total peace of mind.' },
        { text: 'Preventive Value — Catch challenges early and reduce the need for ER visits or high-cost treatment.' },
        { text: 'Fewer Prescriptions — Natural healing reduces long-term reliance on medication.' }
      ]
    },
    {
      id: 6,
      title: 'Support That Helps Businesses Thrive Too',
      description: 'Healthier teams lead to better business outcomes.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1756143613/Screenshot_2025-08-25_at_11.09.59_PM_h8hlft.png',
      imageAlt: 'Business Outcomes',
      imagePosition: 'left',
      features: [
        { text: 'Reduced Absenteeism — Employees take fewer mental health days.' },
        { text: 'Higher Productivity — Wellness leads to stronger engagement and performance.' },
        { text: 'Employer Savings — Save over $1,000 per employee/year through corporate wellness integration.' }
      ]
    },
    {
      id: 7,
      title: 'Convenient, 24/7 Mental Health Access',
      description: 'You deserve support when and where you need it.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1756143738/Screenshot_2025-08-25_at_11.11.55_PM_tviggo.png',
      imageAlt: '24/7 Access',
      imagePosition: 'right',
      features: [
        { text: '24/7 Telehealth Access — Connect via video, chat, or email at your convenience.' },
        { text: 'Mobile App Tools — Track your mood, join support groups, and access programs on the go.' },
        { text: 'IoT Integration — Wearables help monitor your mental health and stress levels in real-time.' }
      ]
    },
    {
      id: 8,
      title: 'What Makes Vitals7 Mental Wellness Different?',
      description: 'Holistic care that works, affordability first, and always available.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1756143838/Screenshot_2025-08-25_at_11.13.38_PM_qmxon6.png',
      imageAlt: 'Why Vitals7',
      imagePosition: 'left',
      features: [
        { text: 'Holistic Care That Works — Modern science + ancient wisdom = real, sustainable results.' },
        { text: 'Affordability First — One flat fee covers your consultations, therapies, and tools.' },
        { text: 'Easy to Use, Always Available — With 24/7 access and a smart app, help is never out of reach.' },
        { text: 'Measured Impact — Track your results with real data and continuous feedback.' }
      ]
    }
  ]

  const costBenefitData = [
    {
      service: 'Telehealth Consultations',
      cost: '$300/year (12 sessions)',
      savings: 'Reduces costly in-person visits & ER trips'
    },
    {
      service: 'Ayurvedic + Yoga Programs',
      cost: 'Included in subscription',
      savings: 'Lowers dependency on expensive medications'
    },
    {
      service: 'Corporate Wellness Plans',
      cost: 'Custom pricing',
      savings: 'Saves employers $1,000+/employee/year'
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
            backgroundImage: `url(${heroData.mentalWellness.backgroundImage})`,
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
            {heroData.mentalWellness.title}
          </motion.h1>
          {heroData.mentalWellness.subtitle && (
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-6 drop-shadow-md font-medium"
              style={{ color: COLORS.HERO_HEADING }}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              {heroData.mentalWellness.subtitle}
            </motion.p>
          )}
          {heroData.mentalWellness.buttons.length > 0 && (
            <motion.div 
              className="flex gap-4 justify-center flex-wrap"
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {heroData.mentalWellness.buttons.map((button, index) => (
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

      {/* Intro Section */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.h3
            className="text-base sm:text-lg md:text-xl font-bold text-center max-w-[800px] mx-auto"
            style={{ color: COLORS.HEADING }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            At Vitals7.com, we believe your mental health deserves the same attention and care as your physical well-being. That's why we offer a whole-person approach—blending modern science with traditional healing—to help you feel more calm, clear, and in control.
          </motion.h3>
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
                {section.description && (
                  <p className={`text-sm sm:text-base leading-relaxed mb-4 sm:mb-6`} style={{ color: COLORS.PARAGRAPH }}>
                    {section.description}
                  </p>
                )}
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

      {/* Cost-Benefit Table */}
      <section className="py-10 sm:py-14 bg-white border-t" style={{ borderColor: `${COLORS.PARAGRAPH}20` }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.h2
            className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8`}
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
            transition={{ delay: 0.1 }}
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
                    Service
                  </th>
                  <th
                    className="text-left px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base font-bold"
                    style={{
                      backgroundColor: COLORS.HEADING,
                      color: COLORS.BACKGROUND
                    }}
                    scope="col"
                  >
                    Cost
                  </th>
                  <th
                    className="text-left px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base font-bold"
                    style={{
                      backgroundColor: COLORS.HEADING,
                      color: COLORS.BACKGROUND
                    }}
                    scope="col"
                  >
                    Savings
                  </th>
                </tr>
              </thead>
              <tbody>
                {costBenefitData.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-[#fbfefe]' : 'bg-white'}>
                    <td className={`px-3 sm:px-4 py-3 sm:py-4 border-t text-sm sm:text-base`} style={{ borderColor: `${COLORS.PARAGRAPH}20`, color: COLORS.HEADING }}>
                      {row.service}
                    </td>
                    <td className={`px-3 sm:px-4 py-3 sm:py-4 border-t text-sm sm:text-base`} style={{ borderColor: `${COLORS.PARAGRAPH}20`, color: COLORS.HEADING }}>
                      {row.cost}
                    </td>
                    <td className={`px-3 sm:px-4 py-3 sm:py-4 border-t text-sm sm:text-base`} style={{ borderColor: `${COLORS.PARAGRAPH}20`, color: COLORS.HEADING }}>
                      {row.savings}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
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
            Ready to Prioritize Mental Well-being?
          </motion.h2>
          <motion.a
            href="https://dev-app.vitals7.com/sign-in?redirectUrl=/"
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
            Talk to an Expert Today
          </motion.a>
        </div>
      </section>
    </>
  )
}

export default MentalWellness
