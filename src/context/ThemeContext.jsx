import { createContext } from 'react';
import COLORS from '../constants/colors';

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const theme = {
    colors: COLORS,
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeContext };
export default ThemeProvider;

