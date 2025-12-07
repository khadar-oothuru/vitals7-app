import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const Privacy = () => {
  const sections = [
    {
      id: 1,
      title: 'Information We Collect',
      description: 'We collect essential information to provide you with personalized healthcare services.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417240/Screenshot_2025-08-17_132253_fawq1p.png',
      imageAlt: 'Information Collection Illustration - Secure data collection and management',
      imagePosition: 'right',
      features: [
        {
          text: 'Personal Information: Name, date of birth, email address, phone number, and demographic data.'
        },
        {
          text: 'Health Information: Medical history, vital signs, medication details, consultation records, and health-related data collected via IoT devices (e.g., smartwatches, glucose monitors).'
        },
        {
          text: 'Usage Data: IP address, browser type, device information, and usage patterns.'
        },
        {
          text: 'Payment Information: When you purchase services, we collect payment-related data.'
        }
      ]
    },
    {
      id: 2,
      title: 'How We Use Your Information',
      description: 'Your information helps us deliver personalized healthcare experiences.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417286/Screenshot_2025-08-17_132258_mpcqrg.png',
      imageAlt: 'Data Usage Illustration - How we use your information securely',
      imagePosition: 'left',
      features: [
        {
          text: 'To provide and improve our health and wellness services.'
        },
        {
          text: 'To facilitate telehealth consultations and health monitoring.'
        },
        {
          text: 'To send health alerts, reminders, and notifications.'
        },
        {
          text: 'For research and analytics to enhance service quality (de-identified data only).'
        },
        {
          text: 'To comply with legal obligations, including HIPAA and GDPR.'
        }
      ]
    },
    {
      id: 3,
      title: 'Sharing of Information',
      description: 'We share your information only when necessary and with your consent.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417334/Screenshot_2025-08-17_132311_klctod.png',
      imageAlt: 'Information Sharing Illustration - Secure data sharing with authorized parties',
      imagePosition: 'right',
      features: [
        {
          text: 'With Healthcare Providers: To deliver telehealth services and personalized care.'
        },
        {
          text: 'With Authorized Third Parties: For payment processing, technical support, and analytics (with strict confidentiality agreements).'
        },
        {
          text: 'Legal Compliance: To comply with legal obligations or respond to lawful requests.'
        },
        {
          text: 'With Your Consent: We share your data with third parties only with your explicit consent.'
        }
      ]
    },
    {
      id: 4,
      title: 'Data Security Measures',
      description: 'Your data is protected with enterprise-grade security measures.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417335/Screenshot_2025-08-17_132316_cuhtdm.png',
      imageAlt: 'Data Security Illustration - Advanced security measures and protection',
      imagePosition: 'left',
      features: [
        {
          text: 'Encryption: All data is encrypted in transit (SSL/TLS) and at rest (AES-256).'
        },
        {
          text: 'Secure Hosting: Hosted on AWS with enterprise-grade security features.'
        },
        {
          text: 'Access Controls: Role-based access, multi-factor authentication (MFA), and strong password policies.'
        },
        {
          text: 'Regular Audits: Security audits, vulnerability assessments, and third-party penetration testing.'
        }
      ]
    },
    {
      id: 5,
      title: 'Your Privacy Rights',
      description: 'You have complete control over your personal information.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417382/Screenshot_2025-08-17_132323_i5jv2y.png',
      imageAlt: 'Privacy Rights Illustration - User control and data management options',
      imagePosition: 'right',
      features: [
        {
          text: 'Access and Correction: You can access and correct your personal information.'
        },
        {
          text: 'Data Portability: Request a copy of your data in a machine-readable format.'
        },
        {
          text: 'Right to Delete: Request deletion of your personal data, subject to legal obligations.'
        },
        {
          text: 'Opt-Out: Manage your preferences for marketing communications.'
        }
      ]
    },
    {
      id: 6,
      title: 'Cookies and Tracking Technologies',
      description: 'We use cookies and similar tracking technologies to improve user experience, analyze trends, and personalize content. You can control cookie preferences through your browser settings.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417240/Screenshot_2025-08-17_132253_fawq1p.png',
      imageAlt: 'Cookies and Tracking Illustration - Cookie management and user preferences',
      imagePosition: 'right',
      features: []
    },
    {
      id: 7,
      title: "Children's Privacy",
      description: "Vitals7.com is not intended for children under 13. We do not knowingly collect personal information from children without parental consent.",
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417286/Screenshot_2025-08-17_132258_mpcqrg.png',
      imageAlt: "Children's Privacy - Child protection and safety measures",
      imagePosition: 'left',
      features: []
    },
    {
      id: 8,
      title: 'International Data Transfers',
      description: 'Your information may be processed outside your country of residence, including in the United States. We ensure adequate data protection measures in compliance with GDPR and other applicable laws.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417334/Screenshot_2025-08-17_132311_klctod.png',
      imageAlt: 'International Data Transfers - Global compliance and data protection',
      imagePosition: 'right',
      features: []
    },
    {
      id: 9,
      title: 'Changes to This Privacy Policy',
      description: 'We may update this Privacy Policy from time to time. We will notify you of significant changes through email or our platform.',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417335/Screenshot_2025-08-17_132316_cuhtdm.png',
      imageAlt: 'Policy Changes - Transparent communication about updates',
      imagePosition: 'left',
      features: []
    },
    {
      id: 10,
      title: 'Contact Us',
      description: 'If you have any questions about this Privacy Policy or our data practices, please contact us at:',
      image: 'https://res.cloudinary.com/druatgbc2/image/upload/v1755417382/Screenshot_2025-08-17_132323_i5jv2y.png',
      imageAlt: 'Contact Us - Get in touch with our privacy team',
      imagePosition: 'right',
      features: [],
      contactInfo: {
        email: 'info@vitals7.com',
        phone: '+1 516 366 2577',
        address: '197 Gilmar Rd, Suite 112, Roslyn, NY'
      }
    }
  ]

  return (
    <>
      <HeroSection {...heroData.privacy} />

      {/* Introduction Section */}
      <section className="py-10 sm:py-14 pt-12 sm:pt-16">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.div
            className="text-center max-w-[900px] mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <p className={`text-base sm:text-lg font-bold leading-relaxed`} style={{ color: COLORS.HEADING }}>
              Welcome to Vitals7.com. We are committed to protecting your privacy and safeguarding your personal and health-related information. This Privacy Policy explains how we collect, use, disclose, and protect your information when you use Vitals7.com and its associated mobile applications, telehealth services, and health monitoring tools (collectively referred to as the "Services").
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

                {/* Contact Info */}
                {section.contactInfo && (
                  <div className="mt-4 sm:mt-6 p-4 sm:p-6 bg-gradient-to-br from-[#f0f9f7] to-[#e8f5f0] rounded-[12px] sm:rounded-[15px] border-l-4 shadow-md relative overflow-hidden" style={{ borderLeftColor: COLORS.HEADING }}>
                    <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-transparent via-[#2fa365]/5 to-transparent transform rotate-45 translate-x-6 sm:translate-x-8 -translate-y-6 sm:-translate-y-8"></div>
                    <div className="relative space-y-2 sm:space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 flex-wrap">
                        <span className={`font-bold text-sm sm:text-base min-w-[60px] sm:min-w-[70px]`} style={{ color: COLORS.HEADING }}>Email:</span>
                        <span className={`text-sm sm:text-base font-semibold break-all`} style={{ color: COLORS.HEADING }}>{section.contactInfo.email}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 flex-wrap">
                        <span className={`font-bold text-sm sm:text-base min-w-[60px] sm:min-w-[70px]`} style={{ color: COLORS.HEADING }}>Phone:</span>
                        <span className={`text-sm sm:text-base font-semibold`} style={{ color: COLORS.HEADING }}>{section.contactInfo.phone}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 flex-wrap">
                        <span className={`font-bold text-sm sm:text-base min-w-[60px] sm:min-w-[70px]`} style={{ color: COLORS.HEADING }}>Address:</span>
                        <span className={`text-sm sm:text-base font-semibold`} style={{ color: COLORS.HEADING }}>{section.contactInfo.address}</span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

export default Privacy

