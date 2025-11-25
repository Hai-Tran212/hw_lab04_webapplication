import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const ThemedButton = () => {
  const theme = useContext(ThemeContext);

  return (
    <button className={`button-${theme}`}>
      I'm a {theme} themed button!
    </button>
  );
};

export default ThemedButton;