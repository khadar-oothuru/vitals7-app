import { motion } from 'framer-motion'
import { fadeUpVariants } from '../../utils/animations'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const HeroSection = ({ 
  title, 
  subtitle, 
  backgroundImage, 
  buttons = [],
  layout = 'centered', // 'centered' or 'split'
  backgroundColor,
  imagePosition = 'right', // 'right' or 'left' (for split layout)
  minHeight = '75vh',
  titleSize = '4xl',
  showImageAsBackground = true
}) => {
  // Centered layout (default) - text centered with background image
  if (layout === 'centered') {
    return (
      <>
        <section 
          className="relative w-full overflow-hidden text-center text-white flex items-center justify-center"
          style={{ 
            minHeight,
            backgroundColor: backgroundColor || 'transparent'
          }}
        >
          {showImageAsBackground && backgroundImage && (
            <>
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url(${backgroundImage})`,
                  transform: 'scale(1.04)',
                  filter: 'saturate(1.1) contrast(1.05)',
                  animation: 'pan 22s ease-in-out infinite alternate'
                }}
                aria-hidden="true"
              />
              <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/20 to-black/30" />
            </>
          )}
          <div className="relative z-[2] max-w-[1180px] mx-auto px-5 py-5 w-full">
            <motion.h1 
              className={`${TYPOGRAPHY.H1} font-bold mb-2 drop-shadow-lg`}
              style={{ 
                color: COLORS.HERO_HEADING
              }}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
            >
              {title}
            </motion.h1>
            {subtitle && (
              <motion.p 
                className={`${TYPOGRAPHY.PARAGRAPH} mb-6 drop-shadow-md`}
                style={{ color: COLORS.HERO_HEADING }}
                initial="hidden"
                animate="visible"
                variants={fadeUpVariants}
                transition={{ duration: 0.6, delay: 0.05 }}
              >
                {subtitle}
              </motion.p>
            )}
            {buttons.length > 0 && (
              <motion.div 
                className="flex gap-4 justify-center flex-wrap"
                initial="hidden"
                animate="visible"
                variants={fadeUpVariants}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {buttons.map((button, index) => (
                  <a 
                    key={index}
                    className={`px-6 py-3.5 rounded-full font-extrabold text-base tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-250 relative overflow-hidden ${
                      button.variant === 'primary'
                        ? ''
                        : 'shadow-md hover:brightness-105'
                    }`}
                    style={button.variant === 'primary' 
                      ? { 
                          color: COLORS.PRIMARY,
                          backgroundColor: COLORS.SECONDARY
                        }
                      : {
                          backgroundColor: COLORS.BACKGROUND,
                          color: COLORS.HEADING
                        }
                    }
                    href={button.href} 
                    aria-label={button.ariaLabel}
                  >
                    {button.text}
                  </a>
                ))}
              </motion.div>
            )}
          </div>
        </section>
        {showImageAsBackground && (
          <style>{`
            @keyframes pan {
              to {
                transform: scale(1.1) translateY(-2%);
              }
            }
          `}</style>
        )}
      </>
    )
  }

  // Split layout - text on one side, image on the other (for Ayurveda page)
  if (layout === 'split') {
    const gridCols = imagePosition === 'right' 
      ? 'grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]' 
      : 'grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]'
    
    return (
      <section 
        className="w-full"
        style={{ 
          backgroundColor: backgroundColor || COLORS.PRIMARY,
          minHeight: minHeight || '520px'
        }}
      >
        <div className={`max-w-[1180px] mx-auto px-5 py-16 grid ${gridCols} gap-10 items-center`}>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            transition={{ duration: 0.6 }}
          >
            <h1 
              className={`${TYPOGRAPHY.H1} font-bold leading-tight mb-3.5 font-serif`}
              style={{ 
                fontFamily: '"Libre Baskerville", Georgia, serif',
                color: COLORS.HERO_HEADING
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p className={`${TYPOGRAPHY.PARAGRAPH} font-semibold`} style={{ color: COLORS.HERO_HEADING }}>{subtitle}</p>
            )}
            {buttons.length > 0 && (
              <motion.div 
                className="flex gap-4 justify-start flex-wrap mt-6"
                initial="hidden"
                animate="visible"
                variants={fadeUpVariants}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {buttons.map((button, index) => (
                  <a 
                    key={index}
                    className={`px-6 py-3.5 rounded-full font-extrabold text-base tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-250 ${
                      button.variant === 'primary'
                        ? ''
                        : 'shadow-md hover:brightness-105'
                    }`}
                    style={button.variant === 'primary' 
                      ? { 
                          color: COLORS.PRIMARY,
                          backgroundColor: COLORS.SECONDARY
                        }
                      : {
                          backgroundColor: COLORS.BACKGROUND,
                          color: COLORS.HEADING
                        }
                    }
                    href={button.href} 
                    aria-label={button.ariaLabel}
                  >
                    {button.text}
                  </a>
                ))}
              </motion.div>
            )}
          </motion.div>
          {backgroundImage && (
            <motion.div
              className={`w-full max-w-[680px] mx-auto ${imagePosition === 'right' ? 'lg:ml-auto' : 'lg:mr-auto'}`}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.12 }}
            >
              <div className="aspect-[4/3] rounded-[18px] overflow-hidden bg-white shadow-lg hover:scale-[1.02] transition-transform duration-400">
                <img 
                  src={backgroundImage}
                  alt={title || 'Hero image'}
                  className="w-full h-full object-cover brightness-[0.98]"
                />
              </div>
            </motion.div>
          )}
        </div>
      </section>
    )
  }

  return null
}

export default HeroSection
