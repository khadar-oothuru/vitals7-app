import { motion } from 'framer-motion'
import { useState } from 'react'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'
import { 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaFacebook, 
  FaTwitter, 
  FaYoutube, 
  FaInstagram, 
  FaLinkedin, 
  FaWhatsapp, 
  FaPinterest
} from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Handle form submission here
    console.log('Form submitted:', formData)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      alert('Thank you for contacting us! We will get back to you soon.')
      setFormData({
        name: '',
        email: '',
        message: ''
      })
    }, 1000)
  }

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: 'Email',
      value: 'info@vitals7.com',
      link: 'mailto:info@vitals7.com',
      description: 'Send us an email anytime'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Address',
      value: '197 Gilmar Rd, Suite 112',
      link: 'https://maps.google.com/?q=197+Gilmar+Rd+Suite+112+Roslyn+NY',
      description: 'Roslyn, NY 11577'
    },
    {
      icon: FaClock,
      title: 'Business Hours',
      value: 'Monday - Friday',
      link: null,
      description: '9:00 AM - 5:00 PM EST'
    }
  ]

  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook', color: '#1877F2' },
    { icon: FaTwitter, href: '#', label: 'X (Twitter)', color: '#000000' },
    { icon: FaYoutube, href: '#', label: 'YouTube', color: '#FF0000' },
    { icon: FaInstagram, href: '#', label: 'Instagram', color: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn', color: '#0077B5' },
    { icon: FaWhatsapp, href: '#', label: 'WhatsApp', color: '#25D366' },
    { icon: FaPinterest, href: '#', label: 'Pinterest', color: '#BD081C' }
  ]

  return (
    <>
      <HeroSection {...heroData.contact} />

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
              Have questions about Vitals7? Want to learn more about our services? We're here to help. Reach out to us through any of the methods below, and our team will get back to you as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.div
            className="max-w-2xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <h2 className={`${TYPOGRAPHY.H2} text-2xl sm:text-3xl font-bold mb-3 text-center`} style={{ color: COLORS.HEADING }}>
              Send Us a Message
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-center mb-8`} style={{ color: COLORS.PARAGRAPH }}>
              Fill out the form below and we'll respond within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className={`block font-medium text-sm mb-2`} style={{ color: COLORS.HEADING }}>
                  Full Name *
                </label>
                <div className="flex items-center h-11 pl-3 border border-slate-300 rounded-lg transition-all overflow-hidden focus-within:ring-2" style={{ '--tw-ring-color': COLORS.PRIMARY }}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                    <path d="M18.311 16.406a9.64 9.64 0 0 0-4.748-4.158 5.938 5.938 0 1 0-7.125 0 9.64 9.64 0 0 0-4.749 4.158.937.937 0 1 0 1.623.938c1.416-2.447 3.916-3.906 6.688-3.906 2.773 0 5.273 1.46 6.689 3.906a.938.938 0 0 0 1.622-.938M5.938 7.5a4.063 4.063 0 1 1 8.125 0 4.063 4.063 0 0 1-8.125 0" fill="#475569"/>
                  </svg>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="h-full px-3 w-full outline-none bg-transparent text-sm"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className={`block font-medium text-sm mb-2`} style={{ color: COLORS.HEADING }}>
                  Email Address *
                </label>
                <div className="flex items-center h-11 pl-3 border border-slate-300 rounded-lg transition-all overflow-hidden focus-within:ring-2" style={{ '--tw-ring-color': COLORS.PRIMARY }}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                    <path d="M17.5 3.438h-15a.937.937 0 0 0-.937.937V15a1.563 1.563 0 0 0 1.562 1.563h13.75A1.563 1.563 0 0 0 18.438 15V4.375a.94.94 0 0 0-.938-.937m-2.41 1.874L10 9.979 4.91 5.313zM3.438 14.688v-8.18l5.928 5.434a.937.937 0 0 0 1.268 0l5.929-5.435v8.182z" fill="#475569"/>
                  </svg>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-full px-3 w-full outline-none bg-transparent text-sm"
                    placeholder="Enter your email address"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className={`block font-medium text-sm mb-2`} style={{ color: COLORS.HEADING }}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className="w-full p-3 text-sm bg-transparent border border-slate-300 rounded-lg resize-none outline-none transition-all focus:ring-2"
                  style={{ '--tw-ring-color': COLORS.PRIMARY }}
                  placeholder="Tell us how we can help..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 mt-6 text-white py-3 px-8 rounded-full transition-all hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold w-full sm:w-auto"
                style={{ backgroundColor: COLORS.PRIMARY }}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg className="mt-0.5" width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="m18.038 10.663-5.625 5.625a.94.94 0 0 1-1.328-1.328l4.024-4.023H3.625a.938.938 0 0 1 0-1.875h11.484l-4.022-4.025a.94.94 0 0 1 1.328-1.328l5.625 5.625a.935.935 0 0 1-.002 1.33" fill="#fff"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-10 sm:py-14 bg-[#fffefe]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.div
            className="text-center mb-8 sm:mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <h2 className={`${TYPOGRAPHY.H2} text-2xl sm:text-3xl font-bold mb-3`} style={{ color: COLORS.HEADING }}>
              Contact Information
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH}`} style={{ color: COLORS.PARAGRAPH }}>
              You can also reach us directly through any of these channels.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon
              return (
                <motion.article
                  key={index}
                  className="text-center p-5 sm:p-6 rounded-2xl bg-white hover:-translate-y-1 hover:shadow-lg transition-all duration-250"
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
                  <div className="flex justify-center mb-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center" style={{ backgroundColor: COLORS.HEADING }}>
                      <IconComponent className="text-white text-xl sm:text-2xl" />
                    </div>
                  </div>
                  <h3 className={`mb-2 ${TYPOGRAPHY.PARAGRAPH} font-bold`} style={{ color: COLORS.HEADING }}>
                    {info.title}
                  </h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : undefined}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className={`${TYPOGRAPHY.PARAGRAPH} block mb-2 hover:underline`}
                      style={{ color: COLORS.PARAGRAPH }}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className={`${TYPOGRAPHY.PARAGRAPH} mb-2`} style={{ color: COLORS.PARAGRAPH }}>
                      {info.value}
                    </p>
                  )}
                  <p className={`text-sm`} style={{ color: COLORS.PARAGRAPH }}>
                    {info.description}
                  </p>
                </motion.article>
              )
            })}
          </div>

          {/* Social Media Section */}
          <motion.div
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.3 }}
          >
            <h3 className={`${TYPOGRAPHY.PARAGRAPH} font-bold mb-4 sm:mb-6`} style={{ color: COLORS.HEADING }}>
              Follow Us on Social Media
            </h3>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                const isInstagram = social.label === 'Instagram'
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:-translate-y-1"
                    style={{
                      background: isInstagram ? social.color : social.color,
                      color: '#FFFFFF'
                    }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUpVariants}
                    transition={{ delay: 0.35 + index * 0.05 }}
                  >
                    <IconComponent className="text-base sm:text-lg" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            <h2 className={`${TYPOGRAPHY.H2} text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-center`} style={{ color: COLORS.HEADING }}>
              Visit Our Office
            </h2>
            <p className={`${TYPOGRAPHY.PARAGRAPH} text-center mb-6 sm:mb-8`} style={{ color: COLORS.PARAGRAPH }}>
              197 Gilmar Rd, Suite 112, Roslyn, NY 11577
            </p>
            <div className="w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-lg bg-gray-200 border" style={{ borderColor: `${COLORS.PARAGRAPH}40` }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.5!2d-73.65!3d40.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c27a8b8b8b8b8b%3A0x8b8b8b8b8b8b8b8b!2sRoslyn%20Heights%2C%20NY%2011577%2C%20USA!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vitals7 Location - Roslyn Heights, NY"
                className="w-full h-full"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Contact
