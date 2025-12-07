import { Link } from 'react-router-dom'
import { COLORS } from '../constants/colors';
import { 
  FaFacebook, 
  FaTwitter, 
  FaYoutube, 
  FaInstagram, 
  FaLinkedin, 
  FaWhatsapp, 
  FaPinterest,
  FaMapMarkerAlt
} from 'react-icons/fa';

const Footer = () => {

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
    { label: 'About us', href: '/about' }
  ];

  const ourApps = [
    { label: 'Vitals app', href: 'https://dev-app.vitals7.com' },
    { label: 'Portal', href: 'https://dev-app.vitals7.com' },
    { label: 'Sleep apnea', href: '/sleep-apnea' },
    { label: 'BYOD', href: '/byod' }
  ];

  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook' },
    { icon: FaTwitter, href: '#', label: 'X (Twitter)' },
    { icon: FaYoutube, href: '#', label: 'YouTube' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FaWhatsapp, href: '#', label: 'WhatsApp' },
    { icon: FaPinterest, href: '#', label: 'Pinterest' }
  ];

  return (
    <footer 
      className="w-full relative overflow-hidden"
      style={{ 
        background: `linear-gradient(90deg, ${COLORS.HEADING}, #3ecf8e)`
      }}
    >
      {/* Decorative top border */}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${COLORS.SECONDARY} 0%, transparent 100%)` }}></div>
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-8 sm:py-10 md:py-12 lg:py-14">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8 md:gap-10 lg:gap-12 mb-10 sm:mb-12">
          
          {/* Vitals7 Brand Section - Full width on mobile, spans 2 on tablet, 1 on desktop */}
          <div className="sm:col-span-2 md:col-span-1 lg:col-span-1 flex flex-col">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="/logo-light-full.png" 
                  alt="Vitals7" 
                  className="h-8 sm:h-9 md:h-10 w-auto"
                />
              </div>
              <p className="text-white text-sm sm:text-base font-medium mb-2 opacity-95 italic">
                Bring Health Home
              </p>
              <p className="text-white text-xs sm:text-sm leading-relaxed opacity-85 mb-6">
                Join Vitals7 and discover a whole new approach to wellness—where ancient care meets modern convenience.
              </p>
            </div>

            {/* CTA Button */}
            <div className="mb-6">
              <button
                className="px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 hover:shadow-xl hover:-translate-y-1 w-full sm:w-auto md:w-full lg:w-auto text-center transform hover:scale-105"
                style={{
                  backgroundColor: COLORS.SECONDARY,
                  color: COLORS.PRIMARY
                }}
              >
                Start Your Journey
              </button>
            </div>

            {/* Social Media Icons */}
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                let iconColor = '#FFFFFF';
                let bgColor = 'rgba(255, 255, 255, 0.15)';

                // Custom colors for specific icons
                if (social.label === 'Facebook') {
                  bgColor = '#1877F2';
                } else if (social.label === 'X (Twitter)') {
                  bgColor = '#000000';
                } else if (social.label === 'YouTube') {
                  bgColor = '#FF0000';
                } else if (social.label === 'Instagram') {
                  bgColor = 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)';
                } else if (social.label === 'LinkedIn') {
                  bgColor = '#0077B5';
                } else if (social.label === 'WhatsApp') {
                  bgColor = '#25D366';
                } else if (social.label === 'Pinterest') {
                  bgColor = '#BD081C';
                }

                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:-translate-y-1"
                    style={{
                      background: social.label === 'Instagram' ? bgColor : bgColor,
                      color: iconColor
                    }}
                  >
                    <IconComponent className="text-base" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="flex flex-col">
            <h3 className="text-white text-lg sm:text-xl font-bold mb-6 pb-2 border-b border-white border-opacity-20">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-white text-sm sm:text-base hover:text-yellow-300 transition-all duration-300 flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-4 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Apps Section */}
          <div className="flex flex-col">
            <h3 className="text-white text-lg sm:text-xl font-bold mb-6 pb-2 border-b border-white border-opacity-20">
              Our Apps
            </h3>
            <ul className="flex flex-col gap-3">
              {ourApps.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith('http') ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white text-sm sm:text-base hover:text-yellow-300 transition-all duration-300 flex items-center group"
                    >
                      <span className="w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-4 mr-0 group-hover:mr-2"></span>
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-white text-sm sm:text-base hover:text-yellow-300 transition-all duration-300 flex items-center group"
                    >
                      <span className="w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-4 mr-0 group-hover:mr-2"></span>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Location Section */}
          <div className="sm:col-span-1 md:col-span-1 flex flex-col">
            <h3 className="text-white text-lg sm:text-xl font-bold mb-6 pb-2 border-b border-white border-opacity-20 flex items-center gap-2">
              <FaMapMarkerAlt className="text-yellow-300" />
              Location
            </h3>
            <div className="w-full h-48 sm:h-52 md:h-56 lg:h-64 rounded-xl overflow-hidden shadow-2xl bg-gray-200 border-2 border-white border-opacity-20 mb-4">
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
            <p className="text-white text-sm opacity-90 flex items-center gap-2">
              <FaMapMarkerAlt className="text-yellow-300 text-xs" />
              Roslyn Heights, NY 11577
            </p>
          </div>

          {/* Our Mobile Apps Section */}
          <div className="sm:col-span-2 md:col-span-2 lg:col-span-1 flex flex-col">
            <h3 className="text-white text-lg sm:text-xl font-bold mb-6 pb-2 border-b border-white border-opacity-20">
              Download Our Apps
            </h3>
            
            {/* Vitals7 App */}
            <div className="mb-6">
              <p className="text-white text-sm font-semibold mb-3 opacity-95">Vitals7</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://apps.apple.com/app/vitals7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-[140px] md:w-[150px] h-[42px] sm:h-[48px] md:h-[50px]"
                >
                  <img
                    src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83&releaseDate=1609459200"
                    alt="Download on the App Store"
                    className="w-full h-full object-contain rounded-lg"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.vitals7.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-[140px] md:w-[150px] h-[42px] sm:h-[48px] md:h-[50px]"
                >
                  <img
                    src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                    alt="Get it on Google Play"
                    className="w-full h-full object-contain rounded-lg"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </a>
              </div>
            </div>

            {/* Sleep Apnea App */}
            <div>
              <p className="text-white text-sm font-semibold mb-3 opacity-95">Sleep Apnea</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://apps.apple.com/app/sleep-apnea"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-[140px] md:w-[150px] h-[42px] sm:h-[48px] md:h-[50px]"
                >
                  <img
                    src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83&releaseDate=1609459200"
                    alt="Download on the App Store"
                    className="w-full h-full object-contain rounded-lg"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.vitals7.sleepapnea"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-[140px] md:w-[150px] h-[42px] sm:h-[48px] md:h-[50px]"
                >
                  <img
                    src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                    alt="Get it on Google Play"
                    className="w-full h-full object-contain rounded-lg"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright/Additional Info */}
        <div className="pt-8 sm:pt-10 border-t border-white border-opacity-20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white text-sm opacity-80 text-center sm:text-left">
              © {new Date().getFullYear()} Vitals7. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-white opacity-80">
              <Link to="/privacy" className="hover:text-yellow-300 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-yellow-300 transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

