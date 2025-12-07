import { whyItems } from '../../constants/homeData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const WhyVitals7 = () => {
  return (
    <section className="py-14 pt-16">
      <h2 className={`text-center ${TYPOGRAPHY.H2} font-bold mb-8`} style={{ color: COLORS.HEADING }}>
        Why Vitals7?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1180px] mx-auto px-5">
        {whyItems.map((item, index) => (
          <div 
            key={index}
            className="p-4 bg-white rounded-lg shadow w-full"
            style={{ border: `1px solid ${COLORS.PARAGRAPH}40` }}
          >
            <img 
              className="rounded-md max-h-40 w-full object-cover" 
              src={item.img} 
              alt={item.alt}
              loading="lazy"
            />
            <p className={`font-semibold ml-2 mt-2 ${TYPOGRAPHY.PARAGRAPH}`} style={{ color: COLORS.HEADING }}>{item.title}</p>
            <p className={`my-3 ml-2 ${TYPOGRAPHY.PARAGRAPH}`} style={{ color: COLORS.PARAGRAPH }}>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhyVitals7
