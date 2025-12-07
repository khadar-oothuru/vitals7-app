// Centralized route mapping for all navigation items
export const ROUTE_MAP = {
  // Direct routes (no submenu)
  direct: {
    'Privacy & Security': '/privacy',
    'Blog': '/blog',
    'Emergency Alerts': '/emergency-alerts',
    'About us': '/about',
    'ADV Features': '/adv-features',
    'BYOD': '/byod',
    'Employee Services': '/employee-services',
    'B2B': '/b2b',
    'Integrative med': '/integrative-medicine',
    'Mental Wellness': '/mental-wellness',
    'Sleep': '/sleep-apnea',
    'AYUSH': '/ayush'
  },
  // Submenu routes (parent -> child mapping)
  submenu: {
    'AYUSH': {
      'Ayurveda': '/ayurveda',
      'AYU Benefits': '/ayu-benefits',
      'AYU Services': '/ayu-services'
    },
    'Employers': {
      'ROI': '/roi',
      'Employee Benefits': '/employee-benefits',
      'Employee Services': '/employee-services'
    },
    'B2B': {
      'Chatbot': '/chatbot'
    },
    'Privacy & Security': {
      'Privacy Policy': '/privacy',
      'Security': '/security'
    }
  }
};

// Helper function to get route for a label
export const getRoute = (label, parentLabel = null) => {
  // First check direct routes
  if (ROUTE_MAP.direct[label]) {
    return ROUTE_MAP.direct[label];
  }
  
  // Then check submenu routes if parent is provided
  if (parentLabel && ROUTE_MAP.submenu[parentLabel]?.[label]) {
    return ROUTE_MAP.submenu[parentLabel][label];
  }
  
  return null;
};

