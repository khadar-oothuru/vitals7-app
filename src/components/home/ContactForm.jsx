import { COLORS, TYPOGRAPHY } from '../../constants/colors'
import contactImage from '../../assets/home/contact.jpg'

const ContactForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted')
  }

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 px-4 md:px-0">
        <div className="w-full">
          <form 
            className={`${TYPOGRAPHY.PARAGRAPH}`}
            style={{ color: COLORS.HEADING }}
            onSubmit={handleSubmit}
          >
            <p 
              className="text-xs font-medium px-3 py-1 rounded-full inline-block"
              style={{ backgroundColor: `${COLORS.PARAGRAPH}20`, color: COLORS.PRIMARY }}
            >
              Contact Us
            </p>
            
            <h1 className={`${TYPOGRAPHY.H1} font-bold py-4`} style={{ color: COLORS.HEADING }}>Let's Get In Touch.</h1>
            
            <p className={`${TYPOGRAPHY.PARAGRAPH} pb-6`} style={{ color: COLORS.PARAGRAPH }}>
              Or just reach out manually to us at{' '}
              <a 
                href="mailto:hello@vitals7.com" 
                className="hover:underline"
                style={{ color: COLORS.PRIMARY }}
              >
                hello@vitals7.com
              </a>
            </p>
            
            <div className="w-full max-w-md">
          <label htmlFor="name" className={`font-medium text-sm`} style={{ color: COLORS.HEADING }}>Full Name</label>
          <div 
            className="flex items-center mt-1.5 mb-3 h-9 pl-2.5 border border-slate-300 rounded-full transition-all overflow-hidden"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.311 16.406a9.64 9.64 0 0 0-4.748-4.158 5.938 5.938 0 1 0-7.125 0 9.64 9.64 0 0 0-4.749 4.158.937.937 0 1 0 1.623.938c1.416-2.447 3.916-3.906 6.688-3.906 2.773 0 5.273 1.46 6.689 3.906a.938.938 0 0 0 1.622-.938M5.938 7.5a4.063 4.063 0 1 1 8.125 0 4.063 4.063 0 0 1-8.125 0" fill="#475569"/>
            </svg>
            <input 
              type="text" 
              id="name"
              className="h-full px-2 w-full outline-none bg-transparent text-sm" 
              placeholder="Enter your full name" 
              onFocus={(e) => e.currentTarget.closest('div').style.boxShadow = `0 0 0 2px ${COLORS.PRIMARY}`}
              onBlur={(e) => e.currentTarget.closest('div').style.boxShadow = 'none'}
              required 
            />
          </div>
          
          <label htmlFor="email-address" className={`font-medium mt-3 text-sm`} style={{ color: COLORS.HEADING }}>Email Address</label>
          <div 
            className="flex items-center mt-1.5 mb-3 h-9 pl-2.5 border border-slate-300 rounded-full transition-all overflow-hidden"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5 3.438h-15a.937.937 0 0 0-.937.937V15a1.563 1.563 0 0 0 1.562 1.563h13.75A1.563 1.563 0 0 0 18.438 15V4.375a.94.94 0 0 0-.938-.937m-2.41 1.874L10 9.979 4.91 5.313zM3.438 14.688v-8.18l5.928 5.434a.937.937 0 0 0 1.268 0l5.929-5.435v8.182z" fill="#475569"/>
            </svg>
            <input 
              type="email" 
              id="email-address"
              className="h-full px-2 w-full outline-none bg-transparent text-sm" 
              placeholder="Enter your email address" 
              onFocus={(e) => e.currentTarget.closest('div').style.boxShadow = `0 0 0 2px ${COLORS.PRIMARY}`}
              onBlur={(e) => e.currentTarget.closest('div').style.boxShadow = 'none'}
              required 
            />
          </div>
          
          <label htmlFor="message" className={`font-medium mt-3 text-sm`} style={{ color: COLORS.HEADING }}>Message</label>
          <textarea 
            id="message"
            rows="3" 
            className="w-full mt-1.5 p-2 text-sm bg-transparent border border-slate-300 rounded-lg resize-none outline-none transition-all" 
            onFocus={(e) => e.currentTarget.style.boxShadow = `0 0 0 2px ${COLORS.PRIMARY}`}
            onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
            placeholder="Enter your message" 
            required
          ></textarea>
          
          <button 
            type="submit" 
            className="flex items-center justify-center gap-1 mt-4 text-white py-2 w-full rounded-full transition hover:opacity-90 text-sm"
            style={{ backgroundColor: COLORS.PRIMARY }}
          >
            Submit Form
            <svg className="mt-0.5" width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="m18.038 10.663-5.625 5.625a.94.94 0 0 1-1.328-1.328l4.024-4.023H3.625a.938.938 0 0 1 0-1.875h11.484l-4.022-4.025a.94.94 0 0 1 1.328-1.328l5.625 5.625a.935.935 0 0 1-.002 1.33" fill="#fff"/>
            </svg>
          </button>
            </div>
          </form>
        </div>
        
        <div className="flex items-center justify-center w-full md:w-auto">
          <img
            className="w-full md:w-[600px] h-[600px] object-contain"
            src={contactImage}
            alt="Contact us illustration"
          />
        </div>
      </div>
    </section>
  )
}

export default ContactForm

