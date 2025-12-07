import { useState } from 'react'
import { generalFAQs, servicesFAQs } from '../../constants/homeData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'
import faqImage from '../../assets/home/faq.png'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  // Combine all FAQs into one array
  const allFAQs = [...generalFAQs, ...servicesFAQs]

  return (
    <section className="py-10 pb-20">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start justify-center gap-8 px-4 md:px-0">
        <img
          className="max-w-sm w-full rounded-xl h-auto"
          src={faqImage}
          alt="FAQ illustration"
        />
        <div className="w-full">
          <p className={`${TYPOGRAPHY.PARAGRAPH} font-medium`} style={{ color: COLORS.HEADING }}>FAQ's</p>
          <h1 className={`${TYPOGRAPHY.H1} font-bold`} style={{ color: COLORS.HEADING }}>Looking for answer?</h1>
          <p className={`${TYPOGRAPHY.PARAGRAPH} mt-2 pb-4`} style={{ color: COLORS.PARAGRAPH }}>
            Find answers to common questions about Vitals7 and our services.
          </p>

          {allFAQs.map((faq, index) => (
            <div 
              className="border-b py-4 cursor-pointer" 
              key={index} 
              style={{ borderColor: `${COLORS.PARAGRAPH}40` }}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex items-center justify-between">
                <h3 className={`${TYPOGRAPHY.PARAGRAPH} font-medium`} style={{ color: COLORS.PRIMARY }}>
                  {faq.question}
                </h3>
                <svg 
                  width="18" 
                  height="18" 
                  viewBox="0 0 18 18" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`${openIndex === index ? "rotate-180" : ""} transition-all duration-500 ease-in-out`}
                  style={{ stroke: COLORS.HEADING }}
                >
                  <path 
                    d="m4.5 7.2 3.793 3.793a1 1 0 0 0 1.414 0L13.5 7.2" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />
                </svg>
              </div>
              <p 
                className={`${TYPOGRAPHY.PARAGRAPH} transition-all duration-500 ease-in-out max-w-md ${
                  openIndex === index 
                    ? "opacity-100 max-h-[300px] translate-y-0 pt-4" 
                    : "opacity-0 max-h-0 -translate-y-2 overflow-hidden"
                }`}
                style={{ color: COLORS.PARAGRAPH }}
              >
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
