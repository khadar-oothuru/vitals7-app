import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { HiChevronDown, HiArrowRight } from 'react-icons/hi';
import DropdownItem from './Navbar/DropdownItem';
import SubDropdown from './Navbar/SubDropdown';
import MobileDropdownItem from './Navbar/MobileDropdownItem';

const Navbar = () => {
  const { colors } = useTheme();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const closeTimeoutRef = useRef(null);
  const subCloseTimeoutRef = useRef(null);

  const navItems = [
    {
      label: 'Wellness Solutions',
      dropdown: [
        {
          label: 'AYUSH',
          subDropdown: ['Ayurveda', 'AYU Benefits', 'AYU Services']
        },
        {
          label: 'Integrative med',
          subDropdown: null
        },
        {
          label: 'Mental Wellness',
          subDropdown: null
        },
        {
          label: 'Sleep',
          subDropdown: null
        }
      ]
    },
    {
      label: 'Business & Enterprise',
      dropdown: [
        {
          label: 'B2B',
          subDropdown: ['Chatbot']
        },
        {
          label: 'Employers',
          subDropdown: ['ROI', 'Employee Benefits', 'Employee Services']
        }
      ],
      href: '/b2b'
    },
    {
      label: 'Technology & Tools',
      dropdown: [
        {
          label: 'ADV Features',
          subDropdown: null
        },
        {
          label: 'BYOD',
          subDropdown: null
        }
      ],
      href: '/employee-services'
    },
    {
      label: 'Support & Resources',
      dropdown: [
        {
          label: 'Privacy & Security',
          subDropdown: ['Privacy Policy', 'Security']
        },
        {
          label: 'Blog',
          subDropdown: null
        },
        {
          label: 'Emergency Alerts',
          subDropdown: null
        },
        {
          label: 'About us',
          subDropdown: null
        }
      ]
    }
  ];

  // Clear timeouts on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
      if (subCloseTimeoutRef.current) {
        clearTimeout(subCloseTimeoutRef.current);
      }
    };
  }, []);

  const handleDropdownOpen = (index) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (subCloseTimeoutRef.current) {
      clearTimeout(subCloseTimeoutRef.current);
      subCloseTimeoutRef.current = null;
    }
    setActiveDropdown(index);
    setActiveSubDropdown(null);
  };

  const handleDropdownClose = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
      setActiveSubDropdown(null);
      closeTimeoutRef.current = null;
    }, 300);
  };

  const handleSubDropdownOpen = (parentIndex, subIndex) => {
    if (subCloseTimeoutRef.current) {
      clearTimeout(subCloseTimeoutRef.current);
      subCloseTimeoutRef.current = null;
    }
    const key = `${parentIndex}-${subIndex}`;
    setActiveSubDropdown(key);
  };

  const handleSubDropdownClose = () => {
    subCloseTimeoutRef.current = setTimeout(() => {
      setActiveSubDropdown(null);
      subCloseTimeoutRef.current = null;
    }, 200);
  };

  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
    setActiveSubDropdown(null);
  };

  const handleSubDropdownToggle = (parentIndex, subIndex) => {
    const key = `${parentIndex}-${subIndex}`;
    setActiveSubDropdown(activeSubDropdown === key ? null : key);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavigate = () => {
    setActiveDropdown(null);
    setActiveSubDropdown(null);
    setIsMobileMenuOpen(false);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest('nav')) {
        setIsMobileMenuOpen(false);
        setActiveDropdown(null);
        setActiveSubDropdown(null);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <nav
      className="sticky top-0 z-50 w-full shadow-sm transition-all duration-200"
      style={{
        backgroundColor: colors.BACKGROUND,
        borderBottom: isHovered ? `1px solid ${colors.PRIMARY}` : '1px solid transparent'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 gap-2 sm:gap-3 md:gap-4 lg:gap-6 h-18 sm:h-20 md:h-24 lg:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 sm:gap-2 shrink-0 cursor-pointer overflow-visible">
          {!logoError ? (
            <img
              src="/logo-light-full.png"
              alt="Vitals7"
              className="h-14 sm:h-16 md:h-18 lg:h-16 xl:h-20 w-auto"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span
              className="text-2xl sm:text-3xl md:text-4xl lg:text-3xl font-bold"
              style={{ color: colors.SECONDARY }}
            >
              Vitals7
            </span>
          )}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2 flex-1 justify-center">
          {navItems.map((item, index) => (
            <div
              key={index}
              className="relative"
              onMouseEnter={() => item.dropdown && handleDropdownOpen(index)}
              onMouseLeave={item.dropdown && handleDropdownClose}
            >
              {item.href && item.dropdown ? (
                <>
                  <Link
                    to={item.href}
                    className="px-2 lg:px-3 xl:px-4 py-2 lg:py-2.5 text-sm lg:text-base xl:text-base font-semibold flex items-center gap-1 rounded transition-all duration-200 hover:no-underline"
                    style={{
                      color: colors.PRIMARY,
                      backgroundColor: activeDropdown === index ? `${colors.SOFT_MINT}20` : 'transparent',
                      fontWeight: '600'
                    }}
                    onMouseEnter={() => handleDropdownOpen(index)}
                  >
                    {item.label}
                    <HiChevronDown className="ml-1 text-xs" />
                  </Link>

                  {activeDropdown === index && (
                    <div
                      className="absolute top-full left-0 min-w-[220px] lg:min-w-[240px] xl:min-w-[260px] mt-0.5 rounded-xl py-3 z-50 animate-[fadeIn_0.2s_ease-in-out_forwards]"
                      style={{
                        backgroundColor: colors.BACKGROUND,
                        border: `1.5px solid ${colors.SOFT_MINT}`,
                        boxShadow: '0 10px 25px rgba(0, 88, 124, 0.15), 0 4px 10px rgba(0, 0, 0, 0.1)'
                      }}
                      onMouseEnter={() => handleDropdownOpen(index)}
                      onMouseLeave={handleDropdownClose}
                    >
                      {item.dropdown.map((dropdownItem, idx) => {
                        const hasSubMenu = dropdownItem.subDropdown && dropdownItem.subDropdown.length > 0;
                        const subDropdownKey = `${index}-${idx}`;
                        const isSubDropdownActive = activeSubDropdown === subDropdownKey;

                        return (
                          <div key={idx}>
                            <DropdownItem
                              item={dropdownItem}
                              parentIndex={index}
                              itemIndex={idx}
                              colors={colors}
                              isSubDropdownActive={isSubDropdownActive}
                              onSubDropdownOpen={() => handleSubDropdownOpen(index, idx)}
                              onSubDropdownClose={handleSubDropdownClose}
                              onNavigate={handleNavigate}
                            />
                            {isSubDropdownActive && hasSubMenu && (
                              <SubDropdown
                                subItems={dropdownItem.subDropdown}
                                parentLabel={dropdownItem.label}
                                colors={colors}
                                onNavigate={handleNavigate}
                              />
                            )}
                            {idx < item.dropdown.length - 1 && (
                              <div
                                className="mx-2 lg:mx-2.5 my-1.5"
                                style={{
                                  borderTop: `1px solid ${colors.SOFT_MINT}`,
                                  opacity: 0.25
                                }}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : item.href ? (
                <Link
                  to={item.href}
                  className="px-2 lg:px-3 xl:px-4 py-2 lg:py-2.5 text-sm lg:text-base xl:text-base font-semibold flex items-center gap-1 rounded transition-all duration-200 hover:no-underline"
                  style={{
                    color: colors.PRIMARY,
                    fontWeight: '600'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = `${colors.SOFT_MINT}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                  }}
                >
                  {item.label}
                </Link>
              ) : (
                <>
                  <button
                    className="px-2 lg:px-3 xl:px-4 py-2 lg:py-2.5 text-sm lg:text-base xl:text-base font-semibold flex items-center gap-1 rounded transition-all duration-200"
                    style={{
                      color: colors.PRIMARY,
                      backgroundColor: activeDropdown === index ? `${colors.SOFT_MINT}20` : 'transparent',
                      fontWeight: '600'
                    }}
                    onMouseEnter={() => handleDropdownOpen(index)}
                    onClick={() => handleDropdownToggle(index)}
                  >
                    {item.label}
                    <HiChevronDown className="ml-1 text-xs" />
                  </button>

                  {activeDropdown === index && (
                    <div
                      className="absolute top-full left-0 min-w-[220px] lg:min-w-[240px] xl:min-w-[260px] mt-0.5 rounded-xl py-3 z-50 animate-[fadeIn_0.2s_ease-in-out_forwards]"
                      style={{
                        backgroundColor: colors.BACKGROUND,
                        border: `1.5px solid ${colors.SOFT_MINT}`,
                        boxShadow: '0 10px 25px rgba(0, 88, 124, 0.15), 0 4px 10px rgba(0, 0, 0, 0.1)'
                      }}
                      onMouseEnter={() => handleDropdownOpen(index)}
                      onMouseLeave={handleDropdownClose}
                    >
                      {item.dropdown.map((dropdownItem, idx) => {
                        const hasSubMenu = dropdownItem.subDropdown && dropdownItem.subDropdown.length > 0;
                        const subDropdownKey = `${index}-${idx}`;
                        const isSubDropdownActive = activeSubDropdown === subDropdownKey;

                        return (
                          <div key={idx}>
                            <DropdownItem
                              item={dropdownItem}
                              parentIndex={index}
                              itemIndex={idx}
                              colors={colors}
                              isSubDropdownActive={isSubDropdownActive}
                              onSubDropdownOpen={() => handleSubDropdownOpen(index, idx)}
                              onSubDropdownClose={handleSubDropdownClose}
                              onNavigate={handleNavigate}
                            />
                            {isSubDropdownActive && hasSubMenu && (
                              <SubDropdown
                                subItems={dropdownItem.subDropdown}
                                parentLabel={dropdownItem.label}
                                colors={colors}
                                onNavigate={handleNavigate}
                              />
                            )}
                            {idx < item.dropdown.length - 1 && (
                              <div
                                className="mx-2 lg:mx-2.5 my-1.5"
                                style={{
                                  borderTop: `1px solid ${colors.SOFT_MINT}`,
                                  opacity: 0.25
                                }}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button - Desktop */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href="https://dev-app.vitals7.com/sign-in"
            className="px-4 lg:px-5 xl:px-7 py-2 lg:py-2.5 xl:py-3 rounded-full text-sm lg:text-base xl:text-base font-semibold shrink-0 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg border-2 flex items-center justify-center gap-1.5 lg:gap-2 no-underline"
            style={{
              backgroundColor: colors.PRIMARY,
              color: colors.BACKGROUND,
              borderColor: colors.PRIMARY,
              whiteSpace: 'nowrap'
            }}
          >
            <span className="whitespace-nowrap">Get Started</span>
            <HiArrowRight className="text-base lg:text-lg shrink-0" />
          </a>
        </div>

        {/* Mobile/Tablet - Button and Menu Toggle */}
        <div className="lg:hidden flex items-center gap-2 sm:gap-3">
          {/* CTA Button - Mobile/Tablet */}
          <a
            href="https://dev-app.vitals7.com/sign-in"
            className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full text-sm sm:text-base md:text-base font-semibold shrink-0 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg border-2 flex items-center justify-center gap-1.5 sm:gap-2 no-underline"
            style={{
              backgroundColor: colors.PRIMARY,
              color: colors.BACKGROUND,
              borderColor: colors.PRIMARY,
              whiteSpace: 'nowrap'
            }}
          >
            <span className="whitespace-nowrap">Get Started</span>
            <HiArrowRight className="text-base sm:text-lg md:text-lg shrink-0" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="bg-transparent border-none rounded-lg text-xl sm:text-2xl md:text-3xl cursor-pointer p-2.5 sm:p-3 md:p-3.5 transition-all duration-200 min-w-[48px] min-h-[48px] sm:min-w-[52px] sm:min-h-[52px] md:min-w-[56px] md:min-h-[56px] flex items-center justify-center"
            style={{ 
              color: colors.PRIMARY,
              backgroundColor: isMobileMenuOpen ? `${colors.SOFT_MINT}20` : 'transparent'
            }}
            onClick={handleMobileMenuToggle}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = `${colors.SOFT_MINT}20`;
            }}
            onMouseLeave={(e) => {
              if (!isMobileMenuOpen) {
                e.target.style.backgroundColor = 'transparent';
              }
            }}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden max-h-[calc(100vh-80px)] overflow-y-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 animate-[slideDown_0.3s_ease-in-out_forwards]"
          style={{
            backgroundColor: colors.BACKGROUND
          }}
        >
          {navItems.map((item, index) => (
            <div key={index} className="mb-2 sm:mb-3 md:mb-4">
              {item.href && item.dropdown ? (
                <>
                  <div className="flex items-center gap-2 sm:gap-3 w-full">
                    <Link
                      to={item.href}
                      className="flex-1 bg-transparent border-none py-3 sm:py-3.5 md:py-4 text-left text-sm sm:text-base md:text-lg cursor-pointer flex items-center rounded-lg transition-all duration-200 hover:no-underline font-semibold"
                      style={{ 
                        color: colors.PRIMARY,
                        backgroundColor: activeDropdown === index ? `${colors.SOFT_MINT}20` : 'transparent'
                      }}
                      onClick={handleNavigate}
                      onMouseEnter={(e) => {
                        if (activeDropdown !== index) {
                          e.target.style.backgroundColor = `${colors.SOFT_MINT}15`;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (activeDropdown !== index) {
                          e.target.style.backgroundColor = 'transparent';
                        }
                      }}
                    >
                      {item.label}
                    </Link>
                    <button
                      className="bg-transparent border-none py-3 sm:py-3.5 md:py-4 px-3 sm:px-4 text-base sm:text-lg md:text-xl cursor-pointer flex items-center justify-center rounded-lg transition-all duration-200 min-w-[44px] min-h-[44px]"
                      style={{
                        color: colors.PRIMARY,
                        backgroundColor: activeDropdown === index ? `${colors.SOFT_MINT}30` : `${colors.SOFT_MINT}10`
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleDropdownToggle(index);
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = `${colors.SOFT_MINT}30`;
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = activeDropdown === index ? `${colors.SOFT_MINT}30` : `${colors.SOFT_MINT}10`;
                      }}
                      aria-label={`Toggle ${item.label} menu`}
                    >
                      <HiChevronDown 
                        className={`text-lg sm:text-xl md:text-2xl transition-transform duration-200 ${activeDropdown === index ? 'rotate-180' : ''}`} 
                      />
                    </button>
                  </div>

                  {activeDropdown === index && (
                    <div className="mt-2 sm:mt-3 md:mt-4 ml-2 sm:ml-3 md:ml-4 pl-3 sm:pl-4 md:pl-5 border-l-2" style={{ borderColor: `${colors.SOFT_MINT}40` }}>
                      {item.dropdown.map((dropdownItem, idx) => {
                        const subDropdownKey = `${index}-${idx}`;
                        const isSubDropdownActive = activeSubDropdown === subDropdownKey;

                        return (
                          <div key={idx} className="mb-2 sm:mb-2.5 md:mb-3">
                            <MobileDropdownItem
                              item={dropdownItem}
                              colors={colors}
                              isSubDropdownActive={isSubDropdownActive}
                              onSubDropdownToggle={() => handleSubDropdownToggle(index, idx)}
                              onNavigate={handleNavigate}
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : item.href ? (
                <Link
                  to={item.href}
                  className="block py-3 sm:py-3.5 md:py-4 px-3 sm:px-4 md:px-5 rounded-lg transition-all duration-200 hover:no-underline text-sm sm:text-base md:text-lg font-semibold"
                  style={{ 
                    color: colors.PRIMARY,
                    backgroundColor: 'transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = `${colors.SOFT_MINT}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                  }}
                  onClick={handleNavigate}
                >
                  {item.label}
                </Link>
              ) : (
                <>
                  <button
                    className="w-full bg-transparent border-none py-3 sm:py-3.5 md:py-4 px-3 sm:px-4 md:px-5 text-left text-sm sm:text-base md:text-lg cursor-pointer flex items-center justify-between rounded-lg transition-all duration-200 font-semibold"
                    style={{
                      color: colors.PRIMARY,
                      backgroundColor: activeDropdown === index ? `${colors.SOFT_MINT}20` : 'transparent'
                    }}
                    onClick={() => handleDropdownToggle(index)}
                    onMouseEnter={(e) => {
                      if (activeDropdown !== index) {
                        e.target.style.backgroundColor = `${colors.SOFT_MINT}15`;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (activeDropdown !== index) {
                        e.target.style.backgroundColor = 'transparent';
                      }
                    }}
                    aria-label={`Toggle ${item.label} menu`}
                  >
                    <span>{item.label}</span>
                    <HiChevronDown 
                      className={`ml-2 text-base sm:text-lg md:text-xl shrink-0 transition-transform duration-200 ${activeDropdown === index ? 'rotate-180' : ''}`} 
                    />
                  </button>

                  {activeDropdown === index && (
                    <div className="mt-2 sm:mt-3 md:mt-4 ml-2 sm:ml-3 md:ml-4 pl-3 sm:pl-4 md:pl-5 border-l-2" style={{ borderColor: `${colors.SOFT_MINT}40` }}>
                      {item.dropdown.map((dropdownItem, idx) => {
                        const subDropdownKey = `${index}-${idx}`;
                        const isSubDropdownActive = activeSubDropdown === subDropdownKey;

                        return (
                          <div key={idx} className="mb-2 sm:mb-2.5 md:mb-3">
                            <MobileDropdownItem
                              item={dropdownItem}
                              colors={colors}
                              isSubDropdownActive={isSubDropdownActive}
                              onSubDropdownToggle={() => handleSubDropdownToggle(index, idx)}
                              onNavigate={handleNavigate}
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
