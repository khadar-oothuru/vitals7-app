import { useState } from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../../components/HeroSection'
import { fadeUpVariants } from '../../utils/animations'
import { heroData } from '../../constants/heroData'
import { COLORS, TYPOGRAPHY } from '../../constants/colors'

const Blog = () => {
  const [activeTab, setActiveTab] = useState('All')
  const [sortBy, setSortBy] = useState('Newest')

  const blogPosts = [
    {
      id: 1,
      featured: true,
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755598404/img52_rsjvbe.jpg',
      alt: 'Runner at sunrise',
      category: 'Exercise and fitness',
      title: '3 Running Myths That Shouldn\'t Slow You Down This Spring!'
    },
    {
      id: 2,
      featured: true,
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755598407/img53_cl78ql.jpg',
      alt: 'Doctor giving thumbs up',
      category: 'Preventive Care',
      title: 'FAQs'
    },
    {
      id: 3,
      featured: false,
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755598462/img54_ykdgnv.jpg',
      alt: 'Yoga at home',
      category: 'Exercise and fitness',
      title: 'Yoga for seniors: 5 modified poses from the comfort of home'
    },
    {
      id: 4,
      featured: false,
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755598464/img55_cfed7k.jpg',
      alt: 'Healthy joints',
      category: 'Healthy Living',
      title: '7 Ways to Protect and Keep Your Bones Healthy As You Age'
    },
    {
      id: 5,
      featured: false,
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755598510/img56_q6byga.jpg',
      alt: 'Active seniors',
      category: 'Healthy Living',
      title: '5 Ways To Stay Active As You Age'
    },
    {
      id: 6,
      featured: false,
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755598512/img57_lelkrc.jpg',
      alt: 'Healthy foods',
      category: 'Exercise and fitness',
      title: 'Best Protein-Rich Foods for Seniors'
    },
    {
      id: 7,
      featured: false,
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755598538/img58_njd9zs.jpg',
      alt: 'Yoga at sunset',
      category: 'Healthy Living',
      title: 'Yoga poses to help you sleep'
    },
    {
      id: 8,
      featured: false,
      image: 'https://res.cloudinary.com/dpolvhlym/image/upload/v1755598560/img59_kzruez.jpg',
      alt: 'Healthcare awareness',
      category: 'Healthy Living',
      title: 'What to know about ovarian cancer'
    }
  ]

  const featuredPosts = blogPosts.filter(post => post.featured)
  const standardPosts = blogPosts.filter(post => !post.featured)

  return (
    <>
      <HeroSection {...heroData.blog} />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
        {/* Tabs */}
        <nav className="flex gap-4 sm:gap-7 items-center py-4 sm:py-[18px] border-b" style={{ borderColor: `${COLORS.PARAGRAPH}20` }} aria-label="Filters">
          <button
            onClick={() => setActiveTab('All')}
            className={`font-bold text-xs sm:text-sm relative pb-4 sm:pb-[18px] transition-colors duration-200 ${
              activeTab === 'All' 
                ? '' 
                : ''
            }`}
            style={{ 
              color: activeTab === 'All' ? COLORS.HEADING : `${COLORS.HEADING}80`
            }}
          >
            All
            {activeTab === 'All' && (
              <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-full" style={{ backgroundColor: COLORS.HEADING }}></span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('Articles')}
            className={`font-bold text-xs sm:text-sm relative pb-4 sm:pb-[18px] transition-colors duration-200`}
            style={{ 
              color: activeTab === 'Articles' ? COLORS.HEADING : `${COLORS.HEADING}80`
            }}
          >
            Articles
            {activeTab === 'Articles' && (
              <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-full" style={{ backgroundColor: COLORS.HEADING }}></span>
            )}
          </button>
        </nav>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 py-4 sm:py-[18px] pb-2 sm:pb-[10px]">
          {/* Search */}
          <div className="flex-1 relative max-w-[600px]">
            <svg 
              className="absolute left-3 sm:left-[14px] top-1/2 -translate-y-1/2 w-4 h-4 sm:w-[18px] sm:h-[18px] opacity-60" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              placeholder="Search a keyword"
              className={`w-full pl-10 sm:pl-[44px] pr-10 sm:pr-[44px] py-2 sm:py-3 border rounded-full bg-white font-inherit focus:outline-none focus:ring-2 focus:border-transparent text-sm sm:text-base`}
              style={{ 
                borderColor: `${COLORS.PARAGRAPH}20`,
                '--tw-ring-color': COLORS.HEADING
              }}
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 justify-start sm:justify-end min-w-[140px] sm:min-w-[160px]" style={{ color: `${COLORS.HEADING}80` }}>
            <button
              onClick={() => setSortBy(sortBy === 'Newest' ? 'Oldest' : 'Newest')}
              className={`border px-3 sm:px-[14px] py-2 sm:py-[10px] rounded-full font-semibold bg-white hover:bg-[#f4faf9] transition-colors duration-200 text-xs sm:text-sm`}
              style={{ borderColor: `${COLORS.PARAGRAPH}20` }}
            >
              {sortBy}
            </button>
          </div>
        </div>

        {/* Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 md:gap-[22px] py-4 sm:py-[18px] pb-6 sm:pb-[34px]">
          {/* Featured Posts (2 across) */}
          {featuredPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="lg:col-span-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: index * 0.1 }}
            >
              <a href="#" className="block text-inherit no-underline">
                <figure className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#f4faf9] mb-2 sm:mb-[10px]">
                  <img
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover block"
                    loading="lazy"
                  />
                </figure>
                <div className={`text-xs font-bold tracking-wider uppercase mb-1`} style={{ color: COLORS.HEADING }}>
                  {post.category}
                </div>
                <h3 className={`text-lg sm:text-xl leading-[1.35] m-0`}>
                  <a href="#" className="transition-colors duration-200 no-underline" style={{ color: COLORS.HEADING }} onMouseEnter={(e) => e.target.style.color = COLORS.PARAGRAPH} onMouseLeave={(e) => e.target.style.color = COLORS.HEADING}>
                    {post.title}
                  </a>
                </h3>
              </a>
            </motion.article>
          ))}

          {/* Standard Posts (3 across) */}
          {standardPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="md:col-span-6 lg:col-span-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: (featuredPosts.length + index) * 0.1 }}
            >
              <a href="#" className="block text-inherit no-underline">
                <figure className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#f4faf9] mb-2 sm:mb-[10px]">
                  <img
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover block"
                    loading="lazy"
                  />
                </figure>
                <div className={`text-xs font-bold tracking-wider uppercase mb-1`} style={{ color: COLORS.HEADING }}>
                  {post.category}
                </div>
                <h3 className={`text-lg sm:text-xl leading-[1.35] m-0`}>
                  <a href="#" className="transition-colors duration-200 no-underline" style={{ color: COLORS.HEADING }} onMouseEnter={(e) => e.target.style.color = COLORS.PARAGRAPH} onMouseLeave={(e) => e.target.style.color = COLORS.HEADING}>
                    {post.title}
                  </a>
                </h3>
              </a>
            </motion.article>
          ))}
        </section>
      </div>

      {/* CTA Band */}
      <section
        className="w-full py-10 sm:py-14 px-4 sm:px-5 my-2.5 mb-6 sm:mb-9 text-center"
        style={{
          background: `radial-gradient(1200px 400px at 50% 0%, ${COLORS.PRIMARY}, #0b4d48)`
        }}
        aria-label="Promo"
      >
        <div className="max-w-[1180px] mx-auto">
          <motion.h2
            className={`text-2xl sm:text-3xl md:text-4xl lg:text-[40px] mb-2 font-serif`}
            style={{ 
              fontFamily: '"Libre Baskerville", Georgia, serif', 
              letterSpacing: '0.2px',
              color: COLORS.SECONDARY
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
          >
            Better health starts here
          </motion.h2>
          <motion.a
            href="#"
            className="inline-flex items-center gap-2 font-bold no-underline hover:underline transition-all duration-200 text-sm sm:text-base"
            style={{ color: COLORS.BACKGROUND }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ delay: 0.1 }}
          >
            Learn more <span aria-hidden="true">›</span>
          </motion.a>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-4 sm:px-5">
        {/* Pagination */}
        <nav className="flex gap-2 sm:gap-2.5 items-center justify-center py-2 sm:py-2.5 pb-8 sm:pb-[50px]" aria-label="Pagination">
          <a
            href="#"
            className={`inline-flex items-center justify-center min-w-[30px] sm:min-w-[34px] h-[30px] sm:h-[34px] px-2 sm:px-2.5 rounded-[10px] border no-underline transition-colors duration-200 text-xs sm:text-sm`}
            style={{ 
              borderColor: `${COLORS.PARAGRAPH}20`,
              color: COLORS.HEADING
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#f4faf9'}
            onMouseLeave={(e) => e.target.style.backgroundColor = COLORS.BACKGROUND}
          >
            1
          </a>
          <a
            href="#"
            className={`inline-flex items-center justify-center min-w-[30px] sm:min-w-[34px] h-[30px] sm:h-[34px] px-2 sm:px-2.5 rounded-[10px] border no-underline transition-colors duration-200 text-xs sm:text-sm`}
            style={{ 
              borderColor: `${COLORS.PARAGRAPH}20`,
              color: COLORS.HEADING
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#f4faf9'}
            onMouseLeave={(e) => e.target.style.backgroundColor = COLORS.BACKGROUND}
          >
            2
          </a>
          <span className={`inline-flex items-center justify-center min-w-[30px] sm:min-w-[34px] h-[30px] sm:h-[34px] px-2 sm:px-2.5 rounded-[10px] border text-xs sm:text-sm`} style={{ borderColor: `${COLORS.PARAGRAPH}20`, color: COLORS.HEADING }} aria-hidden="true">
            …
          </span>
          <a
            href="#"
            className={`inline-flex items-center justify-center min-w-[30px] sm:min-w-[34px] h-[30px] sm:h-[34px] px-2 sm:px-2.5 rounded-[10px] border no-underline transition-colors duration-200 text-xs sm:text-sm`}
            style={{ 
              borderColor: `${COLORS.PARAGRAPH}20`,
              color: COLORS.HEADING
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#f4faf9'}
            onMouseLeave={(e) => e.target.style.backgroundColor = COLORS.BACKGROUND}
          >
            10
          </a>
        </nav>
      </div>
    </>
  )
}

export default Blog
