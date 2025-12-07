import { Link } from 'react-router-dom';
import { HiChevronRight, HiChevronDown } from 'react-icons/hi';
import { getRoute } from './navRoutes';

const MobileDropdownItem = ({
  item,
  colors,
  isSubDropdownActive,
  onSubDropdownToggle,
  onNavigate
}) => {
  const hasSubMenu = item.subDropdown && item.subDropdown.length > 0;
  const directRoute = getRoute(item.label);
  const parentRoute = item.label === 'AYUSH' ? '/ayush' : directRoute;

  if (hasSubMenu && parentRoute) {
    return (
      <div>
        <div className="flex items-center gap-2 sm:gap-3 w-full">
          <Link
            to={parentRoute}
            className="flex-1 bg-transparent border-none py-2.5 sm:py-3 md:py-3.5 text-left text-sm sm:text-base md:text-lg cursor-pointer flex items-center rounded-lg transition-all duration-200 hover:no-underline font-medium"
            style={{ 
              color: colors.PRIMARY,
              backgroundColor: isSubDropdownActive ? `${colors.SOFT_MINT}20` : 'transparent'
            }}
            onClick={onNavigate}
            onMouseEnter={(e) => {
              if (!isSubDropdownActive) {
                e.target.style.backgroundColor = `${colors.SOFT_MINT}15`;
              }
            }}
            onMouseLeave={(e) => {
              if (!isSubDropdownActive) {
                e.target.style.backgroundColor = 'transparent';
              }
            }}
          >
            {item.label}
          </Link>
          <button
            className="bg-transparent border-none py-2.5 sm:py-3 md:py-3.5 px-3 sm:px-4 text-base sm:text-lg md:text-xl cursor-pointer flex items-center justify-center rounded-lg transition-all duration-200 min-w-[40px] min-h-[40px]"
            style={{
              color: colors.PRIMARY,
              backgroundColor: isSubDropdownActive ? `${colors.SOFT_MINT}25` : `${colors.SOFT_MINT}10`
            }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onSubDropdownToggle();
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = `${colors.SOFT_MINT}25`;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = isSubDropdownActive ? `${colors.SOFT_MINT}25` : `${colors.SOFT_MINT}10`;
            }}
            aria-label={`Toggle ${item.label} submenu`}
          >
            <HiChevronDown 
              className={`text-base sm:text-lg md:text-xl transition-transform duration-200 ${isSubDropdownActive ? 'rotate-180' : ''}`} 
            />
          </button>
        </div>
        {isSubDropdownActive && (
          <div className="pl-3 sm:pl-4 md:pl-5 mt-2 sm:mt-2.5 md:mt-3 ml-2 sm:ml-3 border-l-2 animate-[fadeIn_0.2s_ease-in-out_forwards]" style={{ borderColor: `${colors.SOFT_MINT}30` }}>
            {item.subDropdown.map((subItem, subIdx) => {
              const route = getRoute(subItem, item.label);
              
              if (route) {
                return (
                  <Link
                    key={subIdx}
                    to={route}
                    className="block py-2 sm:py-2.5 md:py-3 px-3 sm:px-4 md:px-5 rounded-lg transition-all duration-200 hover:no-underline text-sm sm:text-base md:text-lg font-normal mb-1 sm:mb-1.5"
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
                    onClick={onNavigate}
                  >
                    {subItem}
                  </Link>
                );
              }
              
              return (
                <a
                  key={subIdx}
                  href="#"
                  className="block py-2 sm:py-2.5 md:py-3 px-3 sm:px-4 md:px-5 rounded-lg transition-all duration-200 hover:no-underline text-sm sm:text-base md:text-lg font-normal mb-1 sm:mb-1.5"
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
                >
                  {subItem}
                </a>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (hasSubMenu && !parentRoute) {
    return (
      <div>
        <button
          className="w-full bg-transparent border-none py-2.5 sm:py-3 md:py-3.5 px-3 sm:px-4 md:px-5 text-left text-sm sm:text-base md:text-lg cursor-pointer flex items-center justify-between rounded-lg transition-all duration-200 font-medium"
          style={{
            color: colors.PRIMARY,
            backgroundColor: isSubDropdownActive ? `${colors.SOFT_MINT}20` : 'transparent'
          }}
          onClick={onSubDropdownToggle}
          onMouseEnter={(e) => {
            if (!isSubDropdownActive) {
              e.target.style.backgroundColor = `${colors.SOFT_MINT}15`;
            }
          }}
          onMouseLeave={(e) => {
            if (!isSubDropdownActive) {
              e.target.style.backgroundColor = 'transparent';
            }
          }}
          aria-label={`Toggle ${item.label} submenu`}
        >
          <span>{item.label}</span>
          <HiChevronDown 
            className={`ml-2 text-base sm:text-lg md:text-xl shrink-0 transition-transform duration-200 ${isSubDropdownActive ? 'rotate-180' : ''}`} 
          />
        </button>
        {isSubDropdownActive && (
          <div className="pl-3 sm:pl-4 md:pl-5 mt-2 sm:mt-2.5 md:mt-3 ml-2 sm:ml-3 border-l-2 animate-[fadeIn_0.2s_ease-in-out_forwards]" style={{ borderColor: `${colors.SOFT_MINT}30` }}>
            {item.subDropdown.map((subItem, subIdx) => {
              const route = getRoute(subItem, item.label);
              
              if (route) {
                return (
                  <Link
                    key={subIdx}
                    to={route}
                    className="block py-2 sm:py-2.5 md:py-3 px-3 sm:px-4 md:px-5 rounded-lg transition-all duration-200 hover:no-underline text-sm sm:text-base md:text-lg font-normal mb-1 sm:mb-1.5"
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
                    onClick={onNavigate}
                  >
                    {subItem}
                  </Link>
                );
              }
              
              return (
                <a
                  key={subIdx}
                  href="#"
                  className="block py-2 sm:py-2.5 md:py-3 px-3 sm:px-4 md:px-5 rounded-lg transition-all duration-200 hover:no-underline text-sm sm:text-base md:text-lg font-normal mb-1 sm:mb-1.5"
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
                >
                  {subItem}
                </a>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (directRoute) {
    return (
      <Link
        to={directRoute}
        className="block py-2.5 sm:py-3 md:py-3.5 px-3 sm:px-4 md:px-5 rounded-lg transition-all duration-200 hover:no-underline text-sm sm:text-base md:text-lg font-medium"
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
        onClick={onNavigate}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className="block py-2.5 sm:py-3 md:py-3.5 px-3 sm:px-4 md:px-5 rounded-lg transition-all duration-200 cursor-pointer text-sm sm:text-base md:text-lg font-medium"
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
    >
      {item.label}
    </div>
  );
};

export default MobileDropdownItem;

