import { motion } from 'framer-motion'
import { fadeUpVariants } from '../../utils/animations'
import { testimonials } from '../../constants/homeData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const StarIcon = () => (
  <svg 
    width="18" 
    height="18" 
    viewBox="0 0 22 20" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346z" 
      fill={COLORS.SECONDARY}
    />
  </svg>
)

const TestimonialCard = ({ testimonial }) => {
  return (
    <div 
      className="text-sm w-80 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5"
      style={{ border: `1px solid ${COLORS.PARAGRAPH}40` }}
    >
      <div className="flex flex-col items-center px-5 py-4 relative">
        <img 
          className="h-24 w-24 absolute -top-14 rounded-full object-cover" 
          src={testimonial.img} 
          alt={`Portrait of ${testimonial.name}`}
        />
        <div className="pt-8 text-center">
          <h1 className={`font-medium ${TYPOGRAPHY.PARAGRAPH}`} style={{ color: COLORS.HEADING }}>{testimonial.name}</h1>
          <p className={TYPOGRAPHY.PARAGRAPH} style={{ color: COLORS.PARAGRAPH }}>{testimonial.role}</p>
        </div>
      </div>
      <p className={`px-6 text-center ${TYPOGRAPHY.PARAGRAPH}`} style={{ color: COLORS.PARAGRAPH }}>{testimonial.text}</p>
      <div className="flex justify-center pt-4">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, index) => (
            <StarIcon key={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

const Testimonials = () => {
  return (
    <section className="py-16 pt-16">
      <div className="max-w-[1180px] mx-auto px-5">
        <motion.h2 
          className={`text-center ${TYPOGRAPHY.H2} font-bold mb-6`}
          style={{ color: COLORS.HEADING }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
        >
          "What Our Members Are Saying"
        </motion.h2>
      </div>
      
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 pt-14 max-w-[1180px] mx-auto px-5">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: index * 0.1 }}
          >
            <TestimonialCard testimonial={testimonial} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
