import { Link } from 'react-router-dom';
import { HiChevronRight } from 'react-icons/hi';
import { getRoute } from './navRoutes';

const DropdownItem = ({
  item,
  parentIndex,
  itemIndex,
  colors,
  isSubDropdownActive,
  onSubDropdownOpen,
  onSubDropdownClose,
  onNavigate
}) => {
  const hasSubMenu = item.subDropdown && item.subDropdown.length > 0;
  const directRoute = getRoute(item.label);
  const parentRoute = item.label === 'AYUSH' ? '/ayush' : directRoute;

  const baseClasses = "px-5 lg:px-6 xl:px-7 py-2.5 lg:py-3 mx-2 lg:mx-2.5 rounded-lg transition-all duration-200 hover:no-underline text-sm lg:text-base font-medium";
  const flexClasses = "flex items-center justify-between group";
  const activeBg = isSubDropdownActive ? `${colors.SOFT_MINT}20` : 'transparent';

  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = `${colors.SOFT_MINT}20`;
    e.target.style.transform = 'translateX(2px)';
    if (hasSubMenu) {
      onSubDropdownOpen();
    }
  };

  const handleMouseLeave = (e) => {
    if (!isSubDropdownActive) {
      e.target.style.backgroundColor = 'transparent';
      e.target.style.transform = 'translateX(0)';
    }
    if (hasSubMenu && !isSubDropdownActive) {
      onSubDropdownClose();
    }
  };

  if (hasSubMenu) {
    return (
      <div
        className="relative"
        onMouseEnter={onSubDropdownOpen}
        onMouseLeave={() => {
          if (!isSubDropdownActive) {
            onSubDropdownClose();
          }
        }}
      >
        {parentRoute ? (
          <Link
            to={parentRoute}
            className={`${baseClasses} ${flexClasses}`}
            style={{
              color: colors.PRIMARY,
              backgroundColor: activeBg
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={onNavigate}
          >
            <span className="flex-1">{item.label}</span>
            <HiChevronRight className="text-xs opacity-60 group-hover:opacity-100 transition-opacity" />
          </Link>
        ) : (
          <div
            className={`${baseClasses} ${flexClasses} cursor-pointer`}
            style={{
              color: colors.PRIMARY,
              backgroundColor: activeBg
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <span className="flex-1">{item.label}</span>
            <HiChevronRight className="text-xs opacity-60 group-hover:opacity-100 transition-opacity" />
          </div>
        )}
      </div>
    );
  }

  if (directRoute) {
    return (
      <Link
        to={directRoute}
        className={`${baseClasses} ${flexClasses}`}
        style={{
          color: colors.PRIMARY,
          backgroundColor: 'transparent'
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onNavigate}
      >
        <span className="flex-1">{item.label}</span>
      </Link>
    );
  }

  return (
    <div
      className={`${baseClasses} ${flexClasses} cursor-pointer`}
      style={{
        color: colors.PRIMARY,
        backgroundColor: 'transparent'
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="flex-1">{item.label}</span>
    </div>
  );
};

export default DropdownItem;

