import { motion } from 'framer-motion'
import { fadeUpVariants } from '../../utils/animations'

const CorporateSolutions = () => {
  const benefits = [
    {
      title: 'Catch issues early. Avoid costly treatments later.',
      description: 'Our IoT-powered health tools flag risks early, empowering employees to take action before conditions escalate. Personalized wellness plans help prevent chronic illness and reduce emergency care costs.'
    },
    {
      title: 'Fewer Sick Days, More Focus',
      description: 'Healthier employees. Happier teams. When employees feel supported—physically and mentally—they show up ready to work. From yoga and meditation to burnout support, our programs keep stress in check and absenteeism low.'
    },
    {
      title: 'Lower Insurance Premiums',
      description: 'A healthy workforce is a smart investment. Healthier employees mean lower group insurance costs over time. We provide anonymized health insights that show measurable improvement—helping you unlock potential savings.'
    },
    {
      title: 'Better Retention, Stronger Culture',
      description: 'Wellness that shows you care. People stick around when they feel valued. Offering wellness benefits improves job satisfaction and helps attract top talent who care about balance, well-being, and purpose.'
    }
  ]

  return (
    <>
      {/* Hero Banner Section */}
      <section
        className="relative w-full min-h-[400px] md:min-h-[500px] overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(45, 106, 107, 0.9), rgba(74, 144, 164, 0.8))',
          color: 'white'
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5 py-20 relative min-h-[500px] flex items-center">
          <div className="relative z-10 text-left max-w-[500px]">
            <motion.h1
              className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold mb-5 leading-[1.1] font-serif"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
            >
              Corporate Wellness That Works
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-[1.3rem] max-w-[400px] mb-7.5 font-semibold leading-[1.4] opacity-95"
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ delay: 0.1 }}
            >
              Save on healthcare costs.<br />
              Support your team's well-being.<br />
              Everyone wins.
            </motion.p>
            <motion.a
              href="https://dev-app.vitals7.com/sign-in?redirectUrl=/"
              className="inline-block bg-[#f39c12] text-white px-9 py-4.5 border-none rounded-[30px] text-base font-semibold cursor-pointer transition-all duration-300 no-underline mt-2.5 mr-2.5 mb-2.5 shadow-[0_4px_15px_rgba(243,156,18,0.3)] hover:bg-[#e67e22] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(243,156,18,0.4)]"
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ delay: 0.2 }}
            >
              Get Started
            </motion.a>
          </div>
          <div
            className="absolute top-0 right-0 bottom-0 w-[60%] flex justify-end items-center z-[1] hidden lg:flex"
          >
            <div
              className="w-[450px] h-[500px] rounded-[50%_0_0_50%] shadow-[-20px_0_40px_rgba(74,144,164,0.15)] relative overflow-hidden"
              style={{
                backgroundImage: "url('https://res.cloudinary.com/dpolvhlym/image/upload/v1755162457/img37_cfgpwn.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center center',
                backgroundRepeat: 'no-repeat'
              }}
            />
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-5">
        {/* A Smarter Way to Care Section */}
        <section className="py-20 text-center">
          <motion.h2
            className="text-3xl md:text-4xl lg:text-[2.5rem] text-[#085c74] mb-6 font-bold font-serif leading-[1.2]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            A Smarter Way to Care for Your Team
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-[#2c8f75] mb-4 font-bold leading-[1.7] max-w-[800px] mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            Your employees are your greatest asset—and their health matters. When people feel their best, they show up energized, focused, and ready to thrive. That's where we come in.
          </motion.p>
          <motion.p
            className="text-lg md:text-xl text-[#2c8f75] mb-0 font-bold leading-[1.7] max-w-[800px] mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.2 }}
          >
            At Vitals7, we deliver affordable, whole-person wellness programs that help your team stay healthy—while helping you lower healthcare spending.
          </motion.p>
        </section>

        {/* Why Wellness Matters Section */}
        <section className="py-20 bg-[#f8f9fa]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-15 items-center">
            <motion.div
              className="text-left pr-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
            >
              <h2 className="text-3xl md:text-4xl lg:text-[2.5rem] text-[#085c74] mb-6 font-bold font-serif leading-[1.2]">
                Why Wellness Matters at Work
              </h2>
              <p className="text-lg text-[#2c8f75] mb-4 font-bold leading-[1.7]">
                Today's workplaces move fast. But chronic stress, mental health challenges, and lifestyle-related conditions are slowing teams down—and driving up costs. The good news? There's a better way.
              </p>
              <p className="text-lg text-[#2c8f75] mb-7.5 font-bold leading-[1.7]">
                Vitals7 makes wellness easy, proactive, and cost-effective.
              </p>
              <a
                href="https://dev-app.vitals7.com/sign-in?redirectUrl=/"
                className="inline-block bg-[#f39c12] text-white px-9 py-4.5 border-none rounded-[30px] text-base font-semibold cursor-pointer transition-all duration-300 no-underline mt-2.5 mr-2.5 mb-2.5 shadow-[0_4px_15px_rgba(243,156,18,0.3)] hover:bg-[#e67e22] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(243,156,18,0.4)]"
              >
                Get Started
              </a>
            </motion.div>
            <motion.div
              className="text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.1 }}
            >
              <div
                className="w-full max-w-[400px] h-[350px] mx-auto rounded-[15px] shadow-[0_10px_30px_rgba(74,144,164,0.3)]"
                style={{
                  backgroundImage: "url('https://res.cloudinary.com/dpolvhlym/image/upload/v1755162461/img43_ayiyxd.jpg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </motion.div>
          </div>
        </section>

        {/* How We Help You Save Section */}
        <section className="py-20">
          <motion.h2
            className="text-3xl md:text-4xl lg:text-[2.5rem] text-[#085c74] mb-5 text-center font-bold font-serif leading-[1.2]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            How We Help You Save on Healthcare Costs
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12.5 mt-12.5">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="bg-white p-7.5 rounded-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-transform duration-300 hover:-translate-y-1 border-l-4 border-[#085c74]"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-left">
                  <h3 className="text-2xl text-[#085c74] mb-4 font-bold font-serif">
                    {benefit.title}
                  </h3>
                  <p className="text-[#2c8f75] font-semibold leading-[1.6]">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="text-center mt-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.4 }}
          >
            <a
              href="https://vitals7.com/emp-benefits/"
              className="inline-block bg-[#f39c12] text-white px-9 py-4.5 border-none rounded-[30px] text-base font-semibold cursor-pointer transition-all duration-300 no-underline mt-2.5 mr-2.5 mb-2.5 shadow-[0_4px_15px_rgba(243,156,18,0.3)] hover:bg-[#e67e22] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(243,156,18,0.4)]"
            >
              Explore Our Employer Plans
            </a>
          </motion.div>
        </section>

        {/* Final CTA Section */}
        <section
          className="py-20 text-center"
          style={{
            background: 'linear-gradient(135deg, #085c74, #2c8f75)',
            color: 'white'
          }}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold mb-5 font-serif"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Let's Build a Healthier Workplace Together
          </motion.h2>
          <motion.p
            className="text-xl mb-10 max-w-[600px] mx-auto font-semibold"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            Partner with Vitals7 to create a culture of well-being that pays off—in more ways than one.
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-2.5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.2 }}
          >
            <a
              href="/about"
              className="inline-block bg-[#f39c12] text-white px-10 py-5 border-none rounded-[30px] text-lg font-bold cursor-pointer transition-all duration-300 no-underline shadow-[0_6px_20px_rgba(243,156,18,0.3)] hover:bg-[#e67e22] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(243,156,18,0.4)]"
            >
              Talk to Us About Corporate Wellness
            </a>
            <a
              href="https://dev-app.vitals7.com/sign-in?redirectUrl=/"
              className="inline-block bg-[#f39c12] text-white px-10 py-5 border-none rounded-[30px] text-lg font-bold cursor-pointer transition-all duration-300 no-underline shadow-[0_6px_20px_rgba(243,156,18,0.3)] hover:bg-[#e67e22] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(243,156,18,0.4)]"
            >
              Get Started
            </a>
          </motion.div>
        </section>
      </div>
    </>
  )
}

export default CorporateSolutions

