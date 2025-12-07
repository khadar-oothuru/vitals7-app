import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const About = () => {
  const features = [
    {
      id: 1,
      title: 'Time to be heard',
      description: 'Longer visits so your story guides your care.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9" style={{ stroke: COLORS.HEADING }}>
          <circle cx="9" cy="7" r="3"></circle>
          <path d="M2 21c.5-3.5 3.5-6 7-6s6.5 2.5 7 6"></path>
          <path d="M15 3h6v6"></path>
          <path d="M21 3l-7 7"></path>
        </svg>
      )
    },
    {
      id: 2,
      title: 'Evidence + Ayurveda',
      description: 'Practical, safe protocols grounded in science and tradition.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9" style={{ stroke: COLORS.HEADING }}>
          <path d="M12 22v-6"></path>
          <path d="M6 12a6 6 0 0 1 12 0c0 3-2.5 5-6 5s-6-2-6-5z"></path>
          <path d="M12 8c0-3 2-5 4-5"></path>
          <path d="M12 8c0-3-2-5-4-5"></path>
        </svg>
      )
    },
    {
      id: 3,
      title: 'Clear next steps',
      description: 'No jargon, just a plan you can stick to.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9" style={{ stroke: COLORS.HEADING }}>
          <rect x="3" y="3" width="18" height="18" rx="2"></rect>
          <path d="M7 8l2 2 4-4"></path>
          <path d="M7 14h10"></path>
          <path d="M7 18h6"></path>
        </svg>
      )
    },
    {
      id: 4,
      title: 'Coordinated team',
      description: 'Clinicians and coaches who speak to each other (and to you).',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9" style={{ stroke: COLORS.HEADING }}>
          <circle cx="8" cy="8" r="3"></circle>
          <circle cx="16" cy="8" r="3"></circle>
          <path d="M2 20c0-3.3 2.7-6 6-6"></path>
          <path d="M22 20c0-3.3-2.7-6-6-6"></path>
          <path d="M12 20c0-2.7-2.2-5-5-5"></path>
          <path d="M12 20c0-2.7 2.2-5 5-5"></path>
        </svg>
      )
    },
    {
      id: 5,
      title: 'Results you can feel',
      description: 'Better sleep, calmer digestion, steadier energy, and a clearer mind.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9" style={{ stroke: COLORS.HEADING }}>
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 5 1 0-7.8 7.8l1 1L12 22l7.8-8.6 1-1a5.5 5.5 0 0 0 0-7.8z"></path>
        </svg>
      )
    }
  ]

  return (
    <div className="w-full overflow-hidden">
      <HeroSection {...heroData.about} />

      {/* Intro Section */}
      <section className="py-10 md:py-16 lg:py-20 bg-white" aria-label="Intro">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <motion.p
            className={`max-w-[860px] mx-auto text-center ${TYPOGRAPHY.PARAGRAPH} md:text-lg lg:text-[1.125rem] leading-relaxed`}
            style={{ color: COLORS.PARAGRAPH }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Vitals7 is a modern, whole-person care platform that blends Ayurveda and evidence-based medicine to help you sleep better, balance hormones, soothe your gut, and support mental wellbeing without the runaround.
          </motion.p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-10 md:py-16 lg:py-24 bg-white" aria-label="Our Story">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <motion.h2
            className={`text-center ${TYPOGRAPHY.H2} md:text-3xl lg:text-[2.2rem] mb-6 font-bold`}
            style={{ color: COLORS.HEADING }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Our Story
          </motion.h2>
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-5 md:gap-8 lg:gap-10 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.15 }}
            >
              <p className={`${TYPOGRAPHY.PARAGRAPH} mb-4 leading-relaxed`} style={{ color: COLORS.PARAGRAPH }}>
                We built Vitals7 to close the gap between conventional medicine and everyday wellbeing. Too many people feel unwell but don't find clear answers or get fragmented care that misses the bigger picture.
              </p>
              <p className={`${TYPOGRAPHY.PARAGRAPH} leading-relaxed`} style={{ color: COLORS.PARAGRAPH }}>
                By bringing together modern science, Ayurvedic wisdom, and continuous support, we make it simple to understand your health, act on it, and sustain real change.
              </p>
            </motion.div>
            <motion.figure
              className="w-full"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.2 }}
            >
              <img
                src="https://res.cloudinary.com/dgtqgwtot/image/upload/v1757575608/img34_kgi5p2.jpg"
                alt="Our Story image"
                className="w-full h-auto rounded-xl object-cover"
              />
            </motion.figure>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-10 md:py-16 lg:py-24 bg-white" aria-label="What makes Vitals7 different">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <motion.h2
            className={`text-center ${TYPOGRAPHY.H2} md:text-3xl lg:text-[2.2rem] mb-12 font-bold`}
            style={{ color: COLORS.HEADING }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            What makes Vitals7 different
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-start">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                className="text-center p-2.5 hover:-translate-y-1.5 transition-all duration-300"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ delay: index * 0.05 + 0.05 }}
              >
                <div className="w-16 h-16 mx-auto mb-2.5 rounded-xl bg-[#f6fbfb] flex items-center justify-center hover:scale-105 hover:bg-[#eef7f7] transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className={`${TYPOGRAPHY.PARAGRAPH} font-bold mb-1`} style={{ color: COLORS.HEADING }}>
                  {feature.title}
                </h3>
                <p className={`text-sm`} style={{ color: COLORS.PARAGRAPH }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default About
