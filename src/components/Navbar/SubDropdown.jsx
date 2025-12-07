import { Link } from 'react-router-dom';
import { getRoute } from './navRoutes';

const SubDropdown = ({
  subItems,
  parentLabel,
  colors,
  onNavigate
}) => {
  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = `${colors.SOFT_MINT}25`;
    e.target.style.transform = 'translateX(3px)';
    e.target.style.fontWeight = '500';
  };

  const handleMouseLeave = (e) => {
    e.target.style.backgroundColor = 'transparent';
    e.target.style.transform = 'translateX(0)';
    e.target.style.fontWeight = '400';
  };

  return (
    <div
      className="absolute left-full top-0 ml-1 min-w-[200px] rounded-xl py-3 z-50 animate-[fadeIn_0.2s_ease-in-out_forwards]"
      style={{
        backgroundColor: colors.BACKGROUND,
        border: `1.5px solid ${colors.SOFT_MINT}`,
        boxShadow: '0 10px 25px rgba(0, 88, 124, 0.15), 0 4px 10px rgba(0, 0, 0, 0.1)'
      }}
    >
      {subItems.map((subItem, subIdx) => {
        const route = getRoute(subItem, parentLabel);

        if (route) {
          return (
            <Link
              key={subIdx}
              to={route}
              className="px-5 lg:px-6 xl:px-7 py-2.5 lg:py-3 mx-2 lg:mx-2.5 rounded-lg transition-all duration-200 hover:no-underline text-sm lg:text-base font-medium block"
              style={{
                color: colors.PRIMARY,
                backgroundColor: 'transparent'
              }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={onNavigate}
            >
              {subItem}
            </Link>
          );
        }

        return (
          <div
            key={subIdx}
            className="px-5 lg:px-6 xl:px-7 py-2.5 lg:py-3 mx-2 lg:mx-2.5 rounded-lg transition-all duration-200 cursor-pointer text-sm lg:text-base font-medium block"
            style={{
              color: colors.PRIMARY,
              backgroundColor: 'transparent'
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {subItem}
          </div>
        );
      })}
    </div>
  );
};

export default SubDropdown;

