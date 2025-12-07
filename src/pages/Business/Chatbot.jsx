import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const Chatbot = () => {
  const sections = [
    {
      id: 1,
      title: 'AI Health Assistants',
      description: 'Personalized AI health assistants that keep patients engaged and informed.',
      image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/c_pad,w_900,h_900/v1755531850/Vitals/Chatbot/2_rwb7iu.png',
      imageAlt: 'Health assistant app screenshot',
      imagePosition: 'right',
      features: [
        { text: 'Personalized wellness coaching' },
        { text: 'Smart medication reminders' },
        { text: 'Mental health & mood tracking' },
        { text: 'Real-time symptom detection' },
        { text: 'Integrated with Apple Watch, Omron & more' }
      ]
    },
    {
      id: 2,
      title: 'AI Chatbots',
      description: 'Intelligent chatbots that handle patient inquiries and streamline care workflows.',
      image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/c_pad,w_900,h_900/v1755532765/Vitals/Chatbot/3_oc1ojr.png',
      imageAlt: 'Chatbot app screenshot',
      imagePosition: 'left',
      features: [
        { text: 'Appointment scheduling & reminders' },
        { text: '24/7 symptom triage' },
        { text: 'Real-time alerts via RPM' },
        { text: 'Text, voice, and mobile compatibility' },
        { text: 'EHR + telehealth system integration' }
      ]
    },
    {
      id: 3,
      title: 'Ideal For',
      description: 'Perfect for organizations looking to enhance patient engagement and reduce workload.',
      image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/c_pad,w_900,h_900/v1755532944/Vitals/Chatbot/4_f403q0.png',
      imageAlt: 'Care coordination app screenshot',
      imagePosition: 'right',
      features: [
        { text: 'Virtual Care Teams' },
        { text: 'Health Plans & Insurers' },
        { text: 'Senior & Home Health Providers' },
        { text: 'Health Tech & Wellness Platforms' }
      ]
    },
    {
      id: 4,
      title: 'Let\'s Connect',
      description: 'Interested in adding smarter AI conversations to your care model? Let\'s create a virtual engagement experience that scales with you.',
      image: 'https://res.cloudinary.com/dx7uxfrne/image/upload/v1755522518/Vitals/Chatbot/5_ael3x3.png',
      imageAlt: 'AI illustration',
      imagePosition: 'left',
      features: []
    }
  ]

  return (
    <>
      <HeroSection {...heroData.chatbot} />

      {/* Intro Section */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.div
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4`} style={{ color: COLORS.HEADING }}>
              Make Every Patient Conversation Count
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-base sm:text-lg max-w-[760px] mx-auto`} style={{ color: COLORS.PARAGRAPH }}>
              Vitals7's AI-powered health assistants and chatbots help make healthcare more accessible, responsive, and human—keeping patients engaged while reducing your team's workload.
            </p>
          </motion.div>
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
                <figure className="w-full max-w-[300px] sm:max-w-[350px] my-4">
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
                <p className={`text-sm sm:text-base leading-relaxed mb-4 sm:mb-6`} style={{ color: COLORS.PARAGRAPH }}>
                  {section.description}
                </p>

                {/* Features List */}
                {section.features.length > 0 && (
                  <ul className="space-y-3 sm:space-y-4 md:space-y-5">
                    {section.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 sm:gap-4 group">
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
    </>
  )
}

export default Chatbot
