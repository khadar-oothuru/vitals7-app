import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const ADVFeatures = () => {
  const sections = [
    {
      id: 1,
      title: 'Stay Ahead of Your Health with Smart Devices',
      description: 'We connect with Apple Watch, Fitbit and more to track vitals in real time.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755584974/img48_zf4fzn.jpg',
      imageAlt: 'Devices and vitals',
      imagePosition: 'right',
      features: [
        {
          text: 'Early alerts before symptoms even show up'
        },
        {
          text: 'Health tips tailored just for you'
        },
        {
          text: 'Cut down on costly surprises like ER visits'
        }
      ]
    },
    {
      id: 2,
      title: 'Personalized Care Powered by AI',
      description: 'Our system analyzes your data to spot patterns, predict risks, and shape unique care plans.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755584975/img51_muhf8g.jpg',
      imageAlt: 'AI insights',
      imagePosition: 'left',
      features: [
        {
          text: 'Deep insights into what\'s really going on'
        },
        {
          text: 'Early warnings for potential health risks'
        },
        {
          text: 'Smarter treatments, not just faster ones'
        }
      ]
    },
    {
      id: 3,
      title: 'Your Doctor, Just a Tap Away',
      description: 'Connect anytime with certified AYUSH practitioners, allopathic doctors, and wellness experts.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755584952/img54_isryse.jpg',
      imageAlt: 'Telehealth support',
      imagePosition: 'right',
      features: [
        {
          text: 'Instant access from anywhere'
        },
        {
          text: 'Save time—skip the clinic'
        },
        {
          text: 'Blended healing: modern + traditional'
        }
      ]
    },
    {
      id: 4,
      title: 'Manage Your Health On-the-Go',
      description: 'Book consults, join programs, and track progress right from your phone.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755516297/5_mhfkas.png',
      imageAlt: 'Mobile app features',
      imagePosition: 'left',
      features: [
        {
          text: 'Health insights at your fingertips'
        },
        {
          text: 'Syncs with your favorite devices'
        },
        {
          text: 'Rewards and motivation built-in'
        }
      ]
    },
    {
      id: 5,
      title: 'See the Big Picture with Data Dashboards',
      description: 'All your health data organized clearly so you and your care team can act.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755516298/6_vzgbfw.png',
      imageAlt: 'Analytics dashboard',
      imagePosition: 'right',
      features: [
        {
          text: 'Clear, actionable insights'
        },
        {
          text: 'Better care plans from providers'
        },
        {
          text: 'Measurable results for employers'
        }
      ]
    },
    {
      id: 6,
      title: 'Ancient Wisdom, Modern Tech',
      description: 'We blend Ayurveda, Yoga, Unani, Siddha, and Homeopathy with digital care.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755516297/7_xhubaq.png',
      imageAlt: 'Holistic care',
      imagePosition: 'left',
      features: [
        {
          text: 'Gentle, natural treatments'
        },
        {
          text: 'Mindful living through yoga & meditation'
        },
        {
          text: 'Personalized programs that respect your roots'
        }
      ]
    },
    {
      id: 7,
      title: 'Get Alerts Before It\'s Urgent',
      description: 'If your vitals hit a danger zone, we notify you and your care team instantly.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755516296/8_g0el7k.png',
      imageAlt: 'Smart alerts',
      imagePosition: 'right',
      features: [
        {
          text: 'Stay one step ahead'
        },
        {
          text: 'Feel safe and supported'
        },
        {
          text: 'Avoid emergency visits and hospital stays'
        }
      ]
    },
    {
      id: 8,
      title: 'Make Health Fun with Gamification',
      description: 'Badges, leaderboards, and nudges keep you moving in the right direction.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755516299/9_c8mcxq.png',
      imageAlt: 'Gamification',
      imagePosition: 'left',
      features: [
        {
          text: 'Boosts motivation and consistency'
        },
        {
          text: 'Builds habits that stick'
        },
        {
          text: 'Makes wellness something to look forward to'
        }
      ]
    },
    {
      id: 9,
      title: 'Safe, Secure, Always On',
      description: 'Built on encrypted cloud infrastructure so your data stays protected.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755516299/10_tae2lw.png',
      imageAlt: 'Security and privacy',
      imagePosition: 'right',
      features: [
        {
          text: 'Your data stays safe'
        },
        {
          text: 'Easy to scale as needs grow'
        },
        {
          text: 'Access anytime, from anywhere'
        }
      ]
    },
    {
      id: 10,
      title: 'Better Insights for Better Workplaces',
      description: 'Anonymized wellness data helps companies understand impact and ROI.',
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755516299/11_nva5ha.png',
      imageAlt: 'Employer insights',
      imagePosition: 'left',
      features: [
        {
          text: 'Real-time insights into employee wellbeing'
        },
        {
          text: 'Smarter, more effective wellness initiatives'
        },
        {
          text: 'A happier, healthier workforce'
        }
      ]
    }
  ]

  return (
    <>
      <HeroSection {...heroData.advFeatures} />

      {/* Intro Section */}
      <section id="features" className="py-10 sm:py-14 pt-12 sm:pt-16">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.div
            className="text-center max-w-[760px] mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <h2 className={`${TYPOGRAPHY.H2} md:text-3xl lg:text-[30px] mb-3 sm:mb-4 font-bold`} style={{ color: COLORS.HEADING }}>
              Stay ahead of your health—confidently
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH} leading-relaxed`} style={{ color: COLORS.PARAGRAPH }}>
              We link your favorite devices, deliver predictive insights, and connect you to real clinicians—so care fits your life.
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
                <figure className="w-full max-w-[350px] sm:max-w-[400px] my-4">
                  <img 
                    src={section.image} 
                    alt={section.imageAlt}
                    className="w-full h-[350px] sm:h-[400px] md:h-[450px] object-cover"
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

export default ADVFeatures
